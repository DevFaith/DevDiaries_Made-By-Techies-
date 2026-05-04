export default function Sponsor() {
  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white px-6 py-12">

      {/* HERO */}
      <div className="text-center max-w-3xl mx-auto">

        <h1 className="text-4xl md:text-5xl font-bold">
          Partner with DevDiaries
        </h1>

        <p className="mt-4 text-gray-600 dark:text-gray-400">
          Reach developers, engineers, and builders who are actively growing in tech.
        </p>

      </div>

      {/* WHY SPONSOR */}
      <div className="mt-16 max-w-5xl mx-auto grid md:grid-cols-2 gap-10">

        <div className="bg-gray-100 dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-800">

          <h2 className="text-2xl font-bold mb-4">
            Why sponsor DevDiaries?
          </h2>

          <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
            <li>✔ Reach active developers & engineers</li>
            <li>✔ Build trust through storytelling content</li>
            <li>✔ Long-form engagement (not ads that are ignored)</li>
            <li>✔ Community-driven brand exposure</li>
          </ul>

        </div>

        <div className="bg-purple-600 text-white p-8 rounded-2xl">

          <h3 className="text-xl font-bold">
            “We don’t do ads — we do stories that convert.”
          </h3>

          <p className="mt-4 text-sm opacity-90">
            Your brand becomes part of the conversation, not an interruption.
          </p>

        </div>

      </div>

      {/* PACKAGES */}
      <div className="mt-20 text-center">

        <h2 className="text-3xl font-bold">
          Sponsorship Options
        </h2>

        <div className="mt-10 grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

          {[
            {
              title: "Episode Sponsor",
              price: "Per Episode",
              desc: "Your brand featured in a single podcast episode.",
            },
            {
              title: "Monthly Partner",
              price: "Monthly",
              desc: "Consistent exposure across multiple episodes.",
            },
            {
              title: "Community Partner",
              price: "Premium",
              desc: "Deep integration into DevDiaries ecosystem.",
            },
          ].map((p, i) => (
            <div
              key={i}
              className="bg-gray-100 dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800"
            >
              <h3 className="font-bold text-lg">{p.title}</h3>
              <p className="text-purple-500 text-sm mt-1">{p.price}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">
                {p.desc}
              </p>

              <button className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-lg w-full">
                Contact Us
              </button>
            </div>
          ))}

        </div>

      </div>

      {/* CTA */}
      <div className="mt-20 text-center">

        <h2 className="text-3xl font-bold">
          Let’s build something together
        </h2>

        <p className="mt-3 text-gray-600 dark:text-gray-400">
          We respond within 24–48 hours.
        </p>

        <button className="mt-6 bg-black text-white dark:bg-white dark:text-black px-6 py-3 rounded-lg">
          Email Sponsorship Team
        </button>

      </div>

    </div>
  );
}