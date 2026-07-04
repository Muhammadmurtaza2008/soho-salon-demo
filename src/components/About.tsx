import React from 'react';
import { ShieldCheck, Heart } from 'lucide-react';

export default function About() {
  return (
    <section className="bg-[#FAF5EF] py-24 px-4 sm:px-6 lg:px-8 border-b border-black/10" id="about-soho">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative h-[420px] overflow-hidden rounded-md border border-black/20 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800"
              alt="Inside SOHO Salon & Spa Johar, Karachi"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
          
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-black/80 text-xs font-extrabold tracking-[0.2em] uppercase">About Us</span>
              <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-black leading-tight">
                Our Journey of Elegance
              </h2>
            </div>
            
            <p className="text-black font-extrabold text-sm leading-relaxed tracking-wide">
              SOHO Salon & Spa – Johar was founded in 2021 with an ambitious dream to introduce world-class, premium aesthetic styling, luxury hair design, and therapeutic spa rituals to the heart of Gulistan-e-Johar, Karachi.
            </p>

            <p className="text-black font-bold text-sm leading-relaxed tracking-wide">
              In our early days, we navigated significant, intense hurdles—managing Karachi's frequent power fluctuations, establishing reliable global supply lines for imported luxury products (like Olaplex and Kérastase) amid global shipping constraints, and training our local team of beauty artisans to adhere to absolute, world-class dermo-skincare protocols.
            </p>

            <p className="text-black font-bold text-sm leading-relaxed tracking-wide">
              Today, those challenges have been transformed into our greatest strengths. Operating with state-of-the-art continuous backup power generators and a fully certified team of London-trained master stylists, SOHO now flourishes as Karachi's premier high-end beauty oasis.
            </p>

            <p className="text-black font-extrabold text-sm leading-relaxed tracking-wide">
              Our ultimate pride is our exceptional 99.8% customer satisfaction rate. We proudly serve hundreds of happy brides, corporate professionals, and skincare guests every month, maintaining absolute medical-grade hygiene and deeply personalized care.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
