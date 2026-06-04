import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import FAQ from './FAQ';
import { FaFacebook, FaLinkedinIn, FaTiktok, FaTwitter, FaInstagram, FaChevronRight } from 'react-icons/fa';
import { FaTelegram } from 'react-icons/fa6';

const HERO_FEATURES = [
  'Daily email alert',
  '4 Language',
  'Daily Telegram Notification',
  'From All Over Ethiopia',
  'Daily SMS Alert',
  'Unlimited Tender Access',
];

const COMPANIES = [
  { id: 1,    name: 'Commercial Bank Of Ethiopia', logo: 'https://api.ichereta.com/storage/SZMtp9PRz65sYnVlLn2B79lid1d6Z5-metaY2JlLmpwZWc=-.jpg',                                             openTenders: 56 },
  { id: 3,    name: 'Ethio Telecom',               logo: 'https://api.ichereta.com/storage/YMzeC5jXgFqxB1PUNu54hlarfq06MN-metaZXRoaW8ucG5n-.png',                                             openTenders: 27 },
  { id: 102,  name: 'Dashin Bank S.c',             logo: 'https://api.ichereta.com/storage/wOTsZjJzSe6xwaMbfsePUfVcjpnp80-metaZGFzaGVuc2MuanBlZw==-.jpg',                                     openTenders: 61 },
  { id: 163,  name: 'Awash Bank Share Company',    logo: 'https://api.ichereta.com/storage/D169fs5XOTUEBNvS2b22AhaTXr3mIB-metaZG93bmxvYWQuanBlZw==-.jpg',                                     openTenders: 55 },
  { id: 463,  name: 'Bank of Abyssinia S.C.',      logo: 'https://api.ichereta.com/storage/TlqQU2NXJpin1RljDSAR6S6hMFWM7w-metaU2NyZWVuc2hvdCBhdCBKdWwgMjIgMTItMjQtMDAgKDEpLnBuZw==-.png', openTenders: 30 },
  { id: 1296, name: 'Zemen Bank S.C.',             logo: 'https://api.ichereta.com/storage/gdSE5fPy7KiqERoL7auuaf5DLApHE0-metabG9nbzJ4LnBuZw==-.png',                                         openTenders: 15 },
  { id: 2786, name: 'Hibret Bank S.C.',            logo: 'https://api.ichereta.com/storage/01J0WY3BW89F682G1KE61A8YBD.jpg',                                                                    openTenders: 13 },
];

const PLAN_FEATURES = [
  'Unlimited Tender access',
  'Daily Email alert',
  'Daily SMS alert',
  'Daily Telegram Notification',
  'Save Tenders',
  '4 Languages',
  'From All Over Ethiopia',
  'Support Service 24/7',
];

const PRICING_PLANS = [
  { label: '6 Months', price: '1,480 birr', featured: false },
  { label: '1 year',   price: '2,360 birr', featured: true, badge: 'Buy Yearly and Save 60%' },
  { label: '3 Months', price: '980 birr',   featured: false },
];

const iconClass = 'w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6';

