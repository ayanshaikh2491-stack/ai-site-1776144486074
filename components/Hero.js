"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="h-screen flex items-center justify-center"
    >
      <div className="container mx-auto p-4 md:p-6 lg:p-8 flex flex-col items-center justify-center">
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-9xl font-bold font-montserrat text-[#786C3B] leading-tight"
        >
          Luxury Hotel Experience
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-lg md:text-xl lg:text-2xl font-merriweather text-[#F7F5DC] leading-relaxed mt-4 md:mt-6 lg:mt-8"
        >
          Indulge in the finest accommodations and unparalleled service
        </motion.p>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex justify-center mt-4 md:mt-6 lg:mt-8"
        >
          <Link
            href="/rooms"
            className="bg-[#786C3B] hover:bg-[#8B9467] text-[#F7F5DC] font-bold font-montserrat py-2 px-4 rounded-lg flex items-center"
          >
            Explore Rooms
            <ArrowRight size={20} className="ml-2" />
          </Link>
        </motion.div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-8 md:mt-10 lg:mt-12"
        >
          <Image
            src="/hero-image.jpg"
            alt="Luxury Hotel"
            width={1200}
            height={600}
            className="object-cover rounded-lg"
          />
        </motion.div>
      </div>
    </motion.section>
  );
}