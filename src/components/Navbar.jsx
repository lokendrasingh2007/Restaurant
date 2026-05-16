"use client";
import { useState, useEffect } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import Image from "next/image";

const Navbar = ({
  logoUrl = "/FlavorHaven.png",
  restaurantName = "Flavor Haven",
  solidBg = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "#menu" },
    { name: "About", href: "#about" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];


  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled || solidBg
          ? "bg-white shadow-lg py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container-custom">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3">
            {!imageError ? (
              <Image
                src={logoUrl}
                alt={restaurantName}
                width={48}
                height={48}
                className="h-10 md:h-12 w-auto object-contain transition-transform duration-300 hover:scale-105"
                onError={() => setImageError(true)}
              />
            ) : (
              <span className="w-10 h-10 rounded-full bg-amber-600 flex items-center justify-center text-white font-bold text-lg">
                F
              </span>
            )}
            <span
              className={`text-xl md:text-2xl font-bold whitespace-nowrap ${
                scrolled || solidBg ? "text-amber-600" : "text-white"
              }`}
            >
              {restaurantName}
            </span>
          </Link>

          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`${
                  scrolled || solidBg
                    ? "text-gray-700 hover:text-amber-600"
                    : "text-white hover:text-amber-200"
                } font-medium transition-colors duration-200 text-base`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a
              href="#reservation"
              className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Reserve Table
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden focus:outline-none"
          >
            {isOpen ? (
              <XMarkIcon className="h-7 w-7 text-gray-800" />
            ) : (
              <Bars3Icon
                className={`h-7 w-7 ${
                  scrolled || solidBg ? "text-gray-800" : "text-white"
                }`}
              />
            )}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 bg-white rounded-lg shadow-xl p-6 animate-fade-in">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-gray-700 hover:text-amber-600 font-medium py-2 text-lg"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#reservation"
                onClick={() => setIsOpen(false)}
                className="bg-amber-600 hover:bg-amber-700 text-white text-center px-6 py-2 rounded-full font-semibold"
              >
                Reserve Table
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;