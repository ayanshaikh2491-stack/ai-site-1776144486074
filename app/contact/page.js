import { motion } from 'framer-motion';
import { Link } from 'next/link';
import { EnvelopeSimple } from 'lucide-react';
export default function Page() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center h-screen"
    >
      <h1 className="text-5xl font-bold font-montserrat text-[#786C3B] mb-4">
        Get in Touch
      </h1>
      <p className="text-lg font-merriweather text-[#F7F5DC] text-center mb-8">
        We would love to hear from you. Please fill out the form below or contact us directly.
      </p>
      <form className="flex flex-col items-center justify-center w-full max-w-md">
        <input
          type="text"
          placeholder="Name"
          className="w-full p-4 mb-4 border border-[#8B9467] rounded-lg focus:outline-none focus:ring-[#8B9467]"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full p-4 mb-4 border border-[#8B9467] rounded-lg focus:outline-none focus:ring-[#8B9467]"
        />
        <textarea
          placeholder="Message"
          className="w-full p-4 mb-4 border border-[#8B9467] rounded-lg focus:outline-none focus:ring-[#8B9467]"
        />
        <button
          type="submit"
          className="w-full p-4 mb-4 bg-[#786C3B] text-[#F7F5DC] font-bold font-montserrat rounded-lg hover:scale-105 transition duration-200"
        >
          Send Message
        </button>
      </form>
      <div className="flex flex-col items-center justify-center mt-8">
        <Link href="mailto:info@example.com" className="flex items-center">
          <EnvelopeSimple size={24} className="text-[#8B9467] mr-2" />
          <span className="text-lg font-merriweather text-[#F7F5DC]">
            info@example.com
          </span>
        </Link>
        <Link
          href="tel:1234567890"
          className="flex items-center mt-4 text-lg font-merriweather text-[#F7F5DC]"
        >
          123-456-7890
        </Link>
      </div>
    </motion.div>
  );
}