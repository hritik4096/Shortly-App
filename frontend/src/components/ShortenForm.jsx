import React, { useState } from "react";
import { api } from "../api";

export default function ShortenForm() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await api.post("/shorten", { originalUrl: url });
    setShortUrl(`http://localhost:5000/${res.data.shortId}`);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="mb-8 max-w-xl mx-auto">

      <div className="backdrop-blur-md bg-white/70 border border-slate-200 
                     shadow-lg rounded-xl p-6 transition hover:shadow-xl">

        <h2 className="text-2xl font-bold mb-4 text-slate-700 text-center">
          🔗 Shorten Your URL
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">

          <input
            type="text"
            placeholder="Paste your long URL here..."
            className="flex-1 px-4 py-2 border border-slate-300 rounded-lg 
                       focus:ring-2 focus:ring-blue-500 focus:outline-none 
                       shadow-sm"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />

          <button
            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg 
                       hover:bg-blue-700 transition active:scale-95 shadow"
          >
            Shorten
          </button>
        </form>

        {shortUrl && (
          <div className="mt-5 bg-blue-50 border border-blue-200 p-4 rounded-lg">
            <p className="font-medium text-slate-700">Your Short URL:</p>

            <div className="mt-2 flex items-center gap-2">

              <a
                href={shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 font-semibold underline break-all"
              >
                {shortUrl}
              </a>

              <button
                onClick={copyToClipboard}
                className="px-3 py-1 bg-blue-600 text-white rounded-md 
                           text-sm hover:bg-blue-700 transition active:scale-95"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
