import { useState } from "react";
import { communityLinks,  platformLinks, resourcesLinks, uiLinks } from "../constants";
import { Globe, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {

  const [email, setEmail] = useState("");
  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email");
      return;
    }

    console.log("Subscribed Email:", email);
    alert(`Thank you for subscribing: ${email}`);
    setEmail("");
  };

  return (
    <footer
      id="footer"
      className="relative overflow-hidden pt-24 border-t border-neutral-800"
    >
      <div className="absolute -top-10 left-0 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-pink-600/20 blur-3xl"></div>
      <div className="container relative mx-auto px-6">
        <div className="w-full rounded-3xl border border-violet-500/20 bg-gradient-to-r from-violet-500/10 to-pink-500/10 p-5 sm:p-8 lg:p-10 backdrop-blur-xl overflow-hidden">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
            <div className="min-w-0">
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
                Subscribe to our Newsletter
              </h2>
              <p className="mt-4 text-sm sm:text-base text-neutral-400">
                Get the latest UI components, React tips, Tailwind resources,
                and product updates delivered to your inbox.
              </p>
            </div>
            <form onSubmit={handleSubscribe}
              className="flex w-full flex-col gap-4 sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm sm:text-base outline-none focus:border-violet-500"/>
              <button type="submit"
                className="w-full sm:w-auto whitespace-nowrap rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-8 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/30">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <h2 className="text-4xl font-extrabold">
              <span className="text-white">Dev</span>
              <span className="bg-gradient-to-r from-violet-500 to-pink-500 bg-clip-text text-transparent">Flow</span>
            </h2>
            <p className="mt-5 leading-7 text-neutral-400">
            Build beautiful and responsive React applications with reusable
            components and modern UI design.
            </p>
            <div className="mt-8 flex gap-4">
              <a href="https://google.com" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-3 transition hover:border-violet-500 hover:bg-violet-500">
                <Globe size={18}/>
              </a>
              <a href="mailto:test@gmail.com" className="rounded-full border border-white/10 p-3 transition hover:border-violet-500 hover:bg-violet-500">
                <Mail size={18}/>
              </a>
              <a href="tel:123456789" className="rounded-full border border-white/10 p-3 transition hover:border-violet-500 hover:bg-violet-500">
                <Phone size={18}/>
              </a>
              <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-3 transition hover:border-violet-500 hover:bg-violet-500">
                <MapPin size={18}/>
              </a>
            </div>
          </div>
          <FooterLinks
            title="Resources"
            links={resourcesLinks}
          />
          <FooterLinks
            title="Platform"
            links={platformLinks}
          />
          <FooterLinks
            title="Community"
            links={communityLinks}
          />
          <FooterLinks
            title="Company"
            links={uiLinks}
          />
        </div>
        <div
          className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-sm text-neutral-500 md:flex-row">
          <p>
            © 2026 DevFlow. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#banner"
              className="hover:text-violet-400"
            >
              Back to Top
            </a>
            <a
              href="#features"
              className="hover:text-violet-400"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="hover:text-violet-400"
            >
              Pricing
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
const FooterLinks = ({title, links}) => {
  return (
    <div>
      <h3 className="mb-5 text-xl font-semibold">
        {title}
      </h3>
      <ul className="space-y-3">
        {
          links.map((link,index)=>(
            <li key={index}>
              <a
                href={link.href}
                className="text-neutral-400 transition hover:text-violet-400">
                {link.text}
              </a>
            </li>
          ))
        }
      </ul>
    </div>
  )
}
export default Footer;