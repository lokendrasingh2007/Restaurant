import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/">
              <div className="flex items-center cursor-pointer gap-2">
                <Image src="/FlavorHaven.png" alt="Flavor Haven Logo" width={48} height={48} className="h-12 w-auto" />
                <h2 className="text-2xl font-bold text-amber-600">Flavor Haven</h2>
              </div>
            </Link>
            <p className="text-gray-400">
              Where culinary artistry meets warm hospitality. Creating unforgettable dining experiences since 2015.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-500 font-bold hover:text-amber-600 transition-colors">Home</Link></li>
              <li><Link href="#menu" className="text-gray-500 font-bold hover:text-amber-600 transition-colors">Menu</Link></li>
              <li><Link href="#about" className="text-gray-500 font-bold hover:text-amber-600 transition-colors">About</Link></li>
              <li><Link href="#contact" className="text-gray-500 font-bold hover:text-amber-600 transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-3">
                <FaLocationDot className="text-amber-600 w-5 h-5" />
                <span>123 Gourmet Street, NY</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-amber-600 w-5 h-5" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <MdEmail className="text-amber-600 w-5 h-5" />
                <span>hello@flavorhaven.com</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4 mb-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookSquare className="text-amber-500 hover:text-amber-700 transition-colors duration-300 text-2xl" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaSquareInstagram className="text-amber-500 hover:text-amber-700 transition-colors duration-300 text-2xl" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <FaSquareXTwitter className="text-amber-500 hover:text-amber-700 transition-colors duration-300 text-2xl" />
              </a>
            </div>
            <p className="text-gray-400 text-sm"><span className="texr-">Subscribe</span> for exclusive offers.</p>
          </div>


        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Flavor Haven. All rights reserved. Crafted with ❤️ for food lovers.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;