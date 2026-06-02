import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShield } from '@fortawesome/free-solid-svg-icons';


export default function FirstPage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col lg:flex-row items-center justify-between px-4 sm:px-6 md:px-8 py-8 md:py-12 gap-10 lg:gap-0 overflow-hidden">
  
    <div className="w-full max-w-[600px] pt-4 md:pt-8 pl-0 lg:pl-10 text-center lg:text-left">

      {/* Top Tag */}
     <div className="inline-flex items-center px-3 sm:px-4 py-2 rounded-full bg-[#0A0F1A] border border-[#1F2937] shadow-lg shadow-blue-900/20 mb-6">
        <span className="text-[14px] tracking-wide text-blue-300 font-semibold">
          Red Hat Certified Training
        </span>
      </div>
    
      {/* Heading */}
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
        <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-red-500 bg-clip-text text-transparent">
          RHCSA Certification &
        </span>
        <br />
        <span className="text-white font-bold text-[45px]">Enterprise Cloud Solutions</span>
      </h1>
    
      {/* Sub-text */}
      <p className="text-gray-400 text-sm sm:text-base mt-4 leading-relaxed max-w-xl mx-auto lg:mx-0">
        Master Red Hat Enterprise Linux and accelerate your career with
        industry-recognized certifications and hands-on cloud training.
      </p>
    
      {/* Buttons */}
     <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start">
    
        {/* Blue Button */}
        <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 transition-all rounded-xl shadow-lg shadow-blue-900/40 text-white font-semibold tracking-wide w-full sm:w-auto">
          Enroll for RHCSA / Training
        </button>
    
        {/* Dark Button */}
        <button className="px-6 py-3 bg-[#0F1623] border border-[#1F2937] hover:bg-[#111827] transition-all rounded-xl text-gray-200 font-semibold tracking-wide w-full sm:w-auto">
          View Courses
        </button>

  </div>

  {/* Stats Row */}
  <div className="flex flex-wrap justify-center lg:justify-start gap-6 sm:gap-10 lg:gap-12 mt-12">
    
    <div>
      <div className="text-3xl font-bold text-blue-400">99.9%</div>
      <div className="text-gray-400 text-sm mt-1">Uptime SLA</div>
    </div>

    <div>
      <div className="text-3xl font-bold text-red-400">500K+</div>
      <div className="text-gray-400 text-sm mt-1">Threats Blocked</div>
    </div>

    <div>
      <div className="text-3xl font-bold text-green-400">24/7</div>
      <div className="text-gray-400 text-sm mt-1">Monitoring</div>
    </div>

  </div>

</div>


      {/*  #1 with blue border */}
      <div className="relative w-full max-w-[550px] h-[380px] sm:h-[450px] md:h-[520px] lg:h-[560px] rounded-md flex items-center justify-center mx-auto">
        {/* Blue border = main container (1) */}
      <div className="absolute inset-0 pointer-events-none rounded-md"></div>


        {/* Orange box = child of 1 (2) */}
        <div className="absolute top-0 left-0 w-[280px] sm:w-[350px] md:w-[400px] lg:w-[450px] h-[260px] sm:h-[320px] md:h-[380px] lg:h-[420px] rounded-md flex items-center">
          <div className="cube pl-6 sm:pl-10 md:pl-16 lg:pl-20 pt-10 sm:pt-16 md:pt-24 lg:pt-29">
             <img 
               src="/public/cubepic.png" 
               className="w-full h-auto object-contain"
             />
           </div>
          {/* yellow box */}
          
           <div className="absolute top-0 left-0 h-32 w-32 sm:h-40 sm:w-40 md:h-48 md:w-48 lg:h-54 lg:w-54 flex items-center justify-start z-40">
            
            <div className="h-full w-24 sm:w-32 md:w-36 lg:w-42 animate-move-right flex items-center justify-center">
             <img src="/cloudepic.png" alt="Cloud and lock" className=" w-full h-full object-cover"/>
            </div>
           </div>
        </div>

        {/* Purple box  */}
        <div className="absolute left-0 bottom-0 w-24 sm:w-32 md:w-36 lg:w-40 h-32 sm:h-40 md:h-48 lg:h-53 flex items-end justify-center z-20 p-2">
          <div className="border-2 rounded-xl border-red-600 animate-move-up-down w-full h-24 sm:h-32 md:h-36 lg:h-40">
            <img src="/public/RHCSA.jpg" alt="Cloud and lock" className=" w-full h-full rounded-xl object-cover"/>
            </div>
        </div>

        {/* Pink box  */}
        <div className="absolute 
    right-2 sm:right-8 md:right-14 lg:right-20
    bottom-6 sm:bottom-10 md:bottom-14 lg:bottom-18
    w-[120px] sm:w-[135px] md:w-[145px] lg:w-[160px]
    h-[55px] sm:h-[65px] md:h-[75px] lg:h-[80px]
    bg-blue-950/60 border-2 border-blue-800
    rounded-lg flex items-center justify-center
    z-10 backdrop-blur-sm">

  <div className="flex flex-col items-center justify-center text-blue-500 text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] font-semibold">
    10M+
    <div className="text-white text-[8px] sm:text-[9px] md:text-[10px]">
      Events/Day
    </div>
  </div>

  <div className="text-gray-400 px-1 sm:px-2">|</div>

  <div className="flex flex-col items-center justify-center text-white text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] font-semibold">
    50ms
    <div className="text-white text-[8px] sm:text-[9px] md:text-[10px]">
      Response
    </div>
  </div>

</div>

        {/* Green box  */}
        <div className="
    absolute
    right-0 sm:right-3 md:right-8 lg:right-12
    top-0
    w-[140px] sm:w-[165px] md:w-[180px] lg:w-[190px]
    pt-[40px] sm:pt-[60px] md:pt-[90px] lg:pt-[110px]
    z-30">

  <div className="
      bg-blue-950/60
      border border-blue-800
      shadow-xl shadow-blue-900/40
      rounded-lg
      px-2 sm:px-3
      py-2
      flex items-center
      gap-2
      animate-move-down-up">

    <FontAwesomeIcon
      icon={faShield}
      className="text-green-400 text-sm sm:text-base md:text-lg flex-shrink-0"
    />

    <div className="leading-tight">
      <div className="text-[8px] sm:text-[9px] md:text-[10px] text-gray-400">
        Security Status
      </div>

      <div className="text-[9px] sm:text-[10px] md:text-[12px] font-semibold text-white">
        All System Protected
      </div>
    </div>

  </div>

</div>
      </div>
    </div>
  );
}