const SOCIAL_LINKS = [
  { href: 'https://www.facebook.com/iChereta/',        label: 'Facebook',  icon: FaFacebook   },
  { href: 'https://t.me/iChereta',                     label: 'Telegram',  icon: FaTelegram   },
  { href: 'https://instagram.com/iChereta_',           label: 'Instagram', icon: FaInstagram  },
  { href: 'https://www.tiktok.com/@ichereta',          label: 'TikTok',    icon: FaTiktok     },
  { href: 'https://twitter.com/@iChereta',             label: 'Twitter',   icon: FaTwitter    },
  { href: 'https://www.linkedin.com/company/iChereta', label: 'LinkedIn',  icon: FaLinkedinIn },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function FeatureItem({ text }) {
  return (
    <div className="flex items-center">
      <img className="w-4 mr-2" src="download.png" alt="checked" />
      <span>{text}</span>
    </div>
  );
}

function CompanyCard({ id, name, logo, openTenders }) {
  return (
    <Link to={`/company/${id}`} className="shrink-0">
      <div className="w-[250px] h-[200px] flex flex-col items-center shadow-md shadow-[#6D28D9]/10 rounded-md border border-[#6D28D9]/10">
        <div className="flex flex-grow justify-center items-center">
          <div className="flex flex-col flex-grow items-center justify-center w-32 h-20 md:h-16 md:w-40">
            <img className="w-full h-full object-contain" src={logo} alt={`${name} logo`} />
          </div>
        </div>
        <div className="flex flex-col w-full">
          <div className="flex flex-col text-center mb-1">
            <span className="font-semibold text-gray-800">{name}</span>
            <span className="text-[10px] text-gray-500">Addis Abeba</span>
          </div>
          <div className="bg-[#f0f7e6] text-center text-green-600 font-bold py-1.5 w-full">
            <span>{openTenders} Open Tender</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

function PricingCard({ label, price, featured, badge }) {
  return (
    <div className={`flex flex-col w-full max-w-[400px] md:w-full md:max-w-full lg:w-[370px] pb-8 md:pb-12 border border-[#6D28D9]/30 bg-white hover:bg-blue-50/5 transition-colors duration-100 text-center space-y-3 rounded-md shadow-md overflow-hidden ${featured ? 'lg:scale-110' : ''}`}>
      {badge && (
        <div className="bg-[#6D28D9] text-white font-semibold py-4 text-center">{badge}</div>
      )}
      <div className={`flex flex-col md:flex-row lg:flex-col px-10 space-y-5 md:space-y-0 lg:space-y-8 ${badge ? 'pt-5 lg:pt-0' : 'pt-8'}`}>
        <div className="w-full md:w-1/3 lg:w-full md:bg-blue-50/50 lg:bg-transparent md:p-3 lg:p-0 rounded flex flex-col justify-center md:mr-5 lg:mr-0 space-y-5 lg:space-y-7">
          <div className="flex flex-col items-center w-full md:space-y-1">
            <span className="text-xl md:text-2xl font-semibold mt-2 text-gray-700">{label}</span>
            <span className="text-2xl md:text-3xl font-semibold text-gray-800">{price}</span>
          </div>
          <Link to="/Signup">
            <button className={`py-2 w-full transition-colors duration-200 ${featured ? 'bg-green-600 text-white hover:bg-green-700' : 'border border-green-600 rounded text-green-600 hover:bg-green-600 hover:text-white'}`}>
              Get Started
            </button>
          </Link>
        </div>
        <div className="space-y-3 md:space-y-0 lg:space-y-3 text-sm md:flex md:items-center lg:flex-col md:justify-between lg:items-start md:w-2/3 lg:w-full">
          <div className="space-y-3">
            {PLAN_FEATURES.map((feature) => (
              <FeatureItem key={feature} text={feature} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SocialButton({ href, label, icon: Icon }) {
  return (
    <Link target="_blank" rel="noopener noreferrer" to={href}>
      <div className="rounded-md bg-white/70 p-2" aria-label={label}>
        <Icon className={iconClass} color="#4a3594" />
      </div>
    </Link>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

const CARD_WIDTH = 270; // matches CompanyCard w-[250px] + gap

function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const trackRef = useRef(null);

  // Recalculate how many cards are visible whenever the container resizes
  useEffect(() => {
    const updateVisible = () => {
      if (trackRef.current) {
        const containerWidth = trackRef.current.offsetWidth;
        setVisibleCount(Math.max(1, Math.floor(containerWidth / CARD_WIDTH)));
      }
    };
    updateVisible();
    window.addEventListener('resize', updateVisible);
    return () => window.removeEventListener('resize', updateVisible);
  }, []);

  const maxIndex = Math.max(0, COMPANIES.length - visibleCount);
  const handlePrev = () => setCurrentIndex((prev) => Math.max(prev - 1, 0));
  const handleNext = () => setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));

  return (
    <div className="w-full flex flex-col items-center">

      {/* Hero */}
      <div className="w-full flex justify-center bg-blue-50/30">
        <div className="w-[90%] max-w-[1500px]">
          <div className="w-full grid grid-cols-1 md:grid-cols-2">

            {/* Hero text */}
            <div className="text-[#6D28D9] my-12 lg:my-16">
              <span className="text-3xl sm:text-4xl md:text-3xl lg:text-5xl xl:text-6xl font-semibold">
                Fast and Convenient
                <br />
                Tender Alert Service
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2 my-12 md:my-6 lg:my-12 gap-y-2">
                {HERO_FEATURES.map((feature) => (
                  <FeatureItem key={feature} text={feature} />
                ))}
              </div>

              <div>
                <Link to="/Signup">
                  <button className="w-32 sm:w-40 lg:w-48 py-2 md:py-2.5 text-sm sm:text-base cursor-pointer md:text-lg border border-[#6D28D9] bg-[#6D28D9] hover:bg-[#6D28D9]/90 text-white rounded mr-3 md:mr-5">
                    Create Account
                  </button>
                </Link>
                <Link to="/Login">
                  <button className="w-24 sm:w-32 py-2 md:py-2.5 cursor-pointer border border-[#6D28D9] text-[#6D28D9] rounded text-sm sm:text-base md:text-lg hover:bg-transparent bg-white">
                    Login
                  </button>
                </Link>
              </div>

              <div className="flex flex-col items-center w-52 mt-6">
                <img className="w-11 -rotate-90" src="download 1.png" alt="a zigzag arrow" />
                <span className="text-xs text-center">
                  Unlimited Tender Access
                  <br />
                  Starting From <span className="font-semibold">980 birr</span> / 3 months
                </span>
              </div>
            </div>

            {/* Hero image */}
            <div className="hidden md:inline">
              <div className="w-full h-full overflow-hidden flex items-end">
                <img className="w-full object-contain" src="headerImg.png" alt="a person with glasses" />
              </div>
            </div>
          </div>

          {/* Companies section */}
          <div className="flex flex-col items-center mt-16 sm:mt-20 md:mt-24 mb-4 space-y-1 sm:space-y-3 text-gray-800">
            <span className="text-[5vw] sm:text-3xl md:text-4xl font-medium">
              Tenders from Popular
              <span className="text-[#6D28D9]"> Companies.</span>
            </span>
            <span className="text-[3vw] sm:text-sm">THESE ARE SOME OF THE POPULAR COMPANIES</span>
          </div>

          {/* ── CAROUSEL ── */}
        <div className="flex items-center gap-2 sm:gap-3">
  {/* Prev button */}
  <button
    aria-label="Previous"
    onClick={handlePrev}
    disabled={currentIndex === 0}
    className="shrink-0 disabled:opacity-30"
  >
    <FaChevronRight className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-gray-500 cursor-pointer rotate-180" />
  </button>

  {/* Track */}
  <div ref={trackRef} className="flex-1 min-w-0 overflow-hidden">
    <div
      className="flex gap-15 py-4 transition-transform duration-300"
      style={{ transform: `translateX(-${currentIndex * CARD_WIDTH}px)` }}
    >
      {COMPANIES.map((company) => (
        <div key={company.id} className="shrink-0">
          <CompanyCard {...company} />
        </div>
      ))}
    </div>
  </div>

  {/* Next button */}
  <button
    aria-label="Next"
    onClick={handleNext}
    disabled={currentIndex >= maxIndex}
    className="shrink-0 disabled:opacity-30"
  >
    <FaChevronRight className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-gray-500 cursor-pointer" />
  </button>
</div>

          {/* Pricing section */}
          <div className="w-full flex flex-col items-center">
            <div className="flex flex-col items-center mt-4 mb-12 space-y-1 sm:space-y-3 text-gray-800">
              <span className="text-[5vw] sm:text-3xl md:text-4xl font-medium">
                Simple & StraightForward
                <span className="text-[#6D28D9]"> Pricing.</span>
              </span>
              <span className="text-[3vw] sm:text-sm">All Price Include 15% VAT</span>
            </div>

            <div className="w-[90%] max-w-[1500px] flex flex-col md:flex-row gap-8 justify-center items-stretch">
              {PRICING_PLANS.map((plan) => (
                <PricingCard key={plan.label} {...plan} />
              ))}
            </div>

            {/* CTA Banner */}
            <div className="w-full flex items-center justify-center h-60 bg-[#6D28D9] my-12 md:my-24 lg:my-40">
              <div className="w-[90%] max-w-[1500px] flex items-center justify-center lg:justify-between relative">
                <img className="hidden lg:inline lg:left-24 xl:left-32 lg:w-80" src="girl.png" alt="girl sitting with a laptop" />
                <div className="flex flex-grow justify-center bg-gradient-to-r from-transparent to-black/5 py-5 rounded-md sm:rounded-xl lg:rounded-full">
                  <div className="flex flex-col text-white items-center space-y-3 sm:space-y-4">
                    <span className="text-[7vw] sm:text-5xl font-bold">ሁሉንም ጨረታ በአንድ ቦታ!</span>
                    <span className="text-[4vw] sm:text-2xl font-semibold">ከመላው ኢትዮጵያ በአንድ ቦታ።</span>
                    <Link to="/Signup">
                      <button className="bg-[#ebba5c] hover:bg-yellow-600/80 transition-colors duration-200 py-3 w-52 rounded font-semibold">
                        Subscribe Now
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <h1 className="text-center text-[5vw] sm:text-3xl md:text-4xl lg:text-[42px] font-medium mt-5 md:mt-0 mb-16 md:mb-20 lg:mb-24">
              Frequently Asked
              <span className="text-[#6D28D9]"> Questions.</span>
            </h1>
            <FAQ />

            {/* Bottom CTA */}
            <div className="w-[90%] max-w-[1500px] z-10 md:h-[250px] h-full rounded-md relative flex flex-col md:flex-row items-center -mb-24 my-12 overflow-hidden">
              <div className="w-full h-full md:w-1/2 bg-slate-100 md:px-8 lg:px-12 xl:px-24 flex items-center justify-center md:justify-start py-4 sm:py-6 md:py-0">
                <span className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-bold text-[#29204e] text-center md:text-left">
                  Grow Your Bussines
                  <br />
                  With <span className="text-[#6D28D9] ml-2">iChereta.</span>
                </span>
              </div>
              <div className="flex flex-col items-center justify-center space-y-3 bg-[#f9f8fd] w-full md:w-1/2 h-full py-4 sm:py-6 md:py-0">
                <Link to="/Signup">
                  <button className="bg-[#ebba5c] hover:bg-yellow-600/70 transition-colors duration-200 py-3 w-52 rounded font-semibold text-white my-4">
                    Sign Up Now
                  </button>
                </Link>
                <div className="flex flex-col items-center text-[#29204e] font-bold">
                  <span>Got Questions?</span>
                  <span>Call Us 0955305555</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="w-full flex justify-center pt-32 pb-12 bg-gradient-to-r from-[#6D28D9] via-[#4a3594] to-[#2f2063] text-white/60">
        <div className="w-[90%] max-w-[1500px] flex flex-col items-center space-y-7">
          <img src="/static/media/logowhite.d1fba78….svg" alt="iChereta logo" className="w-24 sm:w-32 opacity-50" />
          <div className="flex flex-col items-center font-bold text-sm">
            <span>© 2023 - 2026 — iChereta™</span>
            <span>By HahuCloud Technologies PLC</span>
          </div>
          <div className="flex justify-center space-x-4 sm:space-x-5 md:space-x-6">
            {SOCIAL_LINKS.map(({ href, label, icon }) => (
              <SocialButton key={label} href={href} label={label} icon={icon} />
            ))}
          </div>
          <div className="flex space-x-3 sm:space-x-5 md:space-x-7 text-[3.2vw] sm:text-sm md:text-lg text-center">
            <Link className="min-w-max" to="/about">About Us.</Link>
            <Link className="min-w-max" to="/privacy">Privacy Policy.</Link>
            <Link className="min-w-max" to="/refund">Refund Policy.</Link>
            <Link className="min-w-max" to="/TOS">Terms of Services.</Link>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;
