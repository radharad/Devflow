import { CheckCircle2 } from "lucide-react";
import { checklistItems } from "../constants";
import codeImg from "../assets/images/code.jpg";

const Workflow = () => {
  return (
    <section
      id="workflow"
      className="relative overflow-hidden border-b border-neutral-800 py-24"
    >
      <div className="absolute top-10 right-0 h-80 w-80 rounded-full bg-violet-600/20 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-pink-600/20 blur-3xl"></div>

      <div className="container relative mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-sm font-medium text-violet-300">
            DEVELOPMENT PROCESS
          </span>

          <h2 className="mt-6 text-4xl font-bold sm:text-5xl lg:text-6xl">
            Simple Workflow,
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
              {" "}
              Powerful Results
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-neutral-400">
            Streamline your development process with reusable components,
            optimized code, and a scalable architecture built for modern web
            applications.
          </p>
        </div>
        <div className="mt-20 grid items-center gap-14 lg:grid-cols-2">
          <div className="group">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl transition duration-500 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-500/10">
              <img
                src={codeImg}
                alt="Workflow"
                className="w-full rounded-2xl transition duration-500 group-hover:scale-105"
              />
            </div>
          </div>
          <div className="space-y-8">
            {checklistItems.map((item, index) => (
              <div
                key={index}
                className="group flex gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-violet-500/40"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-pink-600 text-white transition duration-300 group-hover:rotate-6">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold transition duration-300 group-hover:text-violet-400">
                    {item.text}
                  </h3>

                  <p className="mt-3 leading-7 text-neutral-400">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}

            <div className="pt-6">
              <a
                href="#pricing"
                className="inline-flex items-center rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-8 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-600/30"
              >
                View Pricing →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workflow;