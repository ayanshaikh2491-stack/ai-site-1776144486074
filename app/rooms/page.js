import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
export default function Page() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="h-full w-full bg-[#F7F5DC] pt-12"
    >
      <section className="container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24">
        <h1 className="text-4xl font-bold text-[#786C3B] mb-4">
          Luxury Rooms
        </h1>
        <p className="text-lg text-[#8B9467] mb-8">
          Experience the epitome of luxury in our exquisite rooms, designed to provide you with the ultimate retreat.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <Link href="/rooms/deluxe">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-lg shadow-lg p-4"
            >
              <Image
                src="/images/deluxe-room.jpg"
                alt="Deluxe Room"
                width={300}
                height={200}
                className="rounded-lg"
              />
              <h2 className="text-2xl font-bold text-[#786C3B] mt-4">
                Deluxe Room
              </h2>
              <p className="text-lg text-[#8B9467]">
                Our deluxe rooms offer the perfect blend of luxury and comfort.
              </p>
            </motion.div>
          </Link>
          <Link href="/rooms/suite">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-lg shadow-lg p-4"
            >
              <Image
                src="/images/suite.jpg"
                alt="Suite"
                width={300}
                height={200}
                className="rounded-lg"
              />
              <h2 className="text-2xl font-bold text-[#786C3B] mt-4">
                Suite
              </h2>
              <p className="text-lg text-[#8B9467]">
                Indulge in the ultimate luxury experience in our opulent suites.
              </p>
            </motion.div>
          </Link>
          <Link href="/rooms/presidential">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-lg shadow-lg p-4"
            >
              <Image
                src="/images/presidential-suite.jpg"
                alt="Presidential Suite"
                width={300}
                height={200}
                className="rounded-lg"
              />
              <h2 className="text-2xl font-bold text-[#786C3B] mt-4">
                Presidential Suite
              </h2>
              <p className="text-lg text-[#8B9467]">
                Experience the pinnacle of luxury in our presidential suite.
              </p>
            </motion.div>
          </Link>
        </div>
      </section>
    </motion.main>
  );
}