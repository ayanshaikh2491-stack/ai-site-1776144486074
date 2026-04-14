import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
export default function RoomCard({ room }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg shadow-md p-4 w-full md:w-1/2 xl:w-1/3"
    >
      <Link href={`/rooms/${room.id}`}>
        <a>
          <Image
            src={room.image}
            alt={room.name}
            width={400}
            height={250}
            className="w-full h-48 object-cover rounded-lg"
          />
          <h2 className="text-lg font-bold mt-4 text-#786C3B">{room.name}</h2>
          <p className="text-sm text-#8B9467">{room.description}</p>
          <p className="text-lg font-bold text-#786C3B mt-2">${room.price}/night</p>
        </a>
      </Link>
    </motion.div>
  );
}