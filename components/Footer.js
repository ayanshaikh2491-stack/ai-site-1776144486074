import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-[#786C3B] text-[#F7F5DC] py-12"
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <Link href="/" className="text-2xl font-bold font-montserrat">
            Luxury Hotel
          </Link>
          <nav className="mt-4 md:mt-0">
            <ul className="flex flex-wrap justify-center md:justify-end mb-0">
              <li className="mr-4 md:mr-6">
                <Link href="/about" className="text-lg font-merriweather">
                  About
                </Link>
              </li>
              <li className="mr-4 md:mr-6">
                <Link href="/contact" className="text-lg font-merriweather">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/rooms" className="text-lg font-merriweather">
                  Rooms
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="text-center text-lg font-merriweather">
          &copy; 2024 Luxury Hotel. All rights reserved.
        </div>
      </div>
    </motion.footer>
  );
}