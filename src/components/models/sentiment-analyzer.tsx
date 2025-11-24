import { useEffect, useState } from "react";
import { predictSentiment } from "../../models/sentiment.model";

const outputLabels = ["Irrelevant", "Negative", "Neutral", "Positive"];
const colors = [
  "text-gray-600",
  "text-red-600",
  "text-yellow-600",
  "text-green-600",
];

const SentimentAnalyzer = () => {
  const [text, setText] = useState("");
  const [result, setResult] = useState<null | number>(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = async () => {
    if (!text) return;

    setLoading(true);
    try {
      const sentiment = await predictSentiment(text);
      setResult(sentiment);
    } catch (error) {
      console.error("Error predicting sentiment:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setResult(null);
  }, [text]);

  return (
    <div className="h-full w-full flex justify-center items-center">
      <div className="flex flex-col items-center gap-8">
        <div className="text-2xl font-bold">Sentiment Analyzer</div>
        <textarea
          className="w-[600px] outline-none border border-black h-[200px] p-4 rounded-xl"
          placeholder="Enter or paste the text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="flex items-center gap-8">
          <button
            className="bg-gray-300 px-4 py-2 rounded cursor-pointer disabled:cursor-not-allowed"
            onClick={() => setText("")}
            disabled={loading}
          >
            Clear
          </button>
          <button
            disabled={!text || loading}
            className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-blue-400 hover:bg-blue-500 cursor-pointer disabled:cursor-not-allowed transition flex items-center gap-2"
            onClick={handleCheck}
          >
            {loading ? "Analyzing..." : "Analyze"}
          </button>
        </div>
        {result !== null && (
          <div className={`text-2xl font-bold ${colors[result]}`}>
            {outputLabels[result]}
          </div>
        )}
      </div>
    </div>
  );
};

export default SentimentAnalyzer;
