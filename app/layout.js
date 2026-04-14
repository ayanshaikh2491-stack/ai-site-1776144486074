import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
export default function Layout({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col"
    >
      <header className="bg-[#786C3B] text-[#F7F5DC] py-4">
        <nav className="container mx-auto flex justify-between items-center">
          <Link href="/" className="text-lg font-bold">
            Luxury Hotel
          </Link>
          <ul className="flex items-center space-x-4">
            <li>
              <Link href="/about" className="text-sm">
                About
              </Link>
            </li>
            <li>
              <Link href="/rooms" className="text-sm">
                Rooms
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-sm">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="bg-[#786C3B] text-[#F7F5DC] py-4 text-center">
        <p>&copy; 2024 Luxury Hotel</p>
      </footer>
    </motion.div>
  );
}