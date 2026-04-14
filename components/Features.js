import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react-native';
import Image from 'next/image';
export default function Features() {
  const features = [
    {
      id: 1,
      title: 'Feature 1',
      description: 'Description for feature 1',
      icon: '/icons/feature1.png',
    },
    {
      id: 2,
      title: 'Feature 2',
      description: 'Description for feature 2',
      icon: '/icons/feature2.png',
    },
    {
      id: 3,
      title: 'Feature 3',
      description: 'Description for feature 3',
      icon: '/icons/feature3.png',
    },
  ];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="py-20 bg-dark text-light"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: feature.id * 0.1 }}
              className="bg-light rounded-lg p-4 shadow-lg"
            >
              <Image src={feature.icon} alt={feature.title} width={40} height={40} />
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-500">{feature.description}</p>
              <Link href={`/features/${feature.id}`} className="flex items-center mt-4">
                <span>Learn More</span>
                <ArrowRight size={20} className="ml-2" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}