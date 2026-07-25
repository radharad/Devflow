import { pricingOptions } from "../constants";
import { CheckCircle2 } from "lucide-react";

const Pricing = () => {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden border-b border-neutral-800 py-24"
    >
      <div className="absolute -top-10 left-0 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-pink-600/20 blur-3xl"></div>
      <div className="container relative mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-sm font-medium text-violet-300">
            FLEXIBLE PRICING
          </span>
          <h2 className="mt-6 text-4xl font-bold sm:text-5xl lg:text-6xl">
            Choose the Perfect
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
              {" "}
              Plan
            </span>
          </h2>
          <p className="mt-6 text-lg leading-8 text-neutral-400">
            Simple pricing with everything you need to build, launch, and grow
            your next React project.
          </p>
        </div>
        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {pricingOptions.map((option, index) => (
            <div
              key={index}
              className={`relative rounded-3xl border bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl
              ${
                option.title === "Pro"
                  ? "border-violet-500 shadow-xl shadow-violet-500/20 scale-105"
                  : "border-white/10 hover:border-violet-500/40"
              }`}
            >
              {option.title === "Pro" && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-5 py-2 text-sm font-semibold text-white shadow-lg">
                  ⭐ Most Popular
                </span>
              )}
              <h3 className="mt-4 text-3xl font-bold">
                {option.title}
              </h3>
              <div className="mt-8">
                <span className="text-5xl font-extrabold">
                  {option.price}
                </span>

                <span className="ml-2 text-neutral-400">
                  /month
                </span>
              </div>
              <ul className="mt-10 space-y-5">
                {option.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-violet-500/20 text-violet-400">
                      <CheckCircle2 size={16} />
                    </div>
                    <span className="text-neutral-300">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="#testimonials"
                className={`mt-10 inline-flex w-full items-center justify-center rounded-full px-6 py-3 font-semibold transition duration-300
                ${
                  option.title === "Pro"
                    ? "bg-gradient-to-r from-violet-600 to-pink-600 text-white hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/30"
                    : "border border-white/10 hover:border-violet-500 hover:bg-white/5"
                }`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>
        <div className="mt-20 rounded-3xl border border-violet-500/20 bg-gradient-to-r from-violet-500/10 to-pink-500/10 p-10 text-center backdrop-blur-xl">
          <h3 className="text-3xl font-bold">
            Still Confused?
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-400">
            Join thousands of developers building beautiful React applications
            with our modern UI components and development workflow.
          </p>
          <a
            href="#testimonials"
            className="mt-8 inline-flex rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-8 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-500/30"
          >
            Read Customer Reviews
          </a>
        </div>
      </div>
    </section>
  );
};

export default Pricing;