import video1 from "../assets/images/video1.mp4";
import video2 from "../assets/images/video2.mp4";

const Banner = () => {
  return (
    <section
      id="banner"
      className="relative overflow-hidden border-b border-white/10"
    >
      <div className="absolute -top-32 -left-20 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl"></div>
      <div className="absolute top-40 right-0 h-80 w-80 rounded-full bg-pink-600/20 blur-3xl"></div>
      <div className="container relative mx-auto px-6 py-24">
        <div className="flex justify-center">
          <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-sm text-violet-300">
            🚀 Modern React Landing Page
          </span>
        </div>
        <div className="mx-auto mt-8 max-w-5xl text-center">
          <h1 className="text-5xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">
            Build Stunning
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
              {" "}
              React Websites
            </span>
            <br />
            Faster Than Ever
          </h1>
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-neutral-400">
            Build responsive websites with reusable components, modern UI,
            smooth user experience, and scalable code using React and Tailwind
            CSS.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-5 sm:flex-row">
            <a
              href="#pricing"
              className="rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-violet-500/40"
            >
              View Pricing
            </a>
            <a
              href="#workflow"
              className="rounded-full border border-white/10 px-8 py-4 font-semibold transition duration-300 hover:border-violet-500 hover:bg-white/5"
            >
              Explore Workflow
            </a>
          </div>
        </div>
        <div className="mt-20 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur">
            <h3 className="text-4xl font-bold text-violet-400">50+</h3>
            <p className="mt-2 text-neutral-400">Reusable Components</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur">
            <h3 className="text-4xl font-bold text-violet-400">100%</h3>
            <p className="mt-2 text-neutral-400">Responsive Layout</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur">
            <h3 className="text-4xl font-bold text-violet-400">24/7</h3>
            <p className="mt-2 text-neutral-400">Developer Support</p>
          </div>
        </div>
        <div className="mt-20 grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-violet-500/20 bg-neutral-900 shadow-xl transition duration-500 hover:-translate-y-2 hover:shadow-violet-500/20">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full rounded-3xl"
            >
              <source src={video1} type="video/mp4" />
            </video>
          </div>
          <div className="overflow-hidden rounded-3xl border border-violet-500/20 bg-neutral-900 shadow-xl transition duration-500 hover:-translate-y-2 hover:shadow-pink-500/20">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full rounded-3xl"
            >
              <source src={video2} type="video/mp4" />
            </video>
          </div>
        </div>
        <div className="mt-24 text-center">
          <a
            href="#features"
            className="inline-flex items-center gap-2 text-violet-400 transition hover:text-violet-300"
          >
            Discover Features
            <span className="text-3xl">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Banner;