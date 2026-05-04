import { useState } from "react";
import { FaMicrophone } from "react-icons/fa";

export default function Guests() {
  // MOCK DATA (frontend only for now)
  const [search, setSearch] = useState("");

  const guests = [
    {
      name: "Sarah K",
      role: "Startup Founder",
      company: "BuildAfrica",
      episode: "Building SaaS with $0",
    },
    {
      name: "Brian K",
      role: "Backend Engineer",
      company: "Netflix",
      episode: "Scaling APIs to Millions",
    },
    {
      name: "Amina J",
      role: "Frontend Developer",
      company: "M-Pesa",
      episode: "UI Systems in Fintech",
    },
    {
      name: "Kelvin M",
      role: "DevOps Engineer",
      company: "AWS",
      episode: "Cloud at Scale",
    },
    {
      name: "Joy A",
      role: "UI/UX Designer",
      company: "Spotify",
      episode: "Designing for Millions",
    },
    {
      name: "David O",
      role: "Software Engineer",
      company: "Google",
      episode: "Life at Big Tech",
    },
  ];

  // FILTER LOGIC (frontend search)
  const filteredGuests = guests.filter((g) =>
    `${g.name} ${g.role} ${g.company} ${g.episode}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white px-6 py-10">

      {/* HEADER */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold">🎙 Featured Guests</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Developers, founders & engineers sharing real stories
        </p>

        {/* SEARCH */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search guests, roles, companies..."
          className="mt-6 w-full max-w-md px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 outline-none"
        />
      </div>

      {/* FEATURED GUEST */}
      <div className="mb-10 bg-gradient-to-r from-purple-700 to-purple-500 text-white p-8 rounded-2xl shadow-xl">

        <p className="text-sm opacity-80">🔥 Featured Guest</p>

        <h2 className="text-2xl font-bold mt-2">
          {guests[0].name}
        </h2>

        <p className="text-sm mt-1 opacity-90">
          {guests[0].role} @ {guests[0].company}
        </p>

        <p className="text-sm mt-3 opacity-80">
          🎧 {guests[0].episode}
        </p>

      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredGuests.map((g, i) => (
          <div
            key={i}
            className="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:scale-[1.03] transition shadow-sm"
          >

            {/* ICON */}
            <div className="text-purple-500 text-xl mb-3">
              <FaMicrophone />
            </div>

            {/* NAME */}
            <h3 className="text-lg font-semibold">
              {g.name}
            </h3>

            {/* ROLE */}
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {g.role} @ {g.company}
            </p>

            {/* EPISODE */}
            <p className="text-xs text-gray-400 mt-3">
              🎧 {g.episode}
            </p>

          </div>
        ))}

      </div>

      {/* EMPTY STATE */}
      {filteredGuests.length === 0 && (
        <div className="text-center text-gray-500 mt-20">
          No guests found matching your search.
        </div>
      )}

    </div>
  );
}