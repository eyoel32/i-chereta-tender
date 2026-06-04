import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="w-full border-b border-slate-200 bg-white px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
      <Link to="/" className="flex flex-col leading-tight">
        <span className="text-xl font-bold text-violet-700">iChereta</span>
        <span className="text-xs text-violet-600">By HahuCloud</span>
      </Link>

      <nav>
        <ul className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm sm:text-base text-violet-700">
          <li>
            <Link className="hover:text-violet-900 transition-colors" to="/tenders">
              Tenders
            </Link>
          </li>
          <li>
            <Link className="hover:text-violet-900 transition-colors" to="/pricing">
              Pricing
            </Link>
          </li>
          <li>
            <Link className="hover:text-violet-900 transition-colors" to="/faq">
              FAQ
            </Link>
          </li>
          <li>
            <Link className="hover:text-violet-900 transition-colors" to="/signup">
              Signup
            </Link>
          </li>
          <li>
            <Link
              className="inline-block rounded-lg bg-violet-700 px-4 py-2 text-white font-medium hover:bg-violet-800 transition-colors"
              to="/login"
            >
              Log In
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
