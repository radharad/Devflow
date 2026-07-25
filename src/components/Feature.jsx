import { features } from "../constants";

const Feature = () => {
  return (
    <section
      id="features"
      className="relative py-24 border-b border-neutral-800 overflow-hidden"
    >
      <div className="absolute top-20 -left-20 w-72 h-72 bg-violet-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-pink-600/20 rounded-full blur-3xl"></div>
      <div className="container relative mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-sm font-medium text-violet-300">
            WHY CHOOSE US
          </span>
          <h2 className="mt-6 text-4xl font-bold sm:text-5xl lg:text-6xl">
            Powerful Features for
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
              {" "}
              Modern Development
            </span>
          </h2>
          <p className="mt-6 text-lg leading-8 text-neutral-400">
            Everything you need to build fast, scalable, and beautiful web
            applications with React and Tailwind CSS.
          </p>
        </div>
        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-3 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-500/10"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-pink-600 text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                {feature.icon}
              </div>
              <h3 className="mt-8 text-2xl font-semibold transition-colors duration-300 group-hover:text-violet-400">
                {feature.text}
              </h3>
              <p className="mt-4 leading-7 text-neutral-400">
                {feature.description}
              </p>
              <a
                href="#workflow"
                className="mt-8 inline-flex items-center gap-2 font-medium text-violet-400 transition hover:text-violet-300"
              >
                Learn More →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Feature;