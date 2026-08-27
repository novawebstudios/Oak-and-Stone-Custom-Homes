import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Calendar, ArrowRight, MapPin, ChevronDown } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InfiniteCarousel from '@/components/InfiniteCarousel';

export default function Home() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);


  const gallerySlides = [
    {
      image: '/assets/gallery/gallery_1.jpg',
      alt: 'Oak & Stone Custom Home Estate 1',
    },
    {
      image: '/assets/gallery/gallery_2.jpg',
      alt: 'Oak & Stone Custom Home Estate 2',
    },
    {
      image: '/assets/gallery/gallery_3.jpg',
      alt: 'Oak & Stone Custom Home Estate 3',
    },
    {
      image: '/assets/gallery/gallery_4.jpg',
      alt: 'Oak & Stone Custom Home Estate 4',
    },
    {
      image: '/assets/gallery/gallery_5.jpg',
      alt: 'Oak & Stone Custom Home Estate 5',
    },
  ];

  const faqs = [
    {
      question: 'How long does it typically take to build a custom home in North Carolina?',
      answer: 'A ground-up custom luxury home typically takes between 8 to 14 months from site clearing through final inspection. Timeline varies based on architectural complexity, square footage, and weather conditions. We provide a detailed project schedule prior to breaking ground.',
    },
    {
      question: 'Do you build on my existing land, or do you help source building lots?',
      answer: 'Both! We build on client-owned land across Youngsville, Wake Forest, Raleigh, and Franklin County. If you haven’t acquired land yet, our team works closely with local real estate partners to help evaluate potential building sites for topography, utilities, and soil suitability.',
    },
    {
      question: 'How do you handle transparent pricing and budget management?',
      answer: 'We operate with complete financial transparency. You receive a detailed cost breakdown covering site work, materials, luxury finishes, and labor before construction begins. Any requested plan modifications during the build are documented upfront through clear change orders with zero hidden fees.',
    },
    {
      question: 'What structural warranties are included with an Oak & Stone custom home?',
      answer: 'Every Oak & Stone custom estate includes a comprehensive 10-year structural guarantee, a 2-year mechanical systems warranty (HVAC, plumbing, electrical), and a 1-year full builder warranty for total peace of mind.',
    },
    {
      question: 'Can I customize floor plans and select my own interior finishes?',
      answer: 'kernel-level customization is standard. Every home we build is 100% bespoke. Our certified architectural design team collaborates with you on custom cabinetry, marble waterfall islands, oak trim, flooring, and lighting fixtures to reflect your exact vision.',
    },
    {
      question: 'What is the first step to get started with Oak & Stone Custom Homes?',
      answer: 'The first step is a private consultation with our executive building team. We discuss your vision, budget, land status, and desired timeframe. Call us directly at (919) 995-6810 or click "Request a Quote" to schedule your consultation.',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-gold selection:text-black flex flex-col justify-between">
      {/* Shared Navigation Bar */}
      <Navbar />

      {/* HERO SECTION - FULL PAGE SCREEN COVERAGE */}
      <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black py-20">
        {/* Background Image with Lighter Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/hero_luxury_kitchen.png"
            alt="Luxury Custom Home Kitchen"
            width={1920}
            height={1080}
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover object-center transform scale-105 filter brightness-95"
          />
          {/* Lighter, subtle dark overlay to reveal background details */}
          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />
        </div>

        {/* Hero Stack Content - Centered Text & Elements */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center flex flex-col items-center justify-center my-auto py-12">
          {/* Main Typography Header */}
          <h1 className="flex flex-col items-center justify-center text-center gap-1 sm:gap-2 mb-10">
            <span className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-wider text-white text-center drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
              YOUR LOCAL NORTH CAROLINA
            </span>
            <span className="font-serif italic text-[#c59b27] text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-wide text-center drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
              CUSTOM HOME BUILDERS &amp; REMODELING
            </span>
            <span className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-wider text-white text-center drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
              EXPERTS
            </span>
          </h1>

          {/* Dual Action Buttons (Call Button & Solid Gold Request a Quote Button) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-2xl mt-2">
            {/* Left Button: Call Us Today (White Background) */}
            <a
              href="tel:9199956810"
              className="w-full sm:w-auto px-8 py-4 rounded-md bg-white hover:bg-neutral-100 text-black font-extrabold text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center gap-2.5 transition-all duration-300 shadow-2xl group border-2 border-white"
            >
              <Phone className="w-4 h-4 text-[#c59b27]" />
              <span>CALL US TODAY (919) 995-6810</span>
            </a>

            {/* Right Button: Solid Gold Request a Quote Button */}
            <Link
              to="/contact"
              className="btn-gold w-full sm:w-auto px-8 py-4 rounded-md text-black font-extrabold text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center gap-2.5 transition-all duration-300 shadow-2xl shadow-gold/40 transform hover:-translate-y-0.5"
              style={{ backgroundColor: '#c59b27', color: '#000000' }}
            >
              <span>REQUEST A QUOTE</span>
              <Calendar className="w-4 h-4 text-black" />
            </Link>
          </div>
        </div>
      </main>

      {/* SECOND SECTION: WHAT WE DO + WHY CHOOSE US */}
      <section className="py-24 px-6 bg-white text-neutral-900 border-t-4 border-gold relative">
        {/* Subtle Background Gold Ambient Radial Glow */}
        <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-24 relative z-10">
          
          {/* TOP HALF: WHAT WE DO GRID */}
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* LEFT SIDE: Taller Vertical Image Container matching exact corners & gold outline */}
            <div className="lg:col-span-6 relative pl-3.5 pb-3.5">
              {/* Gold Line Outline (Vertical Left Line & Horizontal Bottom Line) */}
              <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#c59b27] z-0" />
              <div className="absolute left-0 bottom-0 right-0 h-[4px] bg-[#c59b27] z-0" />

              {/* Two Side-by-Side Vertical Photos (Taller Vertical Proportions) */}
              <div className="relative z-10 grid grid-cols-2 gap-4 sm:gap-6 bg-white">
                {/* Photo 1 (Left) */}
                <div className="relative h-[460px] sm:h-[560px] lg:h-[620px] overflow-hidden rounded-tl-[60px] rounded-tr-none rounded-bl-none rounded-br-[60px] shadow-xl bg-neutral-100 group">
                  <img
                    src="/assets/bespoke_kitchen.jpg"
                    alt="Custom Quartz Kitchen Island & Farmhouse Sink"
                    width={600}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Photo 2 (Right) */}
                <div className="relative h-[460px] sm:h-[560px] lg:h-[620px] overflow-hidden rounded-tl-[60px] rounded-tr-none rounded-bl-none rounded-br-[60px] shadow-xl bg-neutral-100 group">
                  <img
                    src="/assets/bespoke_bath.png"
                    alt="Luxury Primary Bath Suite & Glass Shower"
                    width={600}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Information Summary */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-neutral-950 mb-4 leading-tight">
                Bespoke <span className="text-[#c59b27] italic">Oak &amp; Stone</span> Custom Homes &amp; Remodeling
              </h2>

              {/* Gold Underline Bar Accent */}
              <div className="w-20 h-1 bg-[#c59b27] rounded-full mb-6" />

              <p className="text-neutral-600 text-base leading-relaxed mb-6">
                At Oak &amp; Stone Custom Homes, based in Youngsville, NC, we specialize in turn-key luxury residential construction. From concept floorplans to final key delivery, our team crafts extraordinary custom estates and high-end remodels designed around your lifestyle.
              </p>

              {/* Core Service Highlights Grid */}
              <div className="grid sm:grid-cols-2 gap-8 my-8 pt-6 border-t border-neutral-200">
                {/* Service 1 */}
                <div className="border-l-2 border-[#c59b27] pl-5 space-y-1">
                  <span className="text-[#c59b27] font-serif italic text-xs font-bold block uppercase tracking-widest">
                    01 • BUILD
                  </span>
                  <h3 className="font-extrabold text-neutral-950 text-base uppercase tracking-wider font-sans">
                    Custom Home Builds
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal">
                    Ground-up estate construction with bespoke architecture and master craftsmanship.
                  </p>
                </div>

                {/* Service 2 */}
                <div className="border-l-2 border-[#c59b27] pl-5 space-y-1">
                  <span className="text-[#c59b27] font-serif italic text-xs font-bold block uppercase tracking-widest">
                    02 • TRANSFORM
                  </span>
                  <h3 className="font-extrabold text-neutral-950 text-base uppercase tracking-wider font-sans">
                    Luxury Remodeling
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal">
                    Chef kitchens, primary luxury suites, structural expansions &amp; full estate overhauls.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link
                  to="/portfolio"
                  className="w-full sm:w-auto px-7 py-3.5 bg-[#c59b27] hover:bg-[#e5b32e] text-black font-bold text-xs tracking-wider uppercase rounded-none shadow-xl shadow-gold/25 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
                >
                  <span>VIEW OUR PORTFOLIO</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="w-full sm:w-auto px-7 py-3.5 border-2 border-[#c59b27] text-[#9e7b1c] hover:bg-[#c59b27] hover:text-black font-bold text-xs tracking-wider uppercase rounded-none flex items-center justify-center transition-all shadow-sm"
                >
                  REQUEST CONSULTATION
                </Link>
              </div>
            </div>
          </div>

          {/* BOTTOM HALF: WHY CHOOSE US / THE OAK & STONE DIFFERENCE (STICKY TEXT LEFT + SCROLLABLE CARDS RIGHT) */}
          <div className="pt-16">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              {/* LEFT SIDE: TEXT COLUMN (STICKY ON DESKTOP ONLY, SCROLLS OFFSCREEN ON MOBILE) */}
              <div className="lg:col-span-5 relative lg:sticky lg:top-36 space-y-4 self-start pr-0 lg:pr-4 h-fit mb-8 lg:mb-0">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-950 leading-tight">
                  The <span className="font-serif italic text-[#c59b27] font-bold">Oak &amp; Stone</span> Difference
                </h2>
                <div className="w-20 h-1 bg-[#c59b27] rounded-full my-4" />
                <p className="text-neutral-600 text-base sm:text-lg leading-relaxed font-normal">
                  From ground-up construction to custom indoor and outdoor transformations, we build every project with precision, transparency, and veteran integrity across North Carolina.
                </p>
              </div>

              {/* RIGHT SIDE: SCROLLABLE FEATURE CARDS (MATCHING REFERENCE IMAGE FRAME DESIGN) */}
              <div className="lg:col-span-7 flex flex-col gap-12">
                {[
                  {
                    title: 'NEW HOME CONSTRUCTION',
                    description: 'Bring your dream home to life with complete structural integrity and custom design. From site preparation and foundation to the final interior finishes, we build tailored residential homes designed to fit your family\'s exact lifestyle, preferences, and long-term needs.',
                    image: '/assets/welcome_home/welcome_home_17.jpg',
                  },
                  {
                    title: 'IN-HOUSE MASTER CRAFTSMEN',
                    description: 'No subcontractors — our skilled master craftsmen handle every detail of your project from foundation framing to custom oak millwork and waterfall marble islands with unyielding precision.',
                    image: '/assets/master_craftsmen_kitchen.jpg',
                  },
                  {
                    title: 'TRANSPARENT PRICING & COST',
                    description: 'We provide full transparent itemized pricing upfront before breaking ground, so you know exactly what you pay for with complete financial peace of mind and zero hidden surprises.',
                    image: '/assets/welcome_home/welcome_home_26.jpg',
                  },
                  {
                    title: 'CERTIFIED STATE DESIGNERS',
                    description: 'Top-tier architectural designers and structural engineers collaborate closely with you to transform your floorplan vision into a timeless luxury estate in Youngsville and Raleigh.',
                    image: '/assets/welcome_home/welcome_home_9.jpg',
                  },
                ].map((card, idx) => (
                  <div
                    key={idx}
                    className="bg-[#c59b27] p-5 sm:p-7 rounded-none shadow-2xl transition-transform duration-300 hover:-translate-y-1"
                  >
                    {/* Inner Photo Frame */}
                    <div className="aspect-[16/10] overflow-hidden bg-neutral-900 mb-6 border border-black/20">
                      <img
                        src={card.image}
                        alt={card.title}
                        width={800}
                        height={500}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Card Content Below Photo */}
                    <h3 className="text-xl sm:text-2xl font-black text-black uppercase tracking-wide mb-3 font-sans">
                      {card.title}
                    </h3>
                    <p className="text-black/90 text-sm sm:text-base leading-relaxed font-semibold">
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* THIRD SECTION: GALLERY SECTION (WHITE BACKGROUND) */}
      <section className="py-20 px-6 bg-white text-neutral-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-neutral-950 mb-4">
            View Gallery
          </h2>
          <div className="w-20 h-1 bg-[#c59b27] rounded-full mx-auto mb-6" />
          <p className="text-neutral-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Click the arrow buttons to browse through our gallery of custom estates, chef kitchens, and architectural woodwork across North Carolina.
          </p>
        </div>

        {/* 3D Carousel Component with Autoplay Disabled */}
        <div className="max-w-7xl mx-auto">
          <InfiniteCarousel
            slides={gallerySlides}
            autoplay={false}
            cardWidth={380}
            cardHeight={480}
            cardMargin={28}
            cardRadius={0}
            borderColor="rgba(197, 155, 39, 0.4)"
            showBar={false}
          />
        </div>

        {/* VIEW FULL PORTFOLIO BUTTON */}
        <div className="mt-12 text-center">
          <Link
            to="/portfolio"
            className="btn-gold inline-flex items-center justify-center gap-3 px-8 py-4 rounded-none text-black font-extrabold text-xs sm:text-sm tracking-widest uppercase shadow-2xl shadow-gold/30 hover:bg-[#e5b32e] transition-all transform hover:-translate-y-0.5"
            style={{ backgroundColor: '#c59b27', color: '#000000' }}
          >
            <span>VIEW FULL PORTFOLIO</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </Link>
        </div>
      </section>

      {/* FOURTH SECTION: LUXURY CALL TO ACTION (CTA) PARALLAX SECTION */}
      <section
        className="relative py-36 px-6 bg-scroll md:bg-fixed bg-cover bg-center bg-no-repeat text-white overflow-hidden shadow-2xl"
        style={{ backgroundImage: "url('/assets/cta_luxury_home.jpg')" }}
      >
        {/* Subtle, translucent dark overlays so the house photo is 100% visible with crisp text readability */}
        <div className="absolute inset-0 bg-black/30 z-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/50 z-0" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          {/* Main Headline */}
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
            Ready to Build Your Dream Home in <span className="text-[#c59b27] italic font-normal">North Carolina?</span>
          </h2>

          <div className="w-24 h-1 bg-[#c59b27] rounded-full mx-auto mb-8 shadow-lg shadow-gold/50" />

          {/* Subtitle */}
          <p className="text-neutral-100 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed mb-12 font-semibold drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
            From initial architectural floorplans to custom key delivery in Youngsville, Wake Forest, and Greater Raleigh. Contact our executive building team today for a private consultation and comprehensive quote.
          </p>

          {/* Dual Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 max-w-2xl mx-auto">
            {/* Request a Quote CTA Button (Link to /contact) */}
            <Link
              to="/contact"
              className="btn-gold w-full sm:w-auto px-9 py-4 rounded-none text-black font-extrabold text-xs sm:text-sm tracking-widest uppercase flex items-center justify-center gap-3 transition-all duration-300 shadow-2xl shadow-gold/40 transform hover:-translate-y-1"
              style={{ backgroundColor: '#c59b27', color: '#000000' }}
            >
              <span>REQUEST A CUSTOM QUOTE</span>
              <Calendar className="w-4 h-4 text-black" />
            </Link>

            {/* Direct Phone Call Button */}
            <a
              href="tel:9199956810"
              className="w-full sm:w-auto px-9 py-4 rounded-none border-2 border-white bg-white hover:bg-[#c59b27] hover:border-[#c59b27] text-black font-bold text-xs sm:text-sm tracking-widest uppercase flex items-center justify-center gap-3 transition-all duration-300 shadow-2xl group whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-black group-hover:text-black transition-colors shrink-0" />
              <span className="whitespace-nowrap">CALL (919) 995-6810</span>
            </a>
          </div>

          {/* Location & Office Quick Reference */}
          <div className="mt-14 pt-10 border-t border-white/20 flex flex-col sm:flex-row items-center justify-center gap-8 text-xs text-neutral-200 font-medium">
            <span className="flex items-center gap-2 drop-shadow">
              <MapPin className="w-4 h-4 text-[#c59b27]" />
              409 Northbrook Dr, Youngsville, NC 27596
            </span>
            <span className="hidden sm:inline text-neutral-400">•</span>
            <span className="flex items-center gap-2 drop-shadow">
              <Phone className="w-4 h-4 text-[#c59b27]" />
              Direct Builder Line: (919) 995-6810
            </span>
          </div>
        </div>
      </section>

      {/* FIFTH SECTION: FREQUENTLY ASKED QUESTIONS (FAQ SECTION - WHITE BACKGROUND) */}
      <section className="py-24 px-6 bg-white text-neutral-900 border-t-4 border-[#c59b27] relative overflow-hidden">
        {/* Ambient Gold Radial Glow */}
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-neutral-950 mb-4 leading-tight">
              Home Building &amp; Remodeling <span className="text-[#c59b27] italic font-normal">FAQ</span>
            </h2>
            <div className="w-20 h-1 bg-[#c59b27] rounded-full mx-auto mb-6" />
            <p className="text-neutral-600 text-base max-w-2xl mx-auto leading-relaxed">
              Find answers to the most common questions regarding custom home construction, land evaluation, budgets, and warranties.
            </p>
          </div>

          {/* Interactive Accordion List */}
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className={`border transition-all duration-300 rounded-none bg-neutral-50 shadow-sm ${
                    isOpen
                      ? 'border-l-4 border-l-[#c59b27] border-neutral-300 bg-white shadow-md'
                      : 'border-neutral-200 hover:border-[#c59b27]/60'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full py-5 px-6 flex justify-between items-center text-left focus:outline-none group"
                  >
                    <span className="font-serif text-base sm:text-lg font-bold text-neutral-950 group-hover:text-[#c59b27] transition-colors pr-4">
                      {faq.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen ? 'bg-[#c59b27] text-black rotate-180' : 'bg-neutral-200 text-neutral-700 group-hover:bg-[#c59b27] group-hover:text-black'
                      }`}
                    >
                      <ChevronDown className="w-5 h-5 stroke-[2.5]" />
                    </div>
                  </button>

                  {/* Dropdown Answer Content */}
                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 text-neutral-600 text-sm sm:text-base leading-relaxed border-t border-neutral-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Shared Footer */}
      <Footer />
    </div>
  );
}
