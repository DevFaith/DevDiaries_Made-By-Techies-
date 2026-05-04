// src/pages/Join.jsx
import { useState } from "react";
import { FaDiscord, FaUser, FaCode } from "react-icons/fa";

export default function Join() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    interest: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Joined:", form);
    alert("Welcome to DevDiaries 🚀");
  };

  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white px-6 py-16">

      {/* HERO */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold">
          Join the DevDiaries Community
        </h1>

        <p className="mt-4 text-gray-600 dark:text-gray-400">
          Connect with developers, engineers, and builders sharing real stories.
        </p>
      </div>

      {/* BENEFITS */}
      <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-5xl mx-auto">

        <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
          <FaCode className="text-purple-500 text-2xl mb-3" />
          <h3 className="font-semibold">Learn from Builders</h3>
          <p className="text-sm text-gray-500 mt-2">
            Real experiences, not tutorials.
          </p>
        </div>

        <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
          <FaUser className="text-purple-500 text-2xl mb-3" />
          <h3 className="font-semibold">Meet Developers</h3>
          <p className="text-sm text-gray-500 mt-2">
            Build your network in tech.
          </p>
        </div>

        <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
          <FaDiscord className="text-purple-500 text-2xl mb-3" />
          <h3 className="font-semibold">Community Access</h3>
          <p className="text-sm text-gray-500 mt-2">
            Discord + opportunities.
          </p>
        </div>

      </div>

      {/* FORM */}
      <div className="mt-16 max-w-xl mx-auto bg-gray-100 dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-800">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Create your profile
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="name"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-white dark:bg-black border border-gray-300 dark:border-gray-700 outline-none"
          />

          <input
            name="email"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-white dark:bg-black border border-gray-300 dark:border-gray-700 outline-none"
          />

          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-white dark:bg-black border border-gray-300 dark:border-gray-700 outline-none"
          >
            <option value="">Select your role</option>
            <option>Frontend Developer</option>
            <option>Backend Developer</option>
            <option>Fullstack Developer</option>
            <option>Designer</option>
            <option>Student</option>
          </select>

          <input
            name="interest"
            placeholder="What are you learning/building?"
            value={form.interest}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-white dark:bg-black border border-gray-300 dark:border-gray-700 outline-none"
          />

          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition"
          >
            Join Community
          </button>

        </form>

      </div>

      {/* DISCORD CTA */}
      <div className="text-center mt-12">
        <button className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
          <FaDiscord />
          <a href="https://discord.gg/PeDNQup6a" target="_blank" rel="noreferrer">
            Join Discord
          </a>
        </button>
      </div>

    </div>
  );
}