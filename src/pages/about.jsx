export default function About() {
  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white px-6 py-12">

      {/* HERO */}
      <div className="max-w-4xl mx-auto text-center">

        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Built for Developers Who
          <span className="text-purple-600"> Tell the Truth</span>
        </h1>

        <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          DevDiaries is not just a podcast or a platform it’s a space where developers,
          engineers, and builders share what really happens behind the code.
        </p>

      </div>

      {/* STORY SECTION */}
      <div className="mt-20 max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        <div className="bg-gray-100 dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-800">

          <h2 className="text-2xl font-bold mb-4">
            Why DevDiaries exists
          </h2>

          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
            The tech world looks perfect from the outside LinkedIn posts, success stories,
            “I got hired at FAANG” headlines.

            <br /><br />

            But behind that, there is burnout, confusion, rejection, imposter syndrome, and late nights
            fixing bugs no one talks about.

            <br /><br />

            DevDiaries was created to show both sides the wins and the struggles.
          </p>

        </div>

        <div className="bg-purple-600 text-white p-8 rounded-2xl shadow-xl">

          <h3 className="text-xl font-bold">
            “We don’t glorify success we document the journey.”
          </h3>

          <p className="mt-4 text-sm opacity-90">
            Every developer has a story. We just make sure it’s heard.
          </p>

        </div>

      </div>

      {/* MISSION */}
      <div className="mt-20 text-center max-w-3xl mx-auto">

        <h2 className="text-3xl font-bold">
          Our Mission
        </h2>

        <p className="mt-4 text-gray-600 dark:text-gray-400">
          To help developers grow through real conversations, shared experiences,
          and honest storytelling not perfection.
        </p>

      </div>

      {/* VALUES */}
      <div className="mt-16 grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

        {[
          {
            title: "Authenticity",
            desc: "No filters. No fake success stories. Just real journeys.",
          },
          {
            title: "Community",
            desc: "A space where developers learn from each other.",
          },
          {
            title: "Growth",
            desc: "Helping you move from confusion to clarity in tech.",
          },
        ].map((v, i) => (
          <div
            key={i}
            className="bg-gray-100 dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800"
          >
            <h3 className="font-bold text-lg mb-2">{v.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {v.desc}
            </p>
          </div>
        ))}

      </div>

      {/* IMPACT */}
      <div className="mt-20 bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-10 max-w-5xl mx-auto text-center">

        <h2 className="text-2xl font-bold">
          This is bigger than content.
        </h2>

        <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          DevDiaries is building a generation of developers who are not afraid to share
          their struggles, ask questions, and grow in public.
        </p>

        <div className="mt-8 text-purple-600 font-bold text-lg">
          Join the movement. Build in public. Grow together.
        </div>

      </div>

      {/* CTA */}
      <div className="mt-20 text-center">

        <h2 className="text-3xl font-bold">
          Want to be featured?
        </h2>

        <p className="mt-3 text-gray-600 dark:text-gray-400">
          Share your story with the DevDiaries community: devdiariesmadebytechies@gmail.com
        </p>

        <button className="mt-6 bg-purple-600 text-white px-6 py-3 rounded-lg hover:scale-105 transition">
          Submit Your Story
        </button>

      </div>

    </div>
  );
}