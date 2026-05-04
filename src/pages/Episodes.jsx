// src/pages/Episodes.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { FaPlay, FaClock } from "react-icons/fa";

export default function Episodes() {
  const [episodes, setEpisodes] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/episodes")
      .then((res) => setEpisodes(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">

      {/* HEADER */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold">
          🎧 DevDiaries Episodes
        </h1>
        <p className="text-gray-400 mt-2">
          Real stories. Real developers. Real impact.
        </p>
      </div>

      {/* FEATURED SECTION */}
      {episodes.length > 0 && (
        <div className="mb-10">
          <div className="bg-gradient-to-r from-purple-700 to-purple-500 p-6 rounded-2xl shadow-xl">

            <p className="text-sm opacity-80">🔥 Featured Episode</p>

            <h2 className="text-2xl font-bold mt-2">
              {episodes[0].title}
            </h2>

            <p className="text-sm text-white/80 mt-2">
              {episodes[0].description}
            </p>

            <button className="mt-4 bg-black text-white px-5 py-2 rounded-lg flex items-center gap-2 hover:scale-105 transition">
              <FaPlay /> Play Episode
            </button>

          </div>
        </div>
      )}

      {/* EPISODE GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {episodes.map((ep) => (
          <div
            key={ep._id}
            className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md hover:bg-white/10 transition hover:scale-[1.02]"
          >

            {/* TITLE */}
            <h3 className="text-lg font-semibold">
              {ep.title}
            </h3>

            {/* DESCRIPTION */}
            <p className="text-gray-400 text-sm mt-2 line-clamp-3">
              {ep.description}
            </p>

            {/* FOOTER */}
            <div className="flex justify-between items-center mt-5 text-sm text-gray-400">

              <div className="flex items-center gap-2">
                <FaClock />
                <span>{ep.duration || "32 min"}</span>
              </div>

              <button className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition">
                <FaPlay /> Play
              </button>

            </div>

          </div>
        ))}

      </div>

      {/* EMPTY STATE */}
      {episodes.length === 0 && (
        <div className="text-center text-gray-500 mt-20">
          No episodes available yet.
        </div>
      )}

    </div>
  );
}