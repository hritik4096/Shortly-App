import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function UrlList() {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copyId, setCopyId] = useState(null);

  // Fetch URLs safely inside useEffect
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/api/urls/all");
        setUrls(res.data);
      } catch (err) {
        console.error("Failed to fetch URLs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Delete URL handler
const handleDelete = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this URL?");
  if (!confirmDelete) return;

  try {
    await api.delete(`/api/url/${id}`); // ✅ FIXED ROUTE
    setUrls((prev) => prev.filter((u) => u._id !== id));
  } catch (err) {
    console.error("Failed to delete URL:", err);
  }
};

  // Copy short URL handler
  const handleCopy = async (shortUrl, id) => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopyId(id);

      setTimeout(() => setCopyId(null), 2000);
    } catch {
      alert("Copy failed");
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-10 text-gray-500 text-lg">Loading URLs...</div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto mt-6 px-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-5 text-center">
        🔗 All Shortened URLs
      </h2>

      <ul className="space-y-4">
        {urls.map((u) => {
          const shortLink = `http://localhost:5000/${u.shortId}`;

          return (
            <li
              key={u._id}
              className="bg-white rounded-xl shadow-lg border border-gray-200 p-5 
              hover:shadow-2xl transition-all duration-300 hover:scale-[1.01]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                {/* Original URL */}
                <p className="text-sm text-gray-500 truncate max-w-full sm:max-w-[70%]">
                  <span className="font-semibold text-gray-700">Original:</span>{" "}
                  {u.originalUrl}
                </p>

                {/* Click count badge */}
                <span className="px-3 py-1 text-sm bg-blue-100 text-blue-700 
                rounded-full font-medium w-max">
                  {u.clicks} clicks
                </span>
              </div>

              {/* Short URL with Copy button */}
              <div className="mt-3 flex items-center gap-3 flex-wrap">
                <p className="text-gray-700">
                  <span className="font-semibold">Short:</span>{" "}
                  <a
                    href={shortLink}
                    className="text-blue-600 font-medium underline hover:text-blue-800 transition"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {shortLink}
                  </a>
                </p>

                <button
                  onClick={() => handleCopy(shortLink, u._id)}
                  className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 
                  rounded-md border border-gray-300 transition"
                >
                  {copyId === u._id ? "Copied!" : "Copy"}
                </button>
              </div>

              {/* Delete button */}
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => handleDelete(u._id)}
                  className="px-4 py-2 bg-red-50 text-red-600 border border-red-200 
                  rounded-lg hover:bg-red-100 hover:border-red-300 
                  transition font-medium"
                >
                  Delete
                </button>
              </div>
            </li>
          );
        })}

        {/* Empty state */}
        {urls.length === 0 && (
          <p className="text-center text-gray-500 mt-8 text-lg">
            No URLs found. Start by creating one!
          </p>
        )}
      </ul>
    </div>
  );
}
