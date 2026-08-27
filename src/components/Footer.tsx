import { Link } from 'react-router-dom';
import { Phone, MapPin, Calendar } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-16 px-6 bg-[#5c534c] text-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="mb-6">
            <Link to="/" className="inline-block group">
              <img
                src="/assets/oak_and_stone_logo_transparent.png"
                alt="Oak &amp; Stone Custom Homes Logo"
                className="h-16 sm:h-20 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </Link>
          </div>
          <p className="text-neutral-200 text-sm leading-relaxed max-w-md mb-6 font-normal">
            Premier luxury custom home builder and remodeling experts serving Youngsville, Wake Forest, Raleigh, and Franklin County, NC.
          </p>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <a
              href="tel:9199956810"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-none bg-black/40 border border-white/20 text-[#c59b27] hover:border-[#c59b27] hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#c59b27]" />
              <span>(919) 995-6810</span>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold text-[#c59b27] uppercase tracking-widest mb-4">Quick Links</h4>
          <ul className="flex flex-col gap-2.5 text-xs text-neutral-100 font-medium">
            <li><Link to="/about" className="hover:text-[#c59b27] transition-colors">About Us</Link></li>
            <li><Link to="/portfolio" className="hover:text-[#c59b27] transition-colors">Portfolio</Link></li>
            <li><Link to="/available-homes" className="hover:text-[#c59b27] transition-colors">Available Homes</Link></li>
            <li><Link to="/completed-homes" className="hover:text-[#c59b27] transition-colors">Completed Homes</Link></li>
            <li><Link to="/reviews" className="hover:text-[#c59b27] transition-colors">Client Reviews</Link></li>
            <li><Link to="/contact" className="hover:text-[#c59b27] transition-colors">Request a Quote</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold text-[#c59b27] uppercase tracking-widest mb-4">Office &amp; Location</h4>
          <p className="text-xs text-neutral-200 leading-relaxed mb-4 flex items-start gap-2">
            <MapPin className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
            <span>
              409 Northbrook Dr<br />
              Youngsville, NC 27596
            </span>
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-none bg-[#c59b27] text-black font-extrabold text-xs uppercase tracking-wider hover:bg-[#e5b32e] transition-all shadow-md shadow-gold/20"
          >
            <Calendar className="w-3.5 h-3.5 text-black" />
            <span>Book Consultation</span>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 mt-10 border-t border-white/20 flex flex-col md:flex-row items-center justify-between text-xs text-neutral-300 gap-4">
        <p>© {new Date().getFullYear()} Oak &amp; Stone Custom Homes. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="/robots.txt" className="hover:text-[#c59b27] transition-colors">robots.txt</a>
          <a href="/sitemap.md" className="hover:text-[#c59b27] transition-colors">sitemap.md</a>
          <a href="/llms.txt" className="hover:text-[#c59b27] transition-colors">llms.txt</a>
        </div>
      </div>
    </footer>
  );
}
