import { testimonials } from "../constants";

const Testimonial = () => {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden border-b border-neutral-800 py-24"
    >
      <div className="absolute top-0 left-0 h-80 w-80 rounded-full bg-violet-600/20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-pink-600/20 blur-3xl"></div>
      <div className="container relative mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-sm font-medium text-violet-300">
            TESTIMONIALS
          </span>
          <h2 className="mt-6 text-4xl font-bold sm:text-5xl lg:text-6xl">
            Loved by
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
              {" "}
              Developers
            </span>
          </h2>
          <p className="mt-6 text-lg leading-8 text-neutral-400">
            Thousands of developers trust our platform to build fast,
            responsive, and beautiful web applications.
          </p>
        </div>
        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-3 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-500/10"
            >
              <div className="mb-6 text-5xl font-bold text-violet-500">
                “
              </div>
              <p className="leading-8 text-neutral-300">
                {testimonial.text}
              </p>
              <div className="mt-6 flex gap-1 text-yellow-400 text-xl">
                ★★★★★
              </div>
              <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.user}
                  className="h-14 w-14 rounded-full border-2 border-violet-500 object-cover"
                />
                <div>
                  <h4 className="font-semibold text-white">
                    {testimonial.user}
                  </h4>

                  <p className="text-sm text-neutral-400">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-20 rounded-3xl border border-violet-500/20 bg-gradient-to-r from-violet-500/10 to-pink-500/10 p-10 text-center backdrop-blur-xl">
          <h3 className="text-3xl font-bold">
            Ready to Build Something Amazing?
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-400">
            Join thousands of developers creating modern, responsive websites
            with React and Tailwind CSS.
          </p>
          <a
            href="#footer"
            className="mt-8 inline-flex rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-8 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-500/30"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;