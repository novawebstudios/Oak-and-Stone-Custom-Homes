import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Link } from 'react-router-dom';
import { Calendar, Phone, MapPin } from 'lucide-react';

export default function About() {
  const teamMembers = [
    {
      id: 'becky',
      name: 'Becky',
      role: 'Co-Owner & Design Director',
      tag: 'DESIGN & OPERATIONS',
      bio: 'Becky was born into a residential home building family and has been around new construction and remodeling her entire life. Becky manages all the day to day operations of the business. Becky stays intimately involved with all design and build elements of each project. Her vision in taking a set of plans and adding openness, functional space and unique design aspects, helps to create a one-of-a kind, custom home for each client.',
      image: '/assets/becky_portrait.webp',
      alt: 'Becky - Oak & Stone Custom Homes Co-Owner',
      isTextLeft: true,
      isDarkBg: true,
    },
    {
      id: 'mike',
      name: 'Mike',
      role: 'Co-Owner & Master Builder',
      tag: 'CONSTRUCTION & EXECUTIVES',
      bio: 'Mike has been involved with building for over 30 years. First working as a carpenter during his school years, his love for building continued throughout his corporate career. Moves from Utah, Georgia, Colorado and North Carolina with the company he worked for, provided Mike and Becky the opportunity to buy, renovate and sell many homes. In Colorado they completed many new builds, all large custom homes. Their love for building, has led them to form Oak & Stone Custom Homes, in their beloved town of Raleigh.',
      image: '/assets/mike_portrait.webp',
      alt: 'Mike - Oak & Stone Custom Homes Co-Owner',
      isTextLeft: false,
      isDarkBg: false,
    },
    {
      id: 'garret',
      name: 'Garret',
      role: 'Construction Project Manager',
      tag: 'CONSTRUCTION MANAGEMENT',
      bio: 'Garret is a Construction Project Manager. He plans and oversees the building process of construction projects, from start to finish. Garret works closely with our clients, keeping them well informed during all phases of construction.',
      image: '/assets/garret_portrait.jpg',
      alt: 'Garret - Construction Project Manager',
      isTextLeft: true,
      isDarkBg: true,
    },
    {
      id: 'hannah',
      name: 'Hannah',
      role: 'Digital Marketer & Interior Design Consultant',
      tag: 'MARKETING & INTERIOR DESIGN',
      bio: 'Along with managing all of our Social Media accounts & Website, Hannah also works one on one with clients to select finishes and educate on the latest design trends; creating 3D renderings of every home! She also has an eye for color, texture, and has a vision for what a space needs, large or small.',
      image: '/assets/hannah_portrait.jpg',
      alt: 'Hannah - Digital Marketer & Interior Design Consultant',
      isTextLeft: false,
      isDarkBg: false,
    },
    {
      id: 'kayla',
      name: 'Kayla',
      role: 'Restoration Project Manager',
      tag: 'HISTORIC RESTORATION',
      bio: 'Kayla is our Restoration Project Manager. She oversees our Historic Home projects and coordinates all aspects of the restoration process. She supervises and coordinates all phases of the Restoration Process and works closely with NC Preservation, making sure we’re meeting all requirements.',
      image: '/assets/kayla_portrait.jpg',
      alt: 'Kayla - Restoration Project Manager',
      isTextLeft: true,
      isDarkBg: true,
    },
    {
      id: 'jake',
      name: 'Jake',
      role: 'Construction Project Manager',
      tag: 'FIELD MANAGEMENT',
      bio: 'Jake has recently joined Oak & Stone, as a Construction Project Manager. He supervises construction projects from beginning to end. He aids in coordinating all aspects of the construction process. Jake works closely with our clients as well, keeping them well informed during all phases of construction.',
      image: '/assets/jake_portrait.jpg',
      alt: 'Jake - Construction Project Manager',
      isTextLeft: false,
      isDarkBg: false,
    },
    {
      id: 'lancey',
      name: 'Lancey',
      role: 'Virtual Designer',
      tag: '3D DESIGN & RENDERING',
      bio: 'Lancey is our Virtual Designer. She works hard creating designs and renderings of each home that we build. She provides detailed renderings and aids clients in selecting stone, paint and all the fine details that make a home unique. She’s a valuable asset to our team and is a master of Sketchup.',
      image: '/assets/lancey_portrait.jpg',
      alt: 'Lancey - Virtual Designer',
      isTextLeft: true,
      isDarkBg: true,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-950 flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 w-full">
        {/* FIRST SECTION: PARALLAX HERO HEADER WITH CENTERED TITLE & HUSBAND & WIFE TEAM INTRO */}
        <section
          className="relative py-28 sm:py-36 px-6 bg-scroll md:bg-fixed bg-cover bg-center bg-no-repeat text-white overflow-hidden shadow-2xl"
          style={{ backgroundImage: "url('/assets/about_hero_parallax.jpg')" }}
        >
          {/* Translucent Dark & Ambient Overlays */}
          <div className="absolute inset-0 bg-black/40 z-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/60 z-0" />

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 uppercase tracking-wider drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
              About Us
            </h1>
            <div className="w-24 h-1 bg-[#c59b27] rounded-full mx-auto mb-8 shadow-lg shadow-gold/50" />
            <p className="text-neutral-100 text-base sm:text-lg lg:text-xl leading-relaxed font-medium max-w-3xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
              Oak &amp; Stone Custom Home Builders is comprised of a husband and wife team who bring a passion for excellence to the design and build process. Quality craftsmanship done right; that’s our commitment! They work together to ensure; a quality finished product exceeds their client’s expectations. They work directly with homeowners from beginning to end so that their final homes exceed their every expectation.
            </p>
          </div>
        </section>

        {/* ALTERNATING TEAM MEMBER SECTIONS (NAVBAR TAUPE #5c534c, WHITE & GOLD COLOR SCHEME) */}
        {teamMembers.map((member) => (
          <section
            key={member.id}
            className={
              member.isDarkBg
                ? 'bg-[#5c534c] text-white'
                : 'bg-white text-neutral-950'
            }
          >
            <div className="max-w-7xl mx-auto grid lg:grid-cols-12 items-center">
              {/* TEXT COLUMN (7 COLS - WIDER) */}
              <div
                className={`lg:col-span-7 p-10 sm:p-16 lg:p-20 space-y-6 ${
                  member.isTextLeft ? 'order-1' : 'order-1 lg:order-2'
                }`}
              >
                <span className="text-[#c59b27] font-serif italic text-sm font-bold uppercase tracking-widest block">
                  {member.tag}
                </span>
                <h2
                  className={`text-3xl sm:text-4xl lg:text-5xl font-serif font-bold leading-tight ${
                    member.isDarkBg ? 'text-white' : 'text-neutral-950'
                  }`}
                >
                  {member.name} — <span className="font-normal text-2xl sm:text-3xl block lg:inline text-[#c59b27]">{member.role}</span>
                </h2>
                <div className="w-20 h-1 bg-[#c59b27] rounded-full my-4" />
                <p
                  className={`text-base sm:text-lg leading-relaxed font-normal ${
                    member.isDarkBg ? 'text-neutral-200' : 'text-neutral-600'
                  }`}
                >
                  {member.bio}
                </p>
              </div>

              {/* PICTURE COLUMN (5 COLS - SMALLER) */}
              <div
                className={`lg:col-span-5 h-full min-h-[420px] lg:min-h-[580px] ${
                  member.isTextLeft ? 'order-2' : 'order-2 lg:order-1'
                }`}
              >
                <img
                  src={member.image}
                  alt={member.alt}
                  width={1000}
                  height={1333}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </section>
        ))}

        {/* LUXURY CALL TO ACTION (CTA) PARALLAX SECTION MATCHING HOME PAGE */}
        <section
          className="relative py-36 px-6 bg-scroll md:bg-fixed bg-cover bg-center bg-no-repeat text-white overflow-hidden shadow-2xl"
          style={{ backgroundImage: "url('/assets/cta_luxury_home.jpg')" }}
        >
          {/* Subtle translucent dark overlays */}
          <div className="absolute inset-0 bg-black/30 z-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/50 z-0" />

          <div className="max-w-5xl mx-auto text-center relative z-10">
            {/* Main Headline */}
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
              Ready to Build Your Custom Estate with <span className="text-[#c59b27] italic font-normal">Our Team?</span>
            </h2>

            <div className="w-24 h-1 bg-[#c59b27] rounded-full mx-auto mb-8 shadow-lg shadow-gold/50" />

            {/* Subtitle */}
            <p className="text-neutral-100 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed mb-12 font-semibold drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
              Contact Oak &amp; Stone Custom Homes today for a private consultation and personalized home estimate in Raleigh, Youngsville, and Wake Forest, NC.
            </p>

            {/* Dual Call to Action Buttons */}
            <div className="flex flex-col lg:flex-row items-center justify-center gap-5 max-w-4xl mx-auto">
              <Link
                to="/contact"
                className="btn-gold w-full lg:w-auto px-7 sm:px-9 py-4 rounded-none text-black font-extrabold text-xs sm:text-sm tracking-widest uppercase flex items-center justify-center gap-3 transition-all duration-300 shadow-2xl shadow-gold/40 transform hover:-translate-y-1 whitespace-nowrap"
                style={{ backgroundColor: '#c59b27', color: '#000000' }}
              >
                <span>REQUEST A PRIVATE CONSULTATION</span>
                <Calendar className="w-4 h-4 text-black shrink-0" />
              </Link>

              <a
                href="tel:9199956810"
                className="w-full lg:w-auto px-7 sm:px-9 py-4 rounded-none border-2 border-white bg-white hover:bg-[#c59b27] hover:border-[#c59b27] text-black font-bold text-xs sm:text-sm tracking-widest uppercase flex items-center justify-center gap-3 transition-all duration-300 shadow-2xl group whitespace-nowrap"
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
      </main>

      <Footer />
    </div>
  );
}
