import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { MapPin, Phone, Calendar, BedDouble, Bath, Maximize2, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AvailableHomes() {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  const availableHomes = [
    {
      id: 1,
      community: 'The Reserve at Windsor',
      lot: 'LOT 44',
      address: '85 Ashbrooke Falls Drive, Franklinton, NC 27525',
      price: '$1,250,000',
      beds: '4 Bedrooms',
      baths: '4 1/2 Baths',
      sqft: '3,476 Sq. Ft.',
      status: 'Under Contract',
      isUnderContract: true,
      image: '/assets/available_homes/reserve_windsor_official.jpg',
      category: 'WINDSOR',
    },
    {
      id: 2,
      community: 'Hidden Lake',
      lot: 'LOT 42',
      address: 'Youngsville / Wake Forest Area, NC',
      price: '$2,700,000',
      beds: '4 Bedrooms',
      baths: '4 1/2 Baths',
      sqft: '4,900 Sq. Ft.',
      status: 'Available',
      isUnderContract: false,
      image: '/assets/available_homes/hidden_lake_lot42.jpg',
      category: 'HIDDEN LAKE',
    },
    {
      id: 3,
      community: 'The Reserve at Windsor',
      lot: 'LOT 15',
      address: 'Franklinton / Youngsville Area, NC',
      price: '$1,490,000',
      beds: '4 Bedrooms',
      baths: '3 1/2 Baths',
      sqft: '4,258 Sq. Ft.',
      status: 'Available',
      isUnderContract: false,
      image: '/assets/available_homes/white_brick_clean.jpg',
      category: 'WINDSOR',
    },
    {
      id: 4,
      community: 'The Reserve at Windsor',
      lot: 'LOT 10',
      address: 'Franklinton / Youngsville Area, NC',
      price: '$1,475,000',
      beds: '4 Bedrooms',
      baths: '4 Baths',
      sqft: '4,286 Sq. Ft.',
      status: 'Available',
      isUnderContract: false,
      image: '/assets/available_homes/charcoal_stone_clean.jpg',
      category: 'WINDSOR',
    },
    {
      id: 5,
      community: 'The Reserve at Windsor',
      lot: 'LOT 45',
      address: 'Franklinton / Youngsville Area, NC',
      price: '$1,275,000',
      beds: '3 Bedrooms',
      baths: '4 1/2 Baths',
      sqft: '3,444 Sq. Ft.',
      status: 'Available',
      isUnderContract: false,
      image: '/assets/available_homes/reserve_windsor_lot45.jpg',
      category: 'WINDSOR',
    },
    {
      id: 6,
      community: 'The Reserve at Windsor',
      lot: 'LOT 13',
      address: 'Franklinton / Youngsville Area, NC',
      price: '$1,325,000',
      beds: '4 Bedrooms',
      baths: '5 1/2 Baths',
      sqft: '3,775 Sq. Ft.',
      status: 'Available',
      isUnderContract: false,
      image: '/assets/available_homes/reserve_windsor_lot13.jpg',
      category: 'WINDSOR',
    },
    {
      id: 7,
      community: 'Cedar Knolls',
      lot: 'LOT 27',
      address: '1219 Red Cedar Court, Youngsville, NC',
      price: '$1,250,000',
      beds: '4 Bedrooms',
      baths: '4 1/2 Baths',
      sqft: '3,392 Sq. Ft.',
      status: 'Available',
      isUnderContract: false,
      image: '/assets/available_homes/golden_hour_clean.jpg',
      category: 'CEDAR KNOLLS',
    },
    {
      id: 8,
      community: 'The Reserve at Windsor',
      lot: 'LOT 12',
      address: 'Franklinton / Youngsville Area, NC',
      price: '$1,150,000',
      beds: '3 Bedrooms',
      baths: '3 Baths',
      sqft: '3,219 Sq. Ft.',
      status: 'Available',
      isUnderContract: false,
      image: '/assets/available_homes/stucco_stone_clean.jpg',
      category: 'WINDSOR',
    },
    {
      id: 9,
      community: 'The Reserve at Windsor',
      lot: 'LOT 47',
      address: 'Franklinton / Youngsville Area, NC',
      price: '$1,450,000',
      beds: '4 Bedrooms',
      baths: '4 1/2 Baths',
      sqft: '3,800 Sq. Ft.',
      status: 'Available',
      isUnderContract: false,
      image: '/assets/available_homes/reserve_windsor_lot47.jpg',
      category: 'WINDSOR',
    },
    {
      id: 10,
      community: 'The Reserve at Windsor',
      lot: 'MULTIPLE LOTS AVAILABLE',
      address: 'Franklinton / Youngsville Area, NC',
      price: '$1,000,000+',
      beds: 'Custom Options',
      baths: 'Custom Baths',
      sqft: '3,200 - 4,500+ Sq. Ft.',
      status: 'Multiple Lots Available',
      isUnderContract: false,
      image: '/assets/available_homes/reserve_windsor_multiple.jpg',
      category: 'WINDSOR',
    },
  ];

  const subdivisions = [
    {
      name: 'Sorrell Oaks Phase 2',
      location: 'Youngsville, NC 27596',
      details: 'Multiple premier building lots available for custom home packages.',
      image: '/assets/available_homes/sorrell_oaks_phase2.jpg',
    },
    {
      name: 'Hidden Lake Subdivision',
      location: 'Youngsville / Wake Forest, NC',
      details: 'Lot 16, Lot 42, Lot 51, Lot 58 currently available.',
      image: '/assets/available_homes/hidden_lake_lots.jpg',
    },
    {
      name: 'Greenbrooke Subdivision',
      location: 'Youngsville Area, NC',
      details: 'Lot 18, Lot 62, Lot 71, Lot 72, Lot 73 currently available.',
      image: '/assets/available_homes/greenbrooke_subdivision.jpg',
    },
  ];

  const filteredHomes = activeFilter === 'ALL'
    ? availableHomes
    : availableHomes.filter(h => h.category === activeFilter);

  return (
    <div className="min-h-screen bg-white text-neutral-950 flex flex-col justify-between selection:bg-[#c59b27] selection:text-black">
      <Navbar />

      <main className="flex-1 py-16 px-6 max-w-7xl mx-auto w-full">
        {/* Header Stack */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-neutral-950 mb-6 leading-tight">
            Available Custom Homes &amp; Lots
          </h1>
          <div className="w-20 h-1 bg-[#c59b27] rounded-full mx-auto mb-6" />
          <p className="text-neutral-600 text-base sm:text-lg leading-relaxed">
            Explore our available luxury homes, under-construction estates, and premier custom building lots across Youngsville, Franklinton, and Wake Forest, NC.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {['ALL', 'WINDSOR', 'HIDDEN LAKE', 'CEDAR KNOLLS'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2.5 rounded-none text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-[#c59b27] text-black shadow-lg shadow-gold/30'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 hover:text-neutral-950 border border-neutral-200'
              }`}
            >
              {cat === 'ALL' ? 'All Properties (10)' : cat}
            </button>
          ))}
        </div>

        {/* 10 Available Homes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {filteredHomes.map((home) => (
            <div
              key={home.id}
              className="bg-white border border-neutral-200 rounded-none overflow-hidden flex flex-col justify-between shadow-lg hover:border-neutral-300 transition-all duration-300 group hover:-translate-y-1"
            >
              <div>
                {/* Clickable House Photo (Opens Lightbox Modal) */}
                <div
                  onClick={() => setSelectedPhoto(home.image)}
                  className="relative aspect-[4/3] overflow-hidden bg-neutral-100 cursor-pointer group/img"
                >
                  <img
                    src={home.image}
                    alt={`${home.community} ${home.lot}`}
                    width={600}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-700"
                  />
                  {/* Subtle Bottom Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                  {/* Hover Eye Badge Indicator */}
                  <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 text-[#c59b27] flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity border border-[#c59b27]/40 shadow-lg">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>

                {/* Listing Details */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3 gap-2">
                    <div>
                      <h2 className="text-xl font-serif font-bold text-neutral-950 leading-snug group-hover:text-[#c59b27] transition-colors">
                        {home.community}
                      </h2>
                      <div className="flex items-center gap-2 mt-1">
                        <span
                          className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-none ${
                            home.isUnderContract
                              ? 'bg-rose-100 text-rose-800 border border-rose-300'
                              : 'bg-[#c59b27]/20 text-[#8c6b12] border border-[#c59b27]/40'
                          }`}
                        >
                          {home.status}
                        </span>
                        <span className="text-[11px] font-bold tracking-wider text-neutral-600">
                          {home.lot}
                        </span>
                      </div>
                    </div>
                    <span className="text-lg font-extrabold text-[#c59b27] shrink-0 font-sans">
                      {home.price}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-600 mb-6 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#c59b27] shrink-0" />
                    <span>{home.address}</span>
                  </p>

                  {/* Home Specs Badges */}
                  <div className="grid grid-cols-3 gap-2 py-4 border-y border-neutral-200 mb-4 text-center">
                    <div className="flex flex-col items-center">
                      <BedDouble className="w-4 h-4 text-[#c59b27] mb-1" />
                      <span className="text-[11px] text-neutral-700 font-semibold">{home.beds}</span>
                    </div>
                    <div className="flex flex-col items-center border-x border-neutral-200">
                      <Bath className="w-4 h-4 text-[#c59b27] mb-1" />
                      <span className="text-[11px] text-neutral-700 font-semibold">{home.baths}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Maximize2 className="w-4 h-4 text-[#c59b27] mb-1" />
                      <span className="text-[11px] text-neutral-700 font-semibold">{home.sqft}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Action Buttons */}
              <div className="p-6 pt-0 flex gap-3">
                <a
                  href="tel:9199956810"
                  className="flex-1 py-3 border border-[#c59b27] text-[#c59b27] hover:bg-[#c59b27] hover:text-black rounded-none font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>CALL</span>
                </a>
                <Link
                  to="/contact"
                  className="btn-gold flex-1 py-3 bg-[#c59b27] hover:bg-[#e5b32e] text-black rounded-none font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all shadow-md"
                  style={{ backgroundColor: '#c59b27', color: '#000000' }}
                >
                  <span>INQUIRE</span>
                  <Calendar className="w-3.5 h-3.5 text-black" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Community Subdivisions & Sitemaps Section */}
        <div className="pt-16 border-t border-neutral-200">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-neutral-950 mb-4">
              Premier Subdivisions &amp; Building Lots
            </h2>
            <div className="w-20 h-1 bg-[#c59b27] rounded-full mx-auto mb-4" />
            <p className="text-neutral-600 text-sm sm:text-base">
              Oak &amp; Stone Custom Homes builds custom residences across premier master-planned communities in Youngsville, Franklinton, and Wake Forest.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {subdivisions.map((sub, idx) => (
              <div
                key={idx}
                className="bg-white border border-neutral-200 rounded-none overflow-hidden shadow-lg flex flex-col justify-between hover:border-neutral-300 transition-all"
              >
                <div>
                  <div
                    onClick={() => setSelectedPhoto(sub.image)}
                    className="aspect-[16/10] overflow-hidden bg-neutral-100 relative cursor-pointer group/sub"
                  >
                    <img
                      src={sub.image}
                      alt={sub.name}
                      width={600}
                      height={375}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover/sub:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/70 text-[#c59b27] flex items-center justify-center opacity-0 group-hover/sub:opacity-100 transition-opacity border border-[#c59b27]/40 shadow-lg">
                      <Eye className="w-3.5 h-3.5" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-serif font-bold text-neutral-950 mb-2">{sub.name}</h3>
                    <p className="text-xs text-[#c59b27] font-semibold mb-3 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {sub.location}
                    </p>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      {sub.details}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    to="/contact"
                    className="w-full py-3 border border-[#c59b27] text-[#c59b27] hover:bg-[#c59b27] hover:text-black rounded-none font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all"
                  >
                    <span>RESERVE A LOT</span>
                    <Calendar className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* LIGHTBOX MODAL FOR FULLSCREEN HOUSE VIEW */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="relative max-w-6xl max-h-[90vh] overflow-hidden">
            <img
              src={selectedPhoto}
              alt="Full size view"
              className="w-full h-full object-contain rounded-none border border-[#c59b27]/40 shadow-2xl"
            />
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 text-white bg-black/80 hover:bg-[#c59b27] hover:text-black px-4 py-2 text-xs font-bold uppercase tracking-wider border border-[#c59b27] transition-all"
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
