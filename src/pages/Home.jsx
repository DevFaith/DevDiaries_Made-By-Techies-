// src/pages/Home.jsx
import {
  FaSpotify,
  FaYoutube,
  FaApple,
  FaMicrophone,
  FaUsers,
  FaCode,
  FaRocket,
  FaFacebook,
  FaLinkedin,
  FaTiktok,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white transition-colors duration-300">

      {/* HERO SECTION */}
      <div className="grid md:grid-cols-2 gap-10 px-8 py-16 items-center">

        {/* LEFT */}
        <div>
          <p className="text-purple-500 text-sm mb-3">
            REAL STORIES. REAL STRUGGLES. REAL IMPACT.
          </p>

          <h1 className="text-6xl font-bold leading-tight">
            Tech journeys.
            <br />
            <span className="text-purple-600 dark:text-purple-400">
              Unfiltered.
            </span>
          </h1>

          <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-md">
            DevDiaries_Made By Techies brings you raw conversations
            with developers, engineers, founders and CEOs.
          </p>

          <div className="mt-6 flex gap-4 items-center">
            <button className="bg-purple-600 text-white px-6 py-3 rounded-lg">
              ▶ Watch Latest Episode
            </button>

            <button className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white">
              Explore Episodes →
            </button>
          </div>

          {/* PLATFORM ICONS */}
        {/* PLATFORM ICONS */}
<div className="mt-8 text-sm text-gray-500 dark:text-gray-400">
  <p className="mb-3">Listen on your favorite platform</p>

  {/* 
      Added 'flex-wrap' so icons move to the next line on mobile.
      Added 'gap-y-4' for vertical spacing when wrapped. 
  */}
  <div className="flex flex-wrap gap-x-6 gap-y-4 mt-3 items-center font-medium">

    <span className="flex items-center gap-2 text-green-500 hover:opacity-80 cursor-default">
      <a href="https://open.spotify.com/show/yourpodcast" target="_blank" rel="noreferrer">
      <FaSpotify className="text-lg" /> Spotify
    </a>
    </span>

    <span className="flex items-center gap-2 text-gray-700 dark:text-gray-200 hover:opacity-80 cursor-default">
      <FaApple className="text-lg" /> Apple
    </span>

    <span className="flex items-center gap-2 text-red-500 hover:opacity-80 cursor-default">
      <a href="https://www.youtube.com/@devdiaries_madebytechies" target="_blank" rel="noreferrer">
      <FaYoutube className="text-lg" /> YouTube
    </a>
    </span>

    <span className="flex items-center gap-2 text-blue-700 dark:text-blue-400 hover:opacity-80 cursor-default">
      <a href="https://www.linkedin.com/company/113108075/admin/dashboard/" target="_blank" rel="noreferrer">
      <FaLinkedin className="text-lg" /> LinkedIn
    </a>
    </span>

    {/* Typo fixed: changed 'Span' to 'span' */}
    <span className="flex items-center gap-2 text-blue-400 dark:text-blue-500 hover:opacity-80 cursor-default">
      <a href="https://x.com/Devdiaries78256" target="_blank" rel="noreferrer">
      <FaTwitter className="text-lg" /> X (Twitter)
    </a>
    </span>

    <span className="flex items-center gap-2 text-pink-500 dark:text-pink-400 hover:opacity-80 cursor-default">
      <a href="https://www.tiktok.com/@devdiaries_madeby" target="_blank" rel="noreferrer">
      <FaTiktok className="text-lg" /> TikTok
    </a>  
    </span>

    <span className="flex items-center gap-2 text-blue-600 dark:text-blue-500 hover:opacity-80 cursor-default">
      <a href="https://www.facebook.com/profile.php?id=61570689175076" target="_blank" rel="noreferrer">
      <FaFacebook className="text-lg" /> Facebook
    </a>
    </span>

    <span className="flex items-center gap-2 text-gray-700 dark:text-gray-200 hover:opacity-80 cursor-default">
      <a href="https://www.instagram.com/devdairies_madebytechies/" target="_blank" rel="noreferrer">
      <FaInstagram className="text-lg" /> Instagram
    </a>
    </span>

    <span className="flex items-center gap-2 text-purple-500 hover:opacity-80 cursor-default">
      <FaMicrophone className="text-lg" /> Podcasts
    </span>

  </div>
</div>

          {/* SOCIAL LINKS */}
          {/* <div className="mt-6">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Follow DevDiaries
            </p>

            <div className="flex gap-4 text-sm">

              <a
                href="https://instagram.com/yourhandle"
                target="_blank"
                rel="noreferrer"
                className="text-gray-600 dark:text-gray-300 hover:text-purple-500"
              >
                Instagram
              </a>

              <a
                href="https://www.youtube.com/@devdiaries_madebytechies"
                target="_blank"
                rel="noreferrer"
                className="text-gray-600 dark:text-gray-300 hover:text-red-500"
              >

                YouTube
              </a>

              <a
                href="https://twitter.com/yourhandle"
                target="_blank"
                rel="noreferrer"
                className="text-gray-600 dark:text-gray-300 hover:text-blue-400"
              >
                <FaTwitter  className="inline-block mr-1" />
                X (Twitter)
              </a>

              <a
                href="https://tiktok.com/@yourhandle"
                target="_blank"
                rel="noreferrer"
                className="text-gray-600 dark:text-gray-300 hover:text-pink-500"
              >
                <FaTiktok className="inline-block mr-1" />
                TikTok
              </a>

              <a
                href="https://linkedin.com/company/yourhandle"
                target="_blank"
                rel="noreferrer"
                className="text-gray-600 dark:text-gray-300 hover:text-blue-700"
              >
                <FaLinkedin className="inline-block mr-1" />
                LinkedIn
              </a>

              <a
                href="https://facebook.com/yourhandle"
                target="_blank"
                rel="noreferrer"
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600"
              >
                <FaFacebook className="inline-block mr-1" />
                Facebook
              </a>

              

            </div>
          </div> */}

        </div>

        {/* RIGHT - FEATURED EPISODE */}
        <div className="flex justify-center items-center">

          <div className="w-full max-w-md aspect-square bg-gray-100 dark:bg-gray-900 rounded-3xl p-8 border border-gray-200 dark:border-gray-800 relative flex flex-col justify-between shadow-lg hover:scale-[1.02] transition">

            <div>
              <p className="text-purple-500 text-sm mb-2">Latest Episode</p>

              <h2 className="text-xl font-bold leading-snug">
                I built a startup with $0. Here's what no one tells you.
              </h2>

              <p className="text-gray-600 dark:text-gray-400 mt-2">
                with Sarah K.
              </p>
            </div>

            <div className="mt-6">
              <button className="bg-purple-600 text-white px-5 py-2 rounded-lg w-full">
                ▶ Play Episode
              </button>
            </div>

            <div className="absolute bottom-4 right-4 bg-white dark:bg-black px-3 py-1 text-xs rounded border border-gray-300 dark:border-gray-700">
              EP. 27 • 32:45
            </div>

          </div>

        </div>

      </div>

      {/* GUEST ROW */}
      <div className="flex gap-4 px-8 mb-16 overflow-x-auto">
        {[
          { name: "John O.", role: "Netflix" },
          { name: "Chepngetich M.", role: "M-Pesa" },
          { name: "Tobi L.", role: "Payflow" },
          { name: "Peace I.", role: "GitHub" },
        ].map((g, i) => (
          <div
            key={i}
            className="bg-gray-100 dark:bg-gray-900 px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-800 min-w-[180px]"
          >
            <p className="font-semibold">{g.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{g.role}</p>
          </div>
        ))}
      </div>

      {/* FEATURES */}
      <div className="grid md:grid-cols-4 gap-6 px-8 pb-16">
        {[
          { icon: <FaUsers />, title: "Real Conversations" },
          { icon: <FaCode />, title: "For the Community" },
          { icon: <FaRocket />, title: "Opportunities" },
          { icon: <FaMicrophone />, title: "Be Featured" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-gray-100 dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800"
          >
            <div className="text-purple-500 text-2xl mb-3">
              {item.icon}
            </div>

            <h3 className="text-lg font-semibold mb-2">
              {item.title}
            </h3>

            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Built for devs to learn, grow and share real experiences.
            </p>
          </div>
        ))}
      </div>

      {/* TESTIMONIALS */}
     {/* 🔁 TESTIMONIAL CAROUSEL */}
<div className="px-8 pb-20">
  <h2 className="text-2xl font-bold text-center mb-8">
    Built for Developers. Backed by Real Stories.
  </h2>

  <div className="overflow-hidden">
    <div className="flex gap-6 w-max animate-scroll">

      {[
        {
          name: "Faith W.",
          role: "Frontend Developer",
          quote: "DevDiaries made me realize I’m not alone. It gave me clarity and confidence.",
        },
        {
          name: "Brian K.",
          role: "Backend Engineer",
          quote: "This podcast feels like mentorship. It pushed me to keep building.",
        },
        {
          name: "Amina J.",
          role: "Junior Developer",
          quote: "I stopped doubting myself after listening to these stories.",
        },
        {
          name: "Kelvin M.",
          role: "Startup Founder",
          quote: "This is more than content. DevDiaries is a movement.",
        },
        {
          name: "Sarah N.",
          role: "Fullstack Developer",
          quote: "I finally feel seen as a developer in Africa’s tech space.",
        },
        {
          name: "David O.",
          role: "Software Engineer",
          quote: "The honesty here is unmatched. No sugarcoating, just truth.",
        },
        {
          name: "Joy A.",
          role: "UI/UX Designer",
          quote: "It helped me understand how design fits into real dev teams.",
        },
        {
          name: "Alex M.",
          role: "Mobile Developer",
          quote: "I got my first freelance gig after watching these stories.",
        },
        {
          name: "Peter K.",
          role: "DevOps Engineer",
          quote: "Every episode feels like a masterclass in real-world tech.",
        },
        {
          name: "Linda W.",
          role: "Product Manager",
          quote: "Finally, a platform that shows the human side of tech.",
        },

        // 🔁 duplicated for smooth infinite scroll effect
        {
          name: "Faith W.",
          role: "Frontend Developer",
          quote: "DevDiaries made me realize I’m not alone. It gave me clarity and confidence.",
        },
        {
          name: "Brian K.",
          role: "Backend Engineer",
          quote: "This podcast feels like mentorship. It pushed me to keep building.",
        },
      ].map((t, i) => (
        <div
          key={i}
          className="min-w-[300px] bg-gray-100 dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800"
        >
          <p className="text-gray-700 dark:text-gray-300 italic text-sm">
            “{t.quote}”
          </p>

          <div className="mt-4">
            <p className="font-semibold">{t.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {t.role}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

      {/* CTA */}
      <div className="px-8 mb-20 flex justify-center items-center">

        <div className="w-full max-w-2xl aspect-square bg-gradient-to-br from-purple-700 to-purple-500 text-white rounded-3xl flex flex-col justify-center items-center text-center p-10 shadow-2xl">

          <h2 className="text-3xl md:text-4xl font-bold">
            Join the DevDiaries Movement
          </h2>

          <p className="mt-4 text-sm md:text-base opacity-90 max-w-sm">
            Learn. Connect. Grow. You're not building alone.
          </p>

          <div className="mt-8 w-full flex flex-col gap-4 items-center">

            <input
              placeholder="Enter your email"
              className="w-full max-w-sm px-4 py-3 rounded-lg text-black outline-none"
            />

            <button className="bg-black text-white px-6 py-3 rounded-lg w-full max-w-sm hover:scale-105 transition">
              Join the Community
            </button>

            <button className="border border-white px-6 py-3 rounded-lg w-full max-w-sm hover:bg-white hover:text-purple-700 transition">
              🎮 Join Discord
              <a href="https://discord.gg/PeDNQup6a" target="_blank" rel="noreferrer" className="ml-2 text-sm opacity-80">
                (It's free!)
              </a>
            </button>

          </div>

        </div>

      </div>

      {/* ABOUT */}
      <div className="px-8 pb-20">

        <div className="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-10 text-center">

          <h2 className="text-2xl md:text-3xl font-bold">
            More than a podcast — a developer movement.
          </h2>

          <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            DevDiaries shares raw, unfiltered stories from developers, founders,
            and engineers across Africa and beyond.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">

            <div>
              <h3 className="text-2xl font-bold text-purple-600">50+</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Episodes</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-600">30+</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Guests</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-600">5K+</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Listeners</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-600">1 Community</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Movement</p>
            </div>

          </div>

        </div>

      </div>

      {/* FOOTER */}
      <div className="px-8 pb-10 mt-10 border-t border-gray-200 dark:border-gray-800">

        <div className="grid md:grid-cols-4 gap-8 mt-10">

          <div>
            <h3 className="text-xl font-bold text-purple-600">DevDiaries</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Real tech stories from developers building the future.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Navigate</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>Home</li>
              <li>Episodes</li>
              <li>Guests</li>
              <li>About</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Community</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>Discord</li>
              <li>Newsletter</li>
              <li>Be Featured</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Follow Us</h4>

            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">

              <li>
                <a href="https://instagram.com/yourhandle" target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </li>

              <li>
                <a href="https://www.youtube.com/@devdiaries_madebytechies" target="_blank" rel="noreferrer">
                  YouTube
                </a>
              </li>

              <li>
                <a href="https://twitter.com/yourhandle" target="_blank" rel="noreferrer">
                  X (Twitter)
                </a>
              </li>

            </ul>
          </div>

        </div>

        <div className="mt-10 text-center text-xs text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} DevDiaries. Built with ❤️ by developers.
        </div>

      </div>

    </div>
  );
}