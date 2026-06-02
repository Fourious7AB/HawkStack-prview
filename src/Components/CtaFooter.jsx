import '../index.css';

export default function CTAFooter() {
  return (
    <div className="min-h-screen bg-[#060606] text-white flex flex-col items-center justify-between overflow-hidden">
      
      {/* CTA SECTION */}
      <section className="w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28 text-center">
        
        <div className="mb-8">
          <span className="inline-block bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] rounded-full px-4 sm:px-6 py-2 text-xs sm:text-sm text-[#9aa0ff]">
            Ready to Get Started?
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-6">
          Secure Your Cloud Infrastructure
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-800 via-purple-400 to-red-600">
            Today
          </span>
        </h1>

        <p className="text-gray-300 max-w-2xl mx-auto mb-10 sm:mb-12 text-sm sm:text-base px-2">
          Join industry leaders in building secure, AI-powered cloud
          infrastructure
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          
          {/* Primary Button */}
          <button className="cta-btn group w-full sm:w-auto">
            <span>Start Free Trial</span>

            <svg
              className="inline-block ml-3 transition-transform group-hover:translate-x-2"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <path
                d="M5 12h14M13 5l6 7-6 7"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Secondary Button */}
          <button className="w-full sm:w-auto px-6 py-3 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)] hover:bg-[rgba(255,255,255,0.03)] transition">
            <svg
              className="inline-block mr-2 align-middle"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <path
                d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M21 6v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Contact Sales
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full bg-[#040404] border-t border-t-[rgba(255,255,255,0.02)]">
        
        {/* Footer Top */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-start gap-3 mb-4">
              
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-icon flex-shrink-0">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden
                >
                  <path
                    d="M12 2L20 7v5c0 5-4 9-8 10-4-1-8-5-8-10V7l8-5z"
                    stroke="white"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div>
                <h3 className="text-xl font-semibold">HawkStack</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Enterprise AI & Cloud Security
                  <br />
                  Solutions for modern businesses
                </p>
              </div>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Product</h4>
            <ul className="space-y-3 text-gray-400">
              <li>Features</li>
              <li>Pricing</li>
              <li>Documentation</li>
              <li>API Reference</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-3 text-gray-400">
              <li>About Us</li>
              <li>Careers</li>
              <li>Blog</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Legal</h4>
            <ul className="space-y-3 text-gray-400">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Security</li>
              <li>Compliance</li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          
          <div className="text-gray-400 text-sm">
            © 2024 HawkStack × RedHat. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            
            {/* LinkedIn */}
            <a
              className="p-2 rounded-full hover:stroke-blue-500 transition"
              href="#"
              aria-label="LinkedIn"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(255,255,255,0.5)"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v6h-4v-6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v6h-4v-12h4v1.5" />
              </svg>
            </a>

            {/* Twitter */}
            <a
              className="p-2 rounded-full hover:stroke-blue-500 transition"
              href="#"
              aria-label="Twitter"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(255,255,255,0.5)"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.43 1s-2 .5-3.5 1A4.48 4.48 0 0 0 12 6v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5A4.5 4.5 0 0 0 23 3z" />
              </svg>
            </a>

            {/* GitHub */}
            <a
              className="p-2 rounded-full hover:stroke-blue-500 transition"
              href="#"
              aria-label="GitHub"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(255,255,255,0.5)"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12a10 10 0 0 0 6.84 9.49c.5.09.68-.22.68-.48v-1.69c-2.78.61-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1.01.07 1.54 1.05 1.54 1.05.9 1.54 2.36 1.1 2.93.84.09-.65.35-1.1.63-1.35-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85.004 1.71.115 2.51.338 1.9-1.29 2.74-1.02 2.74-1.02.55 1.4.2 2.44.1 2.7.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.32.69.95.69 1.92v2.85c0 .27.18.58.69.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10z" />
              </svg>
            </a>

          </div>
        </div>
      </footer>
    </div>
  );
}