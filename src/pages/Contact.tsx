import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CheckCircle2, Calendar } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col justify-between selection:bg-[#c59b27] selection:text-black">
      <Navbar />

      <main className="flex-1 py-16 px-6 max-w-7xl mx-auto w-full">
        {/* Header Stack */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-neutral-950 mb-6 leading-tight">
            Request A Custom Quote &amp; Consultation
          </h1>
          <div className="w-20 h-1 bg-[#c59b27] rounded-full mx-auto mb-6" />
          <p className="text-neutral-600 text-base sm:text-lg leading-relaxed">
            Speak directly with our executive building team at Oak &amp; Stone Custom Homes about your upcoming custom build or luxury remodeling project.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Details Column */}
          <div>
            <h2 className="text-2xl font-serif font-bold text-neutral-950 mb-4">Direct Channels</h2>
            <p className="text-neutral-600 text-sm leading-relaxed mb-8">
              We welcome private consultations at our Youngsville office or directly on location at your prospective building site.
            </p>

            <div className="flex flex-col gap-4 mb-8">
              {/* Phone Card */}
              <a
                href="tel:9199956810"
                className="block p-5 rounded-none border border-neutral-200 bg-neutral-50 hover:border-[#c59b27] transition-all shadow-sm group"
              >
                <p className="text-xs text-neutral-500 uppercase font-bold tracking-wider">Direct Builder Phone</p>
                <p className="text-xl font-bold text-neutral-950 group-hover:text-[#c59b27] transition-colors">(919) 995-6810</p>
              </a>

              {/* Address Card */}
              <div className="p-5 rounded-none border border-neutral-200 bg-neutral-50 shadow-sm">
                <p className="text-xs text-neutral-500 uppercase font-bold tracking-wider">Primary Address</p>
                <p className="text-base font-semibold text-neutral-950">
                  409 Northbrook Dr, Youngsville, NC 27596
                </p>
              </div>

              {/* Hours Card */}
              <div className="p-5 rounded-none border border-neutral-200 bg-neutral-50 shadow-sm">
                <p className="text-xs text-neutral-500 uppercase font-bold tracking-wider">Consultation Hours</p>
                <p className="text-base font-semibold text-neutral-950">Monday – Saturday: 8:00 AM – 6:00 PM</p>
              </div>
            </div>
          </div>

          {/* Quote Form Column */}
          <div className="p-8 rounded-none border border-neutral-200 border-l-4 border-l-[#c59b27] bg-neutral-50 shadow-xl">
            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle2 className="w-16 h-16 text-[#c59b27] mx-auto mb-4" />
                <h3 className="text-2xl font-serif font-bold text-neutral-950 mb-2">Quote Request Received</h3>
                <p className="text-neutral-600 text-sm max-w-md mx-auto mb-6">
                  Thank you for contacting Oak &amp; Stone Custom Homes. One of our master builders will review your project details and reach out within 24 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 bg-[#c59b27] text-black font-bold uppercase text-xs tracking-wider rounded-none hover:bg-[#e5b32e] transition-all shadow-md"
                >
                  SUBMIT ANOTHER INQUIRY
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-serif font-bold text-neutral-950 mb-6">Request A Custom Quote</h3>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-none text-neutral-900 text-sm placeholder:text-neutral-400 focus:outline-none focus:border-[#c59b27] focus:ring-1 focus:ring-[#c59b27] transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(919) 995-6810"
                      className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-none text-neutral-900 text-sm placeholder:text-neutral-400 focus:outline-none focus:border-[#c59b27] focus:ring-1 focus:ring-[#c59b27] transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-2">
                      Project Type
                    </label>
                    <select className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-none text-neutral-900 text-sm focus:outline-none focus:border-[#c59b27] focus:ring-1 focus:ring-[#c59b27] transition-all">
                      <option>Custom Home Build</option>
                      <option>Luxury Home Remodel</option>
                      <option>Kitchen &amp; Estate Renovation</option>
                      <option>Available Property Inquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-2">
                      Project Description &amp; Location
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Include build location (e.g. Youngsville, Wake Forest, Raleigh), budget, or timeframe..."
                      className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-none text-neutral-900 text-sm placeholder:text-neutral-400 focus:outline-none focus:border-[#c59b27] focus:ring-1 focus:ring-[#c59b27] transition-all"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-gold w-full py-4 bg-[#c59b27] hover:bg-[#e5b32e] text-black font-extrabold text-xs tracking-widest uppercase rounded-none shadow-lg shadow-gold/20 transition-all flex items-center justify-center gap-2 mt-2"
                    style={{ backgroundColor: '#c59b27', color: '#000000' }}
                  >
                    <span>SUBMIT QUOTE REQUEST</span>
                    <Calendar className="w-4 h-4 text-black" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
