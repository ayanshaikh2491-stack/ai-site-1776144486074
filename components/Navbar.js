"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-10 bg-[#F7F5DC] py-4"
    >
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold font-montserrat text-[#786C3B]">
          Luxury Hotel
        </Link>
        <ul className="flex items-center space-x-8">
          <li>
            <Link href="/about" className="text-lg font-merriweather text-[#786C3B] hover:text-[#8B9467]">
              About
            </Link>
          </li>
          <li>
            <Link href="/rooms" className="text-lg font-merriweather text-[#786C3B] hover:text-[#8B9467]">
              Rooms
            </Link>
          </li>
          <li>
            <Link href="/contact" className="text-lg font-merriweather text-[#786C3B] hover:text-[#8B9467]">
              Contact
            </Link>
          </li>
          <li>
            <Link href="/book-now" className="bg-[#786C3B] py-2 px-4 text-lg font-merriweather text-[#F7F5DC] hover:bg-[#8B9467] flex items-center space-x-2">
              Book Now <ArrowRight size={16} />
            </Link>
          </li>
        </ul>
      </div>
    </motion.nav>
  );
}