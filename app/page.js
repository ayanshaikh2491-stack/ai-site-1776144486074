import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
export default function Page() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="h-screen w-screen flex flex-col justify-center items-center bg-[#F7F5DC]"
    >
      <div className="container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24">
        <motion.h1
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl font-bold font-montserrat text-[#786C3B] text-center"
        >
          Luxury Hotel Experience
        </motion.h1>
        <motion.p
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-lg font-merriweather text-[#8B9467] text-center mt-4"
        >
          Indulge in the finest accommodations and unparalleled service
        </motion.p>
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col md:flex-row justify-center items-center mt-8"
        >
          <Link href="/rooms">
            <motion.a
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
              className="bg-[#786C3B] hover:bg-[#8B9467] text-[#F7F5DC] font-bold font-montserrat py-2 px-4 rounded-lg mx-2"
            >
              Explore Rooms
            </motion.a>
          </Link>
          <Link href="/about">
            <motion.a
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
              className="bg-[#786C3B] hover:bg-[#8B9467] text-[#F7F5DC] font-bold font-montserrat py-2 px-4 rounded-lg mx-2"
            >
              About Us
            </motion.a>
          </Link>
        </motion.div>
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-12"
        >
          <Image
            src="/hero-image.jpg"
            alt="Luxury Hotel"
            width={1200}
            height={600}
            className="rounded-lg object-cover"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}