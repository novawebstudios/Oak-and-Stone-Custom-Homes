import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Review {
  id: number;
  author: string;
  rating: number;
  comment: string;
}

export default function Reviews() {
  const [reviews] = useState<Review[]>([
    {
      id: 1,
      author: 'Dylan & Kasey Hudock',
      rating: 5,
      comment:
        'My wife and I just recently completed the purchase of our absolute dream home, built by Oak and Stone Custom Homes. We were overjoyed, and frankly, shocked with the end-to-end experience, the level of customer service, and the craftsmanship in this home.',
    },
    {
      id: 2,
      author: 'Chris & Lori',
      rating: 5,
      comment:
        'We are so excited to move into our new home. We have had a wonderful experience working with Becky and Mike who have been great to work with. We highly recommend Oak & Stone custom homes.',
    },
    {
      id: 3,
      author: 'Marsha & Dan',
      rating: 5,
      comment:
        'Oak and Stone Custom Builders made our home building experience pleasant and knowledgeable. Becky and Mike make an awesome team providing professional guidance from their wealth of experience!!',
    },
    {
      id: 4,
      author: 'Thorsten & Katherine',
      rating: 5,
      comment:
        'Our journey with Oak & Stone started in the fall of 2019. We were looking for property and a custom builder to build our forever home. We interviewed several builders but when it came to customer service, Mike and Becky delivered. When we found a potential property and I called Mike, they came out, looked at the property and advised us. I think we met three or four times at our location and took measurements on how to place the house. With the help of Mike and Becky, we were able to perfectly place our home on our home site. I could not imagine the customer service we received and we did not even have a contract in place at that time.',
    },
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const currentReview = reviews[currentIndex];

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between selection:bg-[#c59b27] selection:text-black">
      {/* Navigation Bar */}
      <Navbar />

      {/* Main Full-Screen Hero Review Section (Centered Vertically and Horizontally) */}
      <main className="relative w-full h-screen min-h-screen flex flex-col justify-center items-center px-6 sm:px-16 overflow-hidden">
        {/* Full-Screen Background Image with Lightened Tint */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{ backgroundImage: "url('/assets/reviews_hero_bg.jpg')" }}
        >
          {/* Lighter Gradient Overlay so the house & grounds are clearly visible */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60" />
          <div className="absolute inset-0 bg-black/25" />
        </div>

        {/* Floating Minimalist Side Chevron Navigation Arrows (Centered Vertically) */}
        <button
          onClick={prevSlide}
          className="absolute left-4 sm:left-10 lg:left-14 top-1/2 -translate-y-1/2 z-30 p-3 text-white/80 hover:text-white transition-all transform hover:scale-125 active:scale-95 cursor-pointer focus:outline-none drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)]"
          aria-label="Previous Review"
        >
          <ChevronLeft className="w-10 h-10 sm:w-14 sm:h-14 stroke-[1.5]" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 sm:right-10 lg:right-14 top-1/2 -translate-y-1/2 z-30 p-3 text-white/80 hover:text-white transition-all transform hover:scale-125 active:scale-95 cursor-pointer focus:outline-none drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)]"
          aria-label="Next Review"
        >
          <ChevronRight className="w-10 h-10 sm:w-14 sm:h-14 stroke-[1.5]" />
        </button>

        {/* Centered Main Review Content Area */}
        <div className="relative z-20 w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center">
          {/* Top Sub-Header Badge */}
          <div className="mb-4 flex flex-wrap items-center justify-center gap-3 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            <span className="font-serif text-lg sm:text-2xl font-bold text-white tracking-wide">
              Oak &amp; Stone Custom Homes
            </span>
            <span className="text-xs sm:text-sm text-neutral-300 font-light hidden sm:inline">|</span>
            <span className="text-xs sm:text-sm text-[#c59b27] uppercase tracking-widest font-semibold">
              Client Reviews &amp; Experiences
            </span>
          </div>

          {/* 5 Gold Stars */}
          <div className="flex items-center justify-center gap-1.5 mb-6 text-[#c59b27] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            {[...Array(currentReview.rating)].map((_, i) => (
              <Star key={i} className="w-5 h-5 sm:w-6 sm:h-6 fill-[#c59b27] text-[#c59b27]" />
            ))}
          </div>

          {/* Main Review Quote Text */}
          <h1 className="text-xl sm:text-3xl lg:text-4xl font-serif text-white font-medium leading-relaxed sm:leading-snug mb-8 drop-shadow-[0_4px_12px_rgba(0,0,0,0.95)] max-w-3xl mx-auto">
            "{currentReview.comment}"
          </h1>

          {/* Author Attribution */}
          <div className="flex flex-col items-center justify-center">
            <p className="text-base sm:text-xl font-serif font-bold text-[#c59b27] tracking-wider drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              — {currentReview.author}
            </p>
            <p className="text-xs sm:text-sm text-neutral-200 font-light mt-1 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              Oak &amp; Stone Custom Homeowner
            </p>
          </div>

          {/* Centered Dots Navigation */}
          <div className="flex justify-center items-center gap-2 mt-8 sm:mt-10">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`transition-all duration-300 rounded-full shadow-md ${
                  idx === currentIndex
                    ? 'w-8 h-2 bg-[#c59b27]'
                    : 'w-2 h-2 bg-white/50 hover:bg-white'
                }`}
                aria-label={`Go to review ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </main>

      {/* White CTA Section Under Review Hero */}
      <section className="bg-white border-t border-neutral-200 py-12 px-6 z-20 relative">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#5c534c] mb-1">
              Ready to Build Your Custom Estate?
            </h3>
            <p className="text-sm text-[#5c534c]/85 font-light">
              Schedule a private consultation with our executive building team today.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-8 py-3.5 bg-[#5c534c] hover:bg-[#c59b27] text-white hover:text-black font-bold text-xs tracking-widest uppercase rounded-md shadow-md transition-all flex-shrink-0"
          >
            START YOUR JOURNEY
          </Link>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
