import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface House {
  id: number;
  name: string;
  location: string;
  year: string;
  details: string;
  images: string[];
}

function CompletedHouseCard({ house }: { house: House }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % house.images.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + house.images.length) % house.images.length);
  };

  const leftIndex = (activeImageIndex - 1 + house.images.length) % house.images.length;
  const rightIndex = (activeImageIndex + 1) % house.images.length;

  return (
    <div className="relative w-full h-full min-h-screen overflow-hidden bg-white md:bg-neutral-950 group">
      {/* Fullscreen Active Photo Canvas */}
      <img
        src={house.images[activeImageIndex]}
        alt={`${house.name} - View ${activeImageIndex + 1}`}
        className="w-full h-full object-contain md:object-cover object-center transition-all duration-700 filter brightness-95"
      />

      {/* Subtle Top & Bottom Gradient Shadows */}
      <div className="absolute inset-0 hidden md:block bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />

      {/* FLOATING CORNER THUMBNAIL CAROUSEL (Bottom Right) */}
      <div className="absolute bottom-40 md:bottom-12 right-4 sm:right-12 z-30 flex items-center gap-2 sm:gap-5">
        {/* Left Floating Arrow Button */}
        <button
          onClick={prevImage}
          aria-label="Previous photo"
          className="w-10 h-10 sm:w-13 sm:h-13 rounded-full bg-black/60 hover:bg-[#c59b27] text-white hover:text-black flex items-center justify-center border border-white/30 transition-all duration-300 shadow-xl backdrop-blur-sm shrink-0 focus:outline-none"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* 3 Floating Thumbnail Cards (Left, Active Center, Right) */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Left Inactive Thumbnail */}
          {house.images.length > 1 && (
            <button
              onClick={prevImage}
              aria-label="View previous photo thumbnail"
              className="hidden sm:block w-20 h-20 sm:w-28 sm:h-28 rounded-xl sm:rounded-2xl overflow-hidden border border-white/20 opacity-70 hover:opacity-100 transition-all duration-300 shadow-lg shrink-0 focus:outline-none"
            >
              <img
                src={house.images[leftIndex]}
                alt="Previous view"
                className="w-full h-full object-cover"
              />
            </button>
          )}

          {/* Center Active Thumbnail (Prominent White Border & Scale) */}
          <button
            aria-label="Current active photo thumbnail"
            className="w-16 h-16 sm:w-32 sm:h-32 rounded-xl sm:rounded-2xl overflow-hidden border-2 sm:border-4 border-white shadow-2xl scale-105 shrink-0 transition-transform duration-300 focus:outline-none ring-1 ring-black/40"
          >
            <img
              src={house.images[activeImageIndex]}
              alt="Current active view"
              className="w-full h-full object-cover"
            />
          </button>

          {/* Right Inactive Thumbnail */}
          {house.images.length > 1 && (
            <button
              onClick={nextImage}
              aria-label="View next photo thumbnail"
              className="hidden sm:block w-20 h-20 sm:w-28 sm:h-28 rounded-xl sm:rounded-2xl overflow-hidden border border-white/20 opacity-70 hover:opacity-100 transition-all duration-300 shadow-lg shrink-0 focus:outline-none"
            >
              <img
                src={house.images[rightIndex]}
                alt="Next view"
                className="w-full h-full object-cover"
              />
            </button>
          )}
        </div>

        {/* Right Floating Arrow Button */}
        <button
          onClick={nextImage}
          aria-label="Next photo"
          className="w-10 h-10 sm:w-13 sm:h-13 rounded-full bg-black/60 hover:bg-[#c59b27] text-white hover:text-black flex items-center justify-center border border-white/30 transition-all duration-300 shadow-xl backdrop-blur-sm shrink-0 focus:outline-none"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>
    </div>
  );
}

