import { ChevronDown, Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-8 py-4 text-sm text-gray-700 md:flex-row">
        {/* Left Side */}
      
<div className="flex flex-wrap items-center justify-center gap-2 font-[Circular,sans-serif] text-[14px] font-normal not-italic leading-[18px] tracking-[0%] align-middle md:justify-start">
  <span>© 2024 Airbnb, Inc.</span>
  <span aria-hidden="true">·</span>
  <a href="#" className="hover:underline">
    Privacy
  </a>
  <span aria-hidden="true">·</span>
  <a href="#" className="hover:underline">
    Terms
  </a>
  <span aria-hidden="true">·</span>
  <a href="#" className="hover:underline">
    Sitemap
  </a>
</div>


      
       {/* Right Side */}
<div className="flex flex-wrap items-center justify-center gap-5 text-center font-[Circular,sans-serif] text-[14px] font-medium not-italic leading-[18px] tracking-[0%] align-middle text-gray-900">
  <button className="flex items-center gap-2 hover:underline">
    <Globe size={16} strokeWidth={1.8} />
    <span>English (CA)</span>
  </button>

  <button className="hover:underline">
    <span>$ CAD</span>
  </button>

  <button className="flex items-center gap-1 hover:underline">
    <span>Support & resources</span>
    <ChevronDown size={16} strokeWidth={2} />
  </button>
</div>

      </div>
    </footer>
  );
};

export default Footer;
