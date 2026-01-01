import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Calculator, Atom, FlaskConical, Dna } from 'lucide-react';
import { Card } from './ui/card';

const subjects = [
  {
    icon: Calculator,
    name: 'Mathematics',
    description: 'Complete syllabus coverage with problem-solving techniques',
    classes: 'Classes 6–10'
  },
  {
    icon: Atom,
    name: 'Physics',
    description: 'Concepts, numericals, and practical understanding',
    classes: 'Classes 9–10'
  },
  {
    icon: FlaskConical,
    name: 'Chemistry',
    description: 'Theory, equations, and practicals made simple',
    classes: 'Classes 9–10'
  },
  {
    icon: Dna,
    name: 'Biology',
    description: 'Diagrams, concepts, and terminology explained clearly',
    classes: 'Classes 9–10'
  }
];

export function Subjects() {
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
            Subjects & Classes Offered
          </h2>
          <p className="text-gray-600">
            Comprehensive coaching aligned with CBSE & State Board curriculum
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {subjects.map((subject, index) => (
            <motion.div
              key={subject.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-6 text-center hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1 bg-white border-gray-200">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-4">
                  <subject.icon className="h-8 w-8 text-indigo-700" />
                </div>
                <h3 className="mb-2 text-indigo-900">
                  {subject.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3">
                  {subject.description}
                </p>
                <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm">
                  {subject.classes}
                </span>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
