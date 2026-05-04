import { useState } from "react";
import {
  FaHashtag,
  FaSearch,
  FaUserPlus,
} from "react-icons/fa";

export default function Community() {
  const [search, setSearch] = useState("");

  // MOCK DATA
  const tags = [
    { name: "React", count: 412 },
    { name: "AI", count: 389 },
    { name: "Career", count: 356 },
    { name: "Debugging", count: 244 },
    { name: "Rust", count: 198 },
    { name: "SideProject", count: 187 },
    { name: "Startup", count: 156 },
    { name: "Leadership", count: 134 },
    { name: "Performance", count: 121 },
    { name: "Testing", count: 98 },
    { name: "Wellness", count: 87 },
  ];

  const people = [
    {
      initials: "AR",
      name: "Alex Rivera",
      role: "Frontend Engineer",
      bio: "React, design systems, building in public.",
      skills: ["React", "TS", "Tailwind"],
      diaries: 28,
    },
    {
      initials: "PS",
      name: "Priya Shah",
      role: "Staff Engineer",
      bio: "Distributed systems and stubborn debugging.",
      skills: ["Go", "K8s", "Postgres"],
      diaries: 41,
    },
    {
      initials: "MO",
      name: "Marcus Okafor",
      role: "Backend Engineer",
      bio: "Ex-FAANG, now at a 4-person startup.",
      skills: ["Go", "Postgres", "AWS"],
      diaries: 12,
    },
    {
      initials: "LW",
      name: "Lin Wei",
      role: "Systems Engineer",
      bio: "Rust enjoyer. RSS evangelist.",
      skills: ["Rust", "Tokio", "SQLite"],
      diaries: 19,
    },
    {
      initials: "SK",
      name: "Sara Klein",
      role: "Tech Lead",
      bio: "Learning to lead without writing all the code.",
      skills: ["TS", "Node", "GraphQL"],
      diaries: 9,
    },
    {
      initials: "JB",
      name: "Jordan Bell",
      role: "Full-Stack Dev",
      bio: "Recovering from burnout, building gently.",
      skills: ["Next.js", "Prisma", "tRPC"],
      diaries: 22,
    },
    {
      initials: "DF",
      name: "Diego Fuentes",
      role: "Mobile Engineer",
      bio: "iOS by day, Android by night, regretful by morning.",
      skills: ["Swift", "Kotlin", "React Native"],
      diaries: 16,
    },
    {
      initials: "HT",
      name: "Hana Tanaka",
      role: "ML Engineer",
      bio: "Tiny models, big dreams.",
      skills: ["Python", "PyTorch", "JAX"],
      diaries: 24,
    },
  ];

  const filteredPeople = people.filter((p) =>
    `${p.name} ${p.role} ${p.bio} ${p.skills.join(" ")}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white px-6 py-10">

      {/* HEADER */}
      <div className="text-center mb-10">

        <h1 className="text-4xl font-bold">
          Discover Techies
        </h1>

        <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-xl mx-auto">
          People writing honestly about their craft. Find your people, follow their journals, steal their lessons.
        </p>

        {/* SEARCH */}
        <div className="mt-6 flex justify-center">
          <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-900 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-800 w-full max-w-md">

            <FaSearch className="text-gray-500" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search developers, skills, roles..."
              className="bg-transparent outline-none w-full"
            />
          </div>
        </div>

      </div>

      {/* TAGS */}
      <div className="mb-10">
        <h2 className="font-semibold mb-3 flex items-center gap-2">
          🔥 Trending tags this week
        </h2>

        <div className="flex flex-wrap gap-3">

          {tags.map((t, i) => (
            <div
              key={i}
              className="px-3 py-1 bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full text-sm flex items-center gap-2"
            >
              <FaHashtag className="text-purple-500" />
              {t.name} <span className="text-gray-400">{t.count}</span>
            </div>
          ))}

        </div>
      </div>

      {/* PEOPLE GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredPeople.map((p, i) => (
          <div
            key={i}
            className="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:scale-[1.02] transition"
          >

            {/* HEADER */}
            <div className="flex items-center gap-4">

              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-600 text-white font-bold">
                {p.initials}
              </div>

              <div>
                <h3 className="font-semibold">{p.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {p.role}
                </p>
              </div>

            </div>

            {/* BIO */}
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">
              {p.bio}
            </p>

            {/* SKILLS */}
            <div className="flex flex-wrap gap-2 mt-3">
              {p.skills.map((s, idx) => (
                <span
                  key={idx}
                  className="text-xs px-2 py-1 bg-white dark:bg-black border border-gray-300 dark:border-gray-700 rounded-full"
                >
                  {s}
                </span>
              ))}
            </div>

            {/* DIARIES */}
            <p className="text-xs text-gray-500 mt-3">
              📓 {p.diaries} diaries
            </p>

            {/* FOLLOW BUTTON */}
            <button className="mt-4 w-full flex items-center justify-center gap-2 bg-purple-600 text-white py-2 rounded-lg hover:scale-105 transition">

              <FaUserPlus />
              Follow

            </button>

          </div>
        ))}

      </div>

      {/* EMPTY STATE */}
      {filteredPeople.length === 0 && (
        <div className="text-center text-gray-500 mt-20">
          No developers found matching your search.
        </div>
      )}

    </div>
  );
}