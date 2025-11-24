import * as ort from "onnxruntime-web";
import tfidfResources from "../../public/email-spam-detector-tfidf-resources.json";

ort.env.wasm.wasmPaths = "https://cdn.jsdelivr.net/npm/onnxruntime-web/dist/";

interface TfidfResources {
  vocabulary: Record<string, number>;
  idf_weights: number[];
}

let session: ort.InferenceSession | null = null;
const resources: TfidfResources = tfidfResources as unknown as TfidfResources;

const loadModel = async () => {
  if (session) return session;

  const response = await fetch("/email-spam-detector.onnx");
  const arrayBuffer = await response.arrayBuffer();

  session = await ort.InferenceSession.create(arrayBuffer, {
    executionProviders: ["wasm"],
  });

  return session;
};

const getListCounter = (arr: string[]) => {
  const counter: Record<string, number> = {};

  arr.forEach((el) => {
    counter[el] = (counter[el] || 0) + 1;
  });

  return counter;
};

const vectorizeInput = (input: string, resources: TfidfResources) => {
  const { vocabulary, idf_weights } = resources;
  const tokens = input.toLowerCase().split(/\s+/).filter(Boolean);
  const tokenCounter = getListCounter(tokens);

  const tfs = new Array(idf_weights.length).fill(0);
  const tokenCounterEntries = Object.entries(tokenCounter);
  const totalTerms = tokens.length;

  tokenCounterEntries.forEach(([token, count]) => {
    if (vocabulary.hasOwnProperty(token)) {
      const index = vocabulary[token];
      tfs[index] = count / totalTerms;
    }
  });

  return tfs.map((tf, index) => tf * idf_weights[index]);
};

export const predictSpam = async (input: string): Promise<boolean> => {
  const loadedSession = await loadModel();

  const vector = vectorizeInput(input, resources);
  const inputTensor = new ort.Tensor("float32", Float32Array.from(vector), [
    1,
    resources.idf_weights.length,
  ]);

  const inputName = loadedSession.inputNames[0];
  const outputName = loadedSession.outputNames[0];

  const feeds = { [inputName]: inputTensor };
  const fetches = [outputName];
  const results = await loadedSession.run(feeds, fetches);

  const output = results[outputName].data[0] as number;

  console.log("Output:", output, typeof output);

  return output > 0.5;
};
