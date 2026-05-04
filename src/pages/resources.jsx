import { useState } from "react";
import { FaSearch, FaLink } from "react-icons/fa";
import ReactMarkdown from "react-markdown";

export default function Resources() {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(false);

  // MOCK DATA
  const resources = [
    {
      title: "Frontend Roadmap 2026",
      type: "Roadmap",
      desc: "Step-by-step guide to becoming a frontend engineer.",
      tag: "Career",
    },
    {
      title: "React Performance Guide",
      type: "Guide",
      desc: "Optimize React apps like a senior engineer.",
      tag: "React",
    },
    {
      title: "System Design Basics",
      type: "Course",
      desc: "Understand scalable system architecture.",
      tag: "Backend",
    },
    {
      title: "Git & GitHub Mastery",
      type: "Tool",
      desc: "Version control for real-world teams.",
      tag: "Tools",
    },
    {
      title: "JavaScript Deep Dive",
      type: "Guide",
      desc: "Closures, async, event loop explained simply.",
      tag: "JavaScript",
    },
    {
      title: "Open Source Starter Kit",
      type: "Project",
      desc: "Start contributing to real projects.",
      tag: "Community",
    },
  ];

  const links = [
    { name: "MDN Docs", url: "https://developer.mozilla.org" },
    { name: "Roadmap.sh", url: "https://roadmap.sh" },
    { name: "Dev.to", url: "https://dev.to" },
    { name: "GitHub Docs", url: "https://docs.github.com" },
    { name: "FreeCodeCamp", url: "https://freecodecamp.org" },
  ];

  const filtered = resources.filter((r) =>
    `${r.title} ${r.desc} ${r.tag}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const article = {
    title: "Becoming a Frontend Engineer in 2026",
    author: {
      name: "DevDiaries Editorial",
      role: "Community Knowledge Team",
      bio: "We curate real-world developer lessons from engineers who are still building.",
    },
    content: `
I still remember the first time I tried to become a frontend developer.

I thought it was simple — learn HTML, CSS, JavaScript… and you're done.

I was wrong.

Frontend engineering is not about tools. It is about thinking in systems.



## The Beginning

HTML, CSS, JavaScript.

Everything feels easy… until it breaks.
<br>
Why is my layout broken on mobile? Why does this component re-render when I type? Why is my API call so slow?

You start Googling, trying random fixes, and eventually get it working.

But you have no idea why it broke in the first place.

## The Turning Point

React feels powerful but confusing.

But once you understand *why it exists*, everything changes.

<br>

## Real Growth

You grow when you build:

- dashboards
- APIs
- real applications

Not tutorials.

<br>

## Final Thought

You don’t become senior by time.

You become senior by solving real problems consistently.
`,
  };

  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white px-6 py-10">

      {/* HEADER */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold">Developer Resources</h1>

        <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-xl mx-auto">
          Everything you need to grow from junior to senior — curated by DevDiaries.
        </p>

        {/* SEARCH */}
        <div className="mt-6 flex justify-center">
          <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-900 border px-4 py-2 rounded-lg w-full max-w-md">
            <FaSearch className="text-gray-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search resources..."
              className="bg-transparent outline-none w-full"
            />
          </div>
        </div>
      </div>

      {/* QUICK LINKS */}
      <div className="mb-10">
        <h2 className="font-semibold mb-3">🔗 Quick Links</h2>

        <div className="flex flex-wrap gap-3">
          {links.map((l, i) => (
            <a
              key={i}
              href={l.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-900 border text-sm hover:scale-105 transition"
            >
              <FaLink className="text-purple-500" />
              {l.name}
            </a>
          ))}
        </div>
      </div>

      {/* FEATURED ARTICLE */}
      <div className="max-w-4xl mx-auto mb-16">

        <h2 className="text-2xl font-bold mb-3">{article.title}</h2>

        <div className="text-sm text-gray-500 mb-6">
          <p className="font-semibold text-gray-700 dark:text-gray-300">
            {article.author.name}
          </p>
          <p>{article.author.role}</p>
        </div>

        <div className="bg-gray-100 dark:bg-gray-900 border rounded-2xl p-6 md:p-10">

          <div className={`prose dark:prose-invert max-w-none ${!expanded ? "line-clamp-6" : ""}`}>
            <ReactMarkdown>{article.content}</ReactMarkdown>
          </div>

          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-4 text-purple-500 font-semibold"
          >
            {expanded ? "Show less ↑" : "Read more ↓"}
          </button>

        </div>

        {/* AUTHOR */}
        <div className="mt-6 p-4 border rounded-xl bg-gray-50 dark:bg-gray-900">
          <h3 className="font-semibold">About author</h3>
          <p className="text-sm text-gray-500 mt-1">
            {article.author.bio}
          </p>
        </div>

      </div>

      {/* RESOURCES GRID */}
      <div className="grid md:grid-cols-3 gap-6">
        {filtered.map((r, i) => (
          <div
            key={i}
            className="p-5 rounded-xl border bg-gray-100 dark:bg-gray-900"
          >
            <h3 className="font-bold text-lg">{r.title}</h3>
            <p className="text-sm text-gray-500 mt-1">{r.type}</p>
            <p className="text-sm mt-2">{r.desc}</p>
            <span className="text-xs text-purple-500 mt-3 block">
              #{r.tag}
            </span>
          </div>
        ))}
      </div>

      {/* EMPTY STATE */}
      {filtered.length === 0 && (
        <div className="text-center text-gray-500 mt-20">
          No resources found.
        </div>
      )}

    </div>
  );
}