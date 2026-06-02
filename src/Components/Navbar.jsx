import React, { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white">
      <nav className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* left: logos */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">

            <a href="#" className="flex items-center gap-2 sm:gap-3">
              <img
                src="/public/HawkStack.png"
                alt="HawkStack"
                className="h-7 sm:h-8 w-auto bg-white rounded-[3px] shrink-0"
              />

              <div className="bg-white h-7 sm:h-8 w-[90px] sm:w-[111.24px] py-[4px] pl-[3px] rounded-[3px] shrink-0">
                <img
                  src="/public/RedHat.png"
                  alt="RedHat"
                  className="h-5 sm:h-6 w-auto bg-white"
                />
              </div>
            </a>

            {/* desktop nav */}
            <div className="hidden md:flex md:ml-6 lg:ml-8 md:space-x-4 lg:space-x-6">
              <a
                href="#"
                className="inline-flex items-center px-1 pt-1 text-sm font-medium hover:opacity-90 whitespace-nowrap"
              >
                Home
              </a>

              <a
                href="#"
                className="inline-flex items-center px-1 pt-1 text-sm font-medium hover:opacity-90 whitespace-nowrap"
              >
                HawkStack's Approach
              </a>

              <a
                href="#"
                className="inline-flex items-center px-1 pt-1 text-sm font-medium hover:opacity-90 whitespace-nowrap"
              >
                Red Hat Services
              </a>

              <a
                href="#"
                className="inline-flex items-center px-1 pt-1 text-sm font-medium hover:opacity-90 whitespace-nowrap"
              >
                RHCSA Certification
              </a>
            </div>
          </div>

          {/* right side */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* desktop buttons */}
            <a
              href="#contact"
              className="
              hidden md:inline-flex
              px-4 py-2
              rounded-[33554400px]
              border border-white/20
              hover:border-red-700
              transition-colors
              whitespace-nowrap
            "
            >
              Contact
            </a>

            <a
              href="#talk"
              className="
              hidden md:inline-flex
              px-5 py-2
              rounded-full
              bg-blue-600
              transition-all
              duration-300
              font-medium
              hover:scale-105
              whitespace-nowrap
            "
            >
              Talk to Learning Team
            </a>

            {/* mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-label="Toggle navigation"
                className="
                inline-flex
                items-center
                justify-center
                p-2
                rounded-md
                focus:outline-none
                focus:ring-2
                focus:ring-white/30
                "
              >
                <svg
                  className={`h-6 w-6 transition-transform ${
                    open ? 'rotate-90' : ''
                  }`}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {open ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* mobile menu */}
      <div className={`md:hidden ${open ? 'block' : 'hidden'}`}>
        <div className="px-3 pt-2 pb-4 space-y-1 bg-gradient-to-b from-black/60 to-black/40">

          <a
            href="#"
            className="block px-3 py-2 rounded-md text-base font-medium"
          >
            Home
          </a>

          <a
            href="#"
            className="block px-3 py-2 rounded-md text-base font-medium"
          >
            HawkStack's Approach
          </a>

          <a
            href="#"
            className="block px-3 py-2 rounded-md text-base font-medium"
          >
            Red Hat Services
          </a>

          <a
            href="#"
            className="block px-3 py-2 rounded-md text-base font-medium"
          >
            RHCSA Certification
          </a>

          <div className="mt-3 border-t border-white/10 pt-4 flex flex-col gap-3">

            <a
              href="#contact"
              className="
              w-full
              text-center
              px-4 py-2
              rounded-full
              border border-white/20
              hover:border-blue-400
              transition-colors
              "
            >
              Contact
            </a>

            <a
              href="#talk"
              className="
              w-full
              text-center
              px-4 py-2
              rounded-full
              bg-blue-600
              hover:bg-blue-500
              text-sm
              font-medium
              transition-all
              "
            >
              Talk to Learning Team
            </a>

          </div>
        </div>
      </div>
    </header>
  )
}