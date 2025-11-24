import { useState } from "react";
import EmailSpamDetector from "./components/models/email-spam-detector";
import SentimentAnalyzer from "./components/models/sentiment-analyzer";
import SpeechToText from "./components/models/speech-to-text";
import Dropdown from "./components/ui/dropdown";

const MODELS = [
  { id: "email-spam-detector", name: "Email spam detector" },
  { id: "sentiment-analyzer", name: "Sentiment Analyzer" },
  { id: "speech-to-text", name: "Speech to Text" },
] as const;

function App() {
  const [selectedModel, setSelectedModel] = useState<
    (typeof MODELS)[number]["id"]
  >(MODELS[0].id);

  return (
    <div className="h-screen w-screen flex flex-col">
      <div className="p-4 border-b border-gray-200 flex justify-center">
        <Dropdown
          options={MODELS}
          value={selectedModel}
          onChange={setSelectedModel}
        />
      </div>
      <div className="flex-1 flex justify-center items-center">
        {selectedModel === "email-spam-detector" && <EmailSpamDetector />}
        {selectedModel === "sentiment-analyzer" && <SentimentAnalyzer />}
        {selectedModel === "speech-to-text" && <SpeechToText />}
      </div>
    </div>
  );
}

export default App;
