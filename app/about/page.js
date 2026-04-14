import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center h-screen"
    >
      <div className="container mx-auto p-4 pt-6 md:p-6 lg:px-24 xl:px-48">
        <div className="flex flex-col items-center justify-center mb-12">
          <h1 className="text-4xl font-bold font-montserrat text-[#786C3B] mb-4">
            About Us
          </h1>
          <p className="text-lg font-merriweather text-[#F7F5DC] text-center">
            Welcome to our luxury hotel, where elegance and refinement come together to create an unforgettable experience.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 mb-12">
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            className="bg-[#F7F5DC] p-4 rounded-lg shadow-md"
          >
            <Image
              src="/images/about1.jpg"
              alt="About Image 1"
              width={400}
              height={250}
              className="rounded-lg"
            />
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            className="bg-[#F7F5DC] p-4 rounded-lg shadow-md"
          >
            <Image
              src="/images/about2.jpg"
              alt="About Image 2"
              width={400}
              height={250}
              className="rounded-lg"
            />
          </motion.div>
        </div>
        <div className="flex flex-col items-center justify-center mb-12">
          <Link href="/contact">
            <a className="bg-[#786C3B] text-[#F7F5DC] py-2 px-4 rounded-lg hover:scale-105 transition duration-200">
              Get in Touch
            </a>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}