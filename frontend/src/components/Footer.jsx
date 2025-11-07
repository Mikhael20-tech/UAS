import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-700 border-t border-gray-200 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-10 text-sm">
        
        {/* Kolom 1 - Logo + Deskripsi */}
        <div>
          <Link to="/">
            <img
              src="/logo.png"
              className="w-28 mb-4 cursor-pointer"
              alt="Trendify"
            />
          </Link>
          <p className="text-gray-500 leading-relaxed text-xs md:text-sm">
            Web ini dibuat untuk memfasilitasi kebutuhan sport wear Fakultas FIKK
            Universitas Negeri Surabaya, berafiliasi dengan sport wear lokal untuk
            memenuhi kebutuhan olahraga mulai dari sepatu dan lain-lain.
          </p>

          {/* Ikon Sosial Media */}
          <div className="flex items-center gap-3 mt-5">
            {[
              { icon: "/facebook.svg", alt: "Facebook", url: "https://facebook.com" },
              { icon: "/instagram.svg", alt: "Instagram", url: "https://instagram.com" },
              { icon: "/x.svg", alt: "X", url: "https://x.com" },
            ].map((item) => (
              <a
                key={item.alt}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition"
              >
                <img src={item.icon} alt={item.alt} className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Kolom 2 - Menu Company */}
        <div>
          <p className="mb-4 text-base font-semibold text-gray-800">Company</p>
          <ul className="flex flex-col gap-2 text-gray-600 text-sm">
            <Link to="/"><li>Home</li></Link>
            <Link to="/about"><li>About Us</li></Link>
            <Link to="/about"><li>Delivery</li></Link>
            <Link to="/about"><li>Privacy & Policy</li></Link>
          </ul>
        </div>

        {/* Kolom 3 - Kontak */}
        <div>
          <p className="mb-4 text-base font-semibold text-gray-800">Contact</p>
          <ul className="text-gray-600 text-sm">
            <li>+11-558-669-447</li>
            <li>contact.trendify@info.com</li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-200">
        <p className="py-4 text-center text-xs text-gray-500">
          © 2024 Trendify. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
