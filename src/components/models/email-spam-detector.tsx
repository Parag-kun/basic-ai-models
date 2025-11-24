import { useEffect, useState } from "react";
import { predictSpam } from "../../models/spam.model";

const EmailSpamDetector = () => {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<null | boolean>(null);
  const [loading, setLoading] = useState(false);

  const handleSpamCheck = async () => {
    if (!email) return;

    setLoading(true);
    try {
      const isSpam = await predictSpam(email);
      setResult(isSpam);
    } catch (error) {
      console.error("Error predicting spam:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setResult(null);
  }, [email]);

  return (
    <div className="h-full w-full flex justify-center items-center">
      <div className="flex flex-col items-center gap-8">
        <div className="text-2xl font-bold">Check Spam Email</div>
        <textarea
          className="w-[600px] outline-none border border-black h-[200px] p-4 rounded-xl"
          placeholder="Enter or paste the email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <div className="flex items-center gap-8">
          <button
            className="bg-gray-300 px-4 py-2 rounded cursor-pointer disabled:cursor-not-allowed"
            onClick={() => setEmail("")}
            disabled={loading}
          >
            Clear
          </button>
          <button
            disabled={!email || loading}
            className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-blue-400 hover:bg-blue-500 cursor-pointer disabled:cursor-not-allowed transition flex items-center gap-2"
            onClick={handleSpamCheck}
          >
            {loading ? "Checking..." : "Check"}
          </button>
        </div>
        {result !== null && (
          <div
            className={`text-2xl font-bold ${
              result ? "text-red-600" : "text-green-600"
            }`}
          >
            {result ? "Spam Alert!!" : "Not a Spam Email"}
          </div>
        )}
      </div>
    </div>
  );
};

export default EmailSpamDetector;
