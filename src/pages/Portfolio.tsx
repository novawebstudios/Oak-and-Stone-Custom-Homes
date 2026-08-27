import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HoverTicker from '@/components/HoverTicker';
import VelocityGallery from '@/components/VelocityGallery';
import { Calendar, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Portfolio() {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // Initial check
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const welcomeHomeItems = [
    {
      id: 2,
      image: '/assets/welcome_home/welcome_home_2.jpg',
      title: 'Custom Oak Estate',
      subtitle: 'WELCOME HOME • ARCHITECTURAL DETAILS',
      location: 'Wake Forest, NC',
    },
    {
      id: 3,
      image: '/assets/welcome_home/welcome_home_3.jpg',
      title: 'Chef Kitchen & Dining Hall',
      subtitle: 'WELCOME HOME • LUXURY INTERIORS',
      location: 'Raleigh, NC',
    },
    {
      id: 5,
      image: '/assets/welcome_home/welcome_home_5.jpg',
      title: 'Executive Master Wing',
      subtitle: 'WELCOME HOME • BESPOKE CRAFTSMANSHIP',
      location: 'Franklinton, NC',
    },
    {
      id: 6,
      image: '/assets/welcome_home/welcome_home_6.jpg',
      title: 'Outdoor Loggia & Fireplace',
      subtitle: 'WELCOME HOME • OUTDOOR LIVING',
      location: 'Wake Forest, NC',
    },
    {
      id: 7,
      image: '/assets/welcome_home/welcome_home_7.jpg',
      title: 'Hand-Crafted Oak Cabinetry',
      subtitle: 'WELCOME HOME • FINE MILLWORK',
      location: 'Youngsville, NC',
    },
    {
      id: 8,
      image: '/assets/welcome_home/welcome_home_8.jpg',
      title: 'Modern Limestone Facade',
      subtitle: 'WELCOME HOME • EXTERIOR ARCHITECTURE',
      location: 'Raleigh, NC',
    },
    {
      id: 9,
      image: '/assets/welcome_home/welcome_home_9.jpg',
      title: 'Grand Entry Foyer & Staircase',
      subtitle: 'WELCOME HOME • FOYER & ELEVATION',
      location: 'Youngsville, NC',
    },
    {
      id: 10,
      image: '/assets/welcome_home/welcome_home_10.jpg',
      title: 'Custom Vaulted Great Room',
      subtitle: 'WELCOME HOME • LIVING SPACE',
      location: 'Wake Forest, NC',
    },
    {
      id: 11,
      image: '/assets/welcome_home/welcome_home_11.jpg',
      title: 'Northbrook Luxury Residence',
      subtitle: 'WELCOME HOME • CUSTOM ESTATE',
      location: 'Youngsville, NC',
    },
    {
      id: 12,
      image: '/assets/welcome_home/welcome_home_12.jpg',
      title: 'Butler Pantry & Wine Bar',
      subtitle: 'WELCOME HOME • LUXURY AMENITIES',
      location: 'Raleigh, NC',
    },
    {
      id: 13,
      image: '/assets/welcome_home/welcome_home_13.jpg',
      title: 'Master Spa Bath & Wet Room',
      subtitle: 'WELCOME HOME • SPA RETREAT',
      location: 'Wake Forest, NC',
    },
    {
      id: 14,
      image: '/assets/welcome_home/welcome_home_14.jpg',
      title: 'Sunlit Family Room',
      subtitle: 'WELCOME HOME • COZY INTERIORS',
      location: 'Youngsville, NC',
    },
    {
      id: 15,
      image: '/assets/welcome_home/welcome_home_15.jpg',
      title: 'Covered Summer Kitchen',
      subtitle: 'WELCOME HOME • PATIO & ENTERTAINING',
      location: 'Franklinton, NC',
    },
    {
      id: 16,
      image: '/assets/welcome_home/welcome_home_16.jpg',
      title: 'Custom Stone Fireplace Lounge',
      subtitle: 'WELCOME HOME • ARCHITECTURAL STONE',
      location: 'Wake Forest, NC',
    },
    {
      id: 17,
      image: '/assets/welcome_home/welcome_home_17.jpg',
      title: 'Modern Farmhouse Elevation',
      subtitle: 'WELCOME HOME • EXTERIOR ESTATE',
      location: 'Youngsville, NC',
    },
    {
      id: 18,
      image: '/assets/welcome_home/welcome_home_18.jpg',
      title: 'Gourmet Kitchen Island',
      subtitle: 'WELCOME HOME • CHEF KITCHEN',
      location: 'Raleigh, NC',
    },
    {
      id: 19,
      image: '/assets/welcome_home/welcome_home_19.jpg',
      title: 'Executive Study & Office',
      subtitle: 'WELCOME HOME • HOME OFFICE',
      location: 'Youngsville, NC',
    },
    {
      id: 20,
      image: '/assets/welcome_home/welcome_home_20.jpg',
      title: 'Custom Millwork Built-ins',
      subtitle: 'WELCOME HOME • CRAFTSMANSHIP',
      location: 'Wake Forest, NC',
    },
    {
      id: 21,
      image: '/assets/welcome_home/welcome_home_21.jpg',
      title: 'Lakeside Patio & Fire Pit',
      subtitle: 'WELCOME HOME • OUTDOOR RETREAT',
      location: 'Raleigh, NC',
    },
    {
      id: 22,
      image: '/assets/welcome_home/welcome_home_22.jpg',
      title: 'Luxury Guest Suite',
      subtitle: 'WELCOME HOME • GUEST RETREAT',
      location: 'Youngsville, NC',
    },
    {
      id: 23,
      image: '/assets/welcome_home/welcome_home_23.jpg',
      title: 'Custom Walk-In Closet Wardrobe',
      subtitle: 'WELCOME HOME • MASTER DRESSING ROOM',
      location: 'Wake Forest, NC',
    },
    {
      id: 24,
      image: '/assets/welcome_home/welcome_home_24.jpg',
      title: 'Architectural Timber Framing',
      subtitle: 'WELCOME HOME • TIMBER & STONE',
      location: 'Franklinton, NC',
    },
    {
      id: 25,
      image: '/assets/welcome_home/welcome_home_25.jpg',
      title: 'Designer Lighting & Fixtures',
      subtitle: 'WELCOME HOME • LIGHTING DETAILS',
      location: 'Youngsville, NC',
    },
    {
      id: 26,
      image: '/assets/welcome_home/welcome_home_26.jpg',
      title: 'Custom Built Home Facade',
      subtitle: 'WELCOME HOME • CURB APPEAL',
      location: 'Wake Forest, NC',
    },
    {
      id: 27,
      image: '/assets/welcome_home/welcome_home_27.jpg',
      title: 'Hardwood Floors & Beam Ceiling',
      subtitle: 'WELCOME HOME • CEILING DETAILS',
      location: 'Raleigh, NC',
    },
    {
      id: 28,
      image: '/assets/welcome_home/welcome_home_28.jpg',
      title: 'The Reserve Custom Residence',
      subtitle: 'WELCOME HOME • COMPLETED ESTATE',
      location: 'Youngsville, NC',
    },
  ];

  // Top Row (Gather - Kitchens & Gathering Spaces, starting from gather_2.jpg)
  const gatherRowImages = Array.from({ length: 26 }, (_, i) => ({
    id: `gather-${i + 2}`,
    src: `/assets/gather/gather_${i + 2}.jpg`,
    title: `Gourmet Kitchen & Dining Space ${i + 2}`,
    category: 'GATHER',
  }));

  // Bottom Row (Unwind - Master Suites, Spa Baths & Outdoor Living, starting from unwind_2.jpg)
  const unwindRowImages = Array.from({ length: 25 }, (_, i) => ({
    id: `unwind-${i + 2}`,
    src: `/assets/unwind/unwind_${i + 2}.jpg`,
    title: `Master Suite & Spa Bath ${i + 2}`,
    category: 'UNWIND',
  }));

  return (
    <div className="min-h-screen bg-white text-neutral-950 flex flex-col justify-between selection:bg-[#c59b27] selection:text-black">
      <Navbar />

      {/* SECTION 1: WELCOME HOME GALLERY SECTION */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full">
        {/* Header Stack */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-neutral-950 mb-6 leading-tight">
            Welcome <span className="text-[#c59b27] italic font-normal">Home</span>
          </h1>
          <div className="w-20 h-1 bg-[#c59b27] rounded-full mx-auto mb-6" />
          <p className="text-neutral-600 text-base sm:text-lg leading-relaxed">
            Welcome home. Gather, unwind, refresh, and explore the architectural details of completed custom luxury estates built by Oak &amp; Stone Custom Homes across North Carolina.
          </p>
        </div>

        {/* HOVER TICKER DISPLAY */}
        <div className="w-full">
          <HoverTicker
            items={welcomeHomeItems}
            speed={80}
            cardWidth={isMobile ? 220 : 330}
            cardHeight={isMobile ? 306 : 460}
            gap={isMobile ? 12 : 24}
          />
        </div>
      </section>

      {/* SECTION 2: GATHER & UNWIND VELOCITY GALLERY SECTION */}
      <section className="py-24 px-6 bg-white text-neutral-950 relative overflow-hidden">
        {/* Header Stack */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-neutral-950 mb-6 leading-tight">
            Gather <span className="text-[#c59b27] italic font-normal">&amp;</span> Unwind
          </h2>
          <div className="w-20 h-1 bg-[#c59b27] rounded-full mx-auto mb-6" />
          <p className="text-neutral-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Explore chef kitchens, dining spaces, master suites, spa baths, and outdoor loggias built by Oak &amp; Stone Custom Homes.
          </p>
        </div>

        {/* VELOCITY GALLERY DISPLAY */}
        <div className="w-full">
          <VelocityGallery
            rowAImages={gatherRowImages}
            rowBImages={unwindRowImages}
            rowAVelocity={0.5}
            rowBVelocity={0.5}
            scrollSensitivity={0.3}
            imageWidth={isMobile ? 220 : 330}
            imageHeight={isMobile ? 146 : 220}
            gap={isMobile ? 12 : 20}
            rowGap={isMobile ? 12 : 20}
          />
        </div>

        {/* Contact Call to Action */}
        <div className="max-w-7xl mx-auto mt-20 p-10 bg-[#5c534c] border border-black/20 border-l-4 border-l-[#c59b27] text-white text-center flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="text-left">
            <h3 className="text-2xl font-serif font-bold text-white mb-2">
              Ready to Design Your Custom Residence?
            </h3>
            <p className="text-sm text-neutral-100 font-medium">
              Speak directly with Oak &amp; Stone Custom Homes about custom floorplans, land selection, and luxury remodeling.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full sm:w-auto">
            <Link
              to="/contact"
              className="btn-gold px-7 py-3.5 bg-[#c59b27] hover:bg-[#e5b32e] text-black font-extrabold text-xs tracking-widest uppercase rounded-none shadow-lg flex items-center justify-center gap-2"
              style={{ backgroundColor: '#c59b27', color: '#000000' }}
            >
              <span>START YOUR BUILD</span>
              <Calendar className="w-4 h-4 text-black" />
            </Link>
            <a
              href="tel:9199956810"
              className="px-7 py-3.5 border border-white/30 text-[#c59b27] hover:bg-[#c59b27] hover:text-black font-bold text-xs tracking-widest uppercase rounded-none flex items-center justify-center gap-2 transition-all bg-black/30"
            >
              <Phone className="w-4 h-4 text-[#c59b27]" />
              <span>(919) 995-6810</span>
            </a>
          </div>
        </div>
      </section>

      {/* LIGHTBOX MODAL FOR FULLSCREEN IMAGE VIEW */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="relative max-w-5xl max-h-[90vh] overflow-hidden">
            <img
              src={selectedPhoto}
              alt="Full size view"
              className="w-full h-full object-contain rounded-none border border-[#c59b27]/40 shadow-2xl"
            />
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 text-white bg-black/70 hover:bg-[#c59b27] hover:text-black px-4 py-2 text-xs font-bold uppercase tracking-wider border border-[#c59b27] transition-all"
            >
              Close ✕
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