export default function CompletedHomes() {
  const completedHomes: House[] = [
    {
      id: 1,
      name: 'The Reserve at Windsor Estate',
      location: 'Franklinton, NC',
      year: 'Completed 2025',
      details: '6,200 Sq Ft • Custom Craftsman & French Provincial Architecture with white stone masonry & timber framing.',
      images: [
        '/assets/available_homes/completed_home_1_hero.jpg',
        '/assets/available_homes/completed_home_1_greatroom.jpg',
        '/assets/available_homes/completed_home_1_kitchen.jpg',
        '/assets/available_homes/completed_home_1_pool.jpg',
        '/assets/available_homes/completed_home_1_living.jpg',
        '/assets/available_homes/completed_home_1_fireplace.jpg',
        '/assets/available_homes/completed_home_1_cathedral.jpg',
        '/assets/available_homes/completed_home_1_slatwall.jpg',
        '/assets/available_homes/completed_home_1_wetbar.jpg',
        '/assets/available_homes/completed_home_1_mediaroom.jpg',
        '/assets/available_homes/completed_home_1_loft.jpg',
        '/assets/available_homes/completed_home_1_kitchenette.jpg',
        '/assets/available_homes/completed_home_1_staircase.jpg',
        '/assets/available_homes/completed_home_1_mudroom.jpg',
      ],
    },
    {
      id: 2,
      name: 'Hidden Lake Executive Villa',
      location: 'Wake Forest, NC',
      year: 'Completed 2025',
      details: '5,800 Sq Ft • Grand luxury estate under twilight skies with dual front rocking porches.',
      images: [
        '/assets/available_homes/completed_home_2_hero.jpg',
        '/assets/available_homes/completed_home_2_kitchen.jpg',
        '/assets/available_homes/completed_home_2_island_fireplace.jpg',
        '/assets/available_homes/completed_home_2_range.jpg',
        '/assets/available_homes/completed_home_2_butlers_hall.jpg',
        '/assets/available_homes/completed_home_2_butlers_pantry.jpg',
        '/assets/available_homes/completed_home_2_coffered_living.jpg',
        '/assets/available_homes/completed_home_2_dining_view.jpg',
        '/assets/available_homes/completed_home_2_fireplace_room.jpg',
        '/assets/available_homes/completed_home_2_foyer.jpg',
        '/assets/available_homes/completed_home_2_primary_suite.jpg',
        '/assets/available_homes/completed_home_2_bedroom_beams.jpg',
        '/assets/available_homes/completed_home_2_primary_vanity.jpg',
        '/assets/available_homes/completed_home_2_marble_shower.jpg',
        '/assets/available_homes/completed_home_2_walkin_closet.jpg',
        '/assets/available_homes/completed_home_2_closet_frenchdoors.jpg',
        '/assets/available_homes/completed_home_2_study.jpg',
        '/assets/available_homes/completed_home_2_powder_room.jpg',
        '/assets/available_homes/completed_home_2_bath2.jpg',
        '/assets/available_homes/completed_home_2_shoerack.jpg',
        '/assets/available_homes/completed_home_2_screened_deck.jpg',
      ],
    },
    {
      id: 3,
      name: 'The Youngsville Manor',
      location: 'Youngsville, NC',
      year: 'Completed 2025',
      details: '4,900 Sq Ft • White brick custom residence with copper window overhangs & double oak entry doors.',
      images: [
        '/assets/available_homes/completed_home_3_hero.jpg',
        '/assets/available_homes/completed_home_3_kitchen.jpg',
        '/assets/available_homes/completed_home_3_hallway_arch.jpg',
        '/assets/available_homes/completed_home_3_fireplace.jpg',
        '/assets/available_homes/completed_home_3_primary_bedroom.jpg',
        '/assets/available_homes/completed_home_3_bonus_room.jpg',
        '/assets/available_homes/completed_home_3_dining.jpg',
        '/assets/available_homes/completed_home_3_guest_bedroom.jpg',
        '/assets/available_homes/completed_home_3_sloped_bath.jpg',
        '/assets/available_homes/completed_home_3_flex_room.jpg',
        '/assets/available_homes/completed_home_3_black_hex_bath.jpg',
        '/assets/available_homes/completed_home_3_subway_bath.jpg',
        '/assets/available_homes/completed_home_3_primary_vanity.jpg',
        '/assets/available_homes/completed_home_3_rainfall_shower.jpg',
        '/assets/available_homes/completed_home_3_screened_porch.jpg',
        '/assets/available_homes/completed_home_3_olive_bedroom.jpg',
      ],
    },
    {
      id: 4,
      name: 'Raleigh Country Club Estate',
      location: 'Raleigh, NC',
      year: 'Completed 2024',
      details: '7,400 Sq Ft • Resort loggia, executive wine vault & custom pool deck.',
      images: [
        '/assets/available_homes/completed_home_4_hero.jpg',
        '/assets/available_homes/completed_home_4_great_room.jpg',
        '/assets/available_homes/completed_home_4_brick_fireplace.jpg',
        '/assets/available_homes/completed_home_4_black_island_kitchen.jpg',
        '/assets/available_homes/completed_home_4_coffered_dining.jpg',
        '/assets/available_homes/completed_home_4_foyer_staircase.jpg',
        '/assets/available_homes/completed_home_4_primary_suite.jpg',
        '/assets/available_homes/completed_home_4_black_vanity_bath.jpg',
        '/assets/available_homes/completed_home_4_mudroom.jpg',
        '/assets/available_homes/completed_home_4_powder_vanity.jpg',
        '/assets/available_homes/completed_home_4_screened_fireplace_deck.jpg',
        '/assets/available_homes/completed_home_4_screened_fireplace.jpg',
        '/assets/available_homes/completed_home_4_sun_deck.jpg',
        '/assets/available_homes/completed_home_4_subway_shower_tub.jpg',
        '/assets/available_homes/completed_home_4_walkin_closet.jpg',
        '/assets/available_homes/completed_home_4_dropzone_bench.jpg',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-950 flex flex-col justify-between selection:bg-[#c59b27] selection:text-black">
      {/* Shared Navigation Bar */}
      <Navbar />

      {/* Main Page Header */}
      <div className="py-14 px-6 max-w-7xl mx-auto text-center w-full bg-white z-10 relative">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-neutral-950 mb-4 leading-tight">
          Completed Custom Estates
        </h1>
        <div className="w-20 h-1 bg-[#c59b27] rounded-full mx-auto mb-4" />
        <p className="text-neutral-600 text-base sm:text-lg max-w-2xl mx-auto">
          Explore our showcase of completed bespoke homes. Scroll down to unveil each estate section and use the corner carousel to inspect interior and exterior views.
        </p>
      </div>

      {/* STACKED STICKY UNVEILING SECTIONS CONTAINER */}
      <main className="relative w-full">
        {completedHomes.map((house, index) => (
          <div
            key={house.id}
            className="sticky top-0 h-screen w-full overflow-hidden shadow-2xl border-t border-neutral-800"
            style={{ zIndex: (index + 1) * 10 }}
          >
            <CompletedHouseCard house={house} />
          </div>
        ))}
      </main>

      {/* Shared Footer (z-50 to scroll up over last section) */}
      <div className="relative z-50 bg-[#5c534c]">
        <Footer />
      </div>
    </div>
  );
}
