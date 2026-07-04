import React, { useState } from 'react';
import { Award, Star, Scissors, Heart, User, Sparkles, X, CheckCircle2 } from 'lucide-react';
import { team } from '../data';
import { TeamMember } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function Team() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <section className="bg-stone-900 py-24 px-4 sm:px-6 lg:px-8 border-b border-amber-900/10" id="team-soho">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-amber-500 text-xs font-bold tracking-[0.2em] uppercase">Sovereign Guild</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-100 tracking-tight">
            Meet Our Master Artisans & Experts
          </h2>
          <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
            Our salon and spa comprise certified clinical practitioners, award-winning stylists, and elite therapists dedicated to delivering the sovereign standard of beauty craftsmanship.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member: TeamMember) => (
            <div
              key={member.id}
              onClick={() => setSelectedMember(member)}
              className="group cursor-pointer rounded-lg bg-stone-950/40 border border-stone-800/80 p-5 hover:border-amber-500/20 hover:bg-stone-950/80 transition-all duration-300 flex flex-col items-center text-center space-y-4"
            >
              {/* Photo */}
              <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-stone-800 group-hover:border-amber-500/40 transition-colors relative shrink-0">
                <img
                  src={member.image}
                  alt={`${member.name} - SOHO ${member.role}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Text Info */}
              <div className="space-y-1 w-full">
                <h3 className="font-serif text-stone-100 text-lg group-hover:text-amber-400 transition-colors font-medium">
                  {member.name}
                </h3>
                <p className="text-amber-500 text-[10px] uppercase tracking-widest font-semibold">
                  {member.role}
                </p>
                <div className="flex items-center justify-center space-x-1 text-stone-500 text-[10px]">
                  <Award className="w-3 h-3 text-amber-500/60" />
                  <span>{member.experienceYears} Years Experience</span>
                </div>
              </div>

              {/* Click instruction microcopy */}
              <span className="text-[9px] uppercase tracking-wider text-amber-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                Click to View Biography
              </span>
            </div>
          ))}
        </div>

        {/* Detailed Modal */}
        <AnimatePresence>
          {selectedMember && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative max-w-2xl w-full rounded-lg border border-amber-500/20 bg-stone-900 p-6 sm:p-8 overflow-y-auto max-h-[90vh] shadow-2xl space-y-6"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedMember(null)}
                  className="absolute top-4 right-4 p-2 rounded-md text-stone-400 hover:text-amber-500 hover:bg-stone-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Head Info */}
                <div className="flex flex-col sm:flex-row gap-6 items-center border-b border-stone-800 pb-6">
                  <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-amber-500/30 flex-shrink-0">
                    <img
                      src={selectedMember.image}
                      alt={selectedMember.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-2 text-center sm:text-left">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-amber-500 font-bold bg-amber-950/20 border border-amber-500/10 px-2.5 py-1 rounded-sm">
                      {selectedMember.role}
                    </span>
                    <h3 className="font-serif text-2xl text-stone-100 font-medium pt-1">
                      {selectedMember.name}
                    </h3>
                    <p className="text-xs text-stone-400">
                      SOHO Guild Practitioner &bull; {selectedMember.experienceYears} Years of Luxury Experience
                    </p>
                  </div>
                </div>

                {/* Body Details */}
                <div className="space-y-6">
                  {/* Personal Intro Quote */}
                  <div className="bg-stone-950/50 p-4 border-l-2 border-amber-500 rounded-r-md italic text-stone-300 text-xs sm:text-sm">
                    "{selectedMember.personalIntro}"
                  </div>

                  {/* Bio Description */}
                  <div className="space-y-2">
                    <h4 className="font-serif text-stone-100 text-sm uppercase tracking-wider font-semibold">About {selectedMember.name}</h4>
                    <p className="text-stone-300 text-xs sm:text-sm leading-relaxed tracking-wide">
                      {selectedMember.bio}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                    {/* Specializations */}
                    <div className="space-y-2">
                      <h4 className="font-serif text-amber-500 text-xs uppercase tracking-wider font-bold">Primary Specializations</h4>
                      <div className="space-y-1.5">
                        {selectedMember.specializations.map((spec, sIdx) => (
                          <div key={sIdx} className="flex items-center space-x-2 text-stone-300 text-xs">
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                            <span>{spec}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Achievements */}
                    <div className="space-y-2">
                      <h4 className="font-serif text-amber-500 text-xs uppercase tracking-wider font-bold">Key Professional Credentials</h4>
                      <div className="space-y-1.5">
                        {selectedMember.achievements.map((ach, aIdx) => (
                          <div key={aIdx} className="flex items-start space-x-2 text-stone-300 text-xs">
                            <Award className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                            <span>{ach}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Modal Action */}
                <div className="pt-4 border-t border-stone-800 flex justify-end">
                  <button
                    onClick={() => setSelectedMember(null)}
                    className="px-6 py-2.5 bg-stone-950 border border-stone-800 hover:border-amber-500/20 hover:bg-stone-900 text-stone-300 text-xs tracking-widest font-bold uppercase rounded-sm transition-all"
                  >
                    Close Biography
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
