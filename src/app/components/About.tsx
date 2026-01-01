import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-6 text-indigo-900">
            About Our Coaching Center
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            We are a dedicated coaching center run by experienced school teachers who understand 
            the exact curriculum and learning needs of students. Our evening batches are designed 
            to complement school education, focusing on <strong>concept clarity</strong>, 
            <strong> regular practice</strong>, and <strong>personal attention</strong> to each student. 
            We believe in building strong foundations rather than just preparing for exams. 
            With small batch sizes and individual doubt-clearing sessions, we ensure every student 
            gets the support they need to excel academically.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
