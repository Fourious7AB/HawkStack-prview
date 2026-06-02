import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAward, faCircleCheck } from '@fortawesome/free-solid-svg-icons';

import "../index.css"; // make sure Tailwind + any custom css is imported here

export default function ServicesSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0b1120] via-[#0d1420] to-[#1b2432] px-6 py-20">
      <div className="w-full max-w-6xl text-center">
        {/* top small badge */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-b from-red-500 via-pink-500 to-indigo-500 shadow-[0_12px_40px_rgba(255,0,80,0.12)] flex items-center justify-center">
            {/* award icon (you asked for this exact usage) */}
            <FontAwesomeIcon icon={faAward} className="w-60 h-60 text-white opacity-95" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
          <span className="text-transparent font-medium bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-red-500">
            Red Hat Certified System
          </span>
          <span className="block font-medium text-white text-4xl md:text-4xl lg:text-5xl mt-2">Administrator (RHCSA<span className="align-top">®</span>)</span>
        </h2>

        {/* Subtitle */}
        <p className="max-w-3xl mx-auto text-gray-300 text-base md:text-lg lg:text-xl leading-relaxed mb-12">
          An IT professional who can perform core system administration on Red Hat Enterprise Linux. Credential earned after passing RHCSA Exam (EX200).
        </p>

        {/* Feature Cards */}
        <div className="mt-8 grid grid-cols-1  md:grid-cols-3 gap-6">
          {/** Card */}
          <FeatureCard
            icon={() => (
              <FontAwesomeIcon icon={faCircleCheck} style={{ color: "#FF4500" }} className="w-7 h-7" />
            )}
            title="Performance-Based Exam"
            accent="ring-red-500"
          />

          <FeatureCard
            icon={() => (
              <FontAwesomeIcon icon={faCircleCheck} style={{ color: "#0000FF" }} className="w-7 h-7" />
            )}
            title="Industry Recognized"
            accent="ring-indigo-500"
          />

          <FeatureCard
            icon={() => (
              <FontAwesomeIcon icon={faCircleCheck} style={{ color: "#32CD32" }} className="w-7 h-7" />
            )}
            title="Career Advancement"
            accent="ring-green-500"
          />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, accent = "ring-indigo-500" }) {
  return (
    <div className="relative">
      <div className="p-8 rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.04)] backdrop-blur-sm shadow-lg min-h-[120px] flex items-center justify-center">
        <div className="flex items-center gap-4">
          <div className={`flex items-center justify-center rounded-full w-12 h-12 bg-[rgba(255,255,255,0.03)] ring-1 ring-transparent ${accent}`}>
            {icon()}
          </div>
          <div className="text-left">
            <p className="text-gray-200 text-lg font-medium">{title}</p>
          </div>
        </div>
      </div>
      {/* soft border glow like design in the screenshot */}
      <div className="pointer-events-none absolute inset-0 rounded-xl border border-[rgba(255,255,255,0.02)]" />
    </div>
  );
}
