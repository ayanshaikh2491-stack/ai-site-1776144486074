import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
export default function Testimonials() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="py-20 bg-[#F7F5DC] dark:bg-[#786C3B]"
    >
      <div className="container mx-auto p-4 md:p-6 lg:p-8">
        <h2 className="text-3xl font-bold text-[#786C3B] dark:text-[#F7F5DC] mb-4">
          What Our Guests Say
        </h2>
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col md:flex-row justify-center items-center gap-4"
        >
          <div className="bg-white dark:bg-[#8B9467] p-4 md:p-6 lg:p-8 rounded-lg shadow-lg">
            <Image
              src="/images/testimonial1.jpg"
              alt="Testimonial 1"
              width={100}
              height={100}
              className="rounded-full object-cover"
            />
            <p className="text-lg font-medium text-[#786C3B] dark:text-[#F7F5DC] mt-4">
              "The hotel was amazing, the staff were so friendly and helpful. The room was clean and comfortable."
            </p>
            <p className="text-sm font-light text-[#8B9467] mt-2">
              - John D.
            </p>
          </div>
          <div className="bg-white dark:bg-[#8B9467] p-4 md:p-6 lg:p-8 rounded-lg shadow-lg">
            <Image
              src="/images/testimonial2.jpg"
              alt="Testimonial 2"
              width={100}
              height={100}
              className="rounded-full object-cover"
            />
            <p className="text-lg font-medium text-[#786C3B] dark:text-[#F7F5DC] mt-4">
              "The hotel was in a great location, the breakfast was delicious and the staff were very friendly."
            </p>
            <p className="text-sm font-light text-[#8B9467] mt-2">
              - Emily W.
            </p>
          </div>
          <div className="bg-white dark:bg-[#8B9467] p-4 md:p-6 lg:p-8 rounded-lg shadow-lg">
            <Image
              src="/images/testimonial3.jpg"
              alt="Testimonial 3"
              width={100}
              height={100}
              className="rounded-full object-cover"
            />
            <p className="text-lg font-medium text-[#786C3B] dark:text-[#F7F5DC] mt-4">
              "The hotel was very clean and comfortable, the staff were very helpful and the location was great."
            </p>
            <p className="text-sm font-light text-[#8B9467] mt-2">
              - David L.
            </p>
          </div>
        </motion.div>
        <Link
          href="/testimonials"
          className="text-lg font-medium text-[#786C3B] dark:text-[#F7F5DC] mt-8"
        >
          Read More Testimonials
        </Link>
      </div>
    </motion.section>
  );
}