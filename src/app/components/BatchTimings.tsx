import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Card } from './ui/card';
import { Clock, Users } from 'lucide-react';

const batches = [
  {
    time: '5:00 PM - 6:30 PM',
    classes: 'Classes 6-8',
    subjects: 'Maths & Science'
  },
  {
    time: '6:30 PM - 8:00 PM',
    classes: 'Classes 9-10',
    subjects: 'Maths, Physics, Chemistry, Biology'
  },
  {
    time: 'Saturday & Sunday',
    classes: 'All Classes',
    subjects: 'Doubt Clearing & Test Series'
  }
];

export function BatchTimings() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-4 text-indigo-900">
            Batch Timings & Structure
          </h2>
          <p className="text-gray-600">
            Convenient evening batches after school hours
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {batches.map((batch, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-2 mb-4 text-indigo-700">
                  <Clock className="h-5 w-5" />
                  <span className="text-lg">{batch.time}</span>
                </div>
                <h3 className="mb-2 text-indigo-900">
                  {batch.classes}
                </h3>
                <p className="text-gray-600 mb-4">
                  {batch.subjects}
                </p>
                <div className="flex items-center gap-2 text-sm text-emerald-600">
                  <Users className="h-4 w-4" />
                  <span>Limited to 15 students per batch</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-gray-600">
            <strong>Note:</strong> Separate batches available for CBSE & State Board students
          </p>
        </motion.div>
      </div>
    </section>
  );
}
