import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { BookOpen, PenTool, ClipboardCheck, HelpCircle, MessageSquare } from 'lucide-react';

const steps = [
  {
    icon: BookOpen,
    title: 'Concept Explanation',
    description: 'Clear, simple teaching of every topic'
  },
  {
    icon: PenTool,
    title: 'Practice',
    description: 'Regular exercises and problem-solving'
  },
  {
    icon: ClipboardCheck,
    title: 'Weekly Tests',
    description: 'Track progress and identify weak areas'
  },
  {
    icon: HelpCircle,
    title: 'Doubt Clearing',
    description: 'Individual attention for every student'
  },
  {
    icon: MessageSquare,
    title: 'Parent Feedback',
    description: 'Regular updates on student progress'
  }
];

export function TeachingApproach() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-4 text-indigo-900">
            Our Teaching Approach
          </h2>
          <p className="text-gray-600">
            A structured 5-step method for effective learning
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="relative">
                    <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mb-4 hover:bg-indigo-200 transition-colors">
                      <step.icon className="h-10 w-10 text-indigo-700" />
                    </div>
                    {index < steps.length - 1 && (
                      <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-indigo-200" style={{ width: '100%' }}></div>
                    )}
                  </div>
                  <h3 className="mb-2 text-indigo-900">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
