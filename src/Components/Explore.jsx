import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBox, faServer, faBrain, faWandMagicSparkles } from '@fortawesome/free-solid-svg-icons';

// Explore.jsx
// Usage: place <Explore /> inside your app. Requires Tailwind CSS and FontAwesome icons registered

export default function Explore() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#0f0f10] py-20 px-6">
      <div className="relative w-full max-w-7xl">
        {/* Blurred gradient background */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <div className="w-full h-full bg-gradient-to-r from-black via-red-600 to-blue-500 opacity-30 blur-3xl" />
        </div>

        <h2 className="relative z-10 text-3xl sm:text-4xl lg:text-5xl font-medium text-center text-white mb-12">Explore Red Hat Services</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Card 1 - OpenShift (red glow) */}
          <article className="relative rounded-2xl bg-white/3 backdrop-blur-lg border border-white/10 p-8 overflow-hidden hover:translate-y-[-6px] transition-transform duration-300">
            <div className="absolute inset-0 pointer-events-none" aria-hidden>
              <div className="absolute -left-24 -top-20 w-[420px] h-[420px] rounded-full   transform rotate-12" />
            </div>

            <div className="flex items-start gap-6">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center shadow-lg" style={{background: '#e11d1d'}}>
                <FontAwesomeIcon icon={faBox} style={{color: "#ffffff", width: 22, height: 22}} />
              </div>

              <div className="flex-1">
                <h3 className="text-md text-white font-medium">Red Hat OpenShift</h3>
                <p className="mt-3 text-sm text-gray-300">Build & deploy at scale</p>
              </div>
            </div>
          </article>

          {/* Card 2 - Enterprise Linux (blue glow) */}
          <article className="relative rounded-2xl bg-white/3 backdrop-blur-md border border-white/10 p-8 overflow-hidden hover:translate-y-[-6px] transition-transform duration-300">
            <div className="absolute inset-0 pointer-events-none" aria-hidden>
              <div className="absolute left-[-10%] top-0 w-[420px] h-[420px] rounded-full  blur-3xl transform rotate-6" />
            </div>

            <div className="flex items-start gap-6">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center shadow-lg" style={{background: '#3b82f6'}}>
                <FontAwesomeIcon icon={faServer} style={{color: "#ffffff", width: 20, height: 20}} />
              </div>

              <div className="flex-1">
                <h3 className="text-lg text-white font-medium">Red Hat Enterprise Linux</h3>
                <p className="mt-3 text-sm text-gray-300">Flexible, reliable platform</p>
              </div>
            </div>
          </article>

          {/* Card 3 - Red Hat AI (green/teal glow) */}
          <article className="relative rounded-2xl bg-white/3 backdrop-blur-lg border border-white/10 p-8 overflow-hidden hover:translate-y-[-6px] transition-transform duration-300">
            <div className="absolute inset-0 pointer-events-none" aria-hidden>
              <div className="absolute right-[-6%] top-[-8%] w-[420px] h-[420px] rounded-full  blur-3xl transform rotate-0" />
            </div>

            <div className="flex items-start gap-6">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center shadow-lg" style={{background: '#16a34a'}}>
                <FontAwesomeIcon icon={faBrain} style={{color: "#ffffff", width: 20, height: 20}} />
              </div>

              <div className="flex-1">
                <h3 className="text-lg text-white font-medium">Red Hat AI</h3>
                <p className="mt-3 text-sm text-gray-300">Deliver AI value with your own data</p>
              </div>
            </div>
          </article>

          {/* Card 4 - Ansible (purple/pink glow) */}
          <article className="relative rounded-2xl bg-white/3 backdrop-blur-md border border-white/10 p-8 overflow-hidden hover:translate-y-[-6px] transition-transform duration-300">
            <div className="absolute inset-0 pointer-events-none" aria-hidden>
              <div className="absolute left-0 bottom-[-10%] w-[420px] h-[420px] rounded-full  blur-3xl transform rotate-0" />
            </div>

            <div className="flex items-start gap-6">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center shadow-lg" style={{background: 'linear-gradient(180deg,#ef4444 0%, #6366f1 100%)'}}>
                <FontAwesomeIcon icon={faWandMagicSparkles} style={{color: "#ffffff", width: 20, height: 20}} />
              </div>

              <div className="flex-1">
                <h3 className="text-lg text-white font-medium">Red Hat Ansible<br/>Automation Platform</h3>
                <p className="mt-3 text-sm text-gray-300">Enterprise automation</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
