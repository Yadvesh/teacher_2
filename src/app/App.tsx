import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import Slider from 'react-slick';
import { Phone, CheckCircle, BookOpen, Users, Award, Clock, MessageCircle, Menu, X, TrendingUp, FileText } from 'lucide-react';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Animation variants for scroll animations
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

// Animated Section wrapper
function AnimatedSection({ children, className = '', id }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      id={id}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeInUp}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [showMobileCTA, setShowMobileCTA] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowMobileCTA(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCallClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.href = 'tel:+919876543210';
  };

  const handleEnquireClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('enquiry-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Account for sticky navbar height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Thank you for your enquiry! We will contact you shortly.');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo/Name */}
            <div className="flex-shrink-0">
              <h3 className="text-indigo-900">Excellence Coaching</h3>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('about')} 
                className="text-gray-700 hover:text-indigo-600 transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('subjects')} 
                className="text-gray-700 hover:text-indigo-600 transition-colors"
              >
                Subjects
              </button>
              <button 
                onClick={() => scrollToSection('faculty')} 
                className="text-gray-700 hover:text-indigo-600 transition-colors"
              >
                Faculty
              </button>
              <button 
                onClick={() => scrollToSection('timings')} 
                className="text-gray-700 hover:text-indigo-600 transition-colors"
              >
                Timings
              </button>
              <button 
                onClick={() => scrollToSection('enquiry-form')} 
                className="text-gray-700 hover:text-indigo-600 transition-colors"
              >
                Contact
              </button>
              <button 
                onClick={handleCallClick}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-3">
              <button 
                onClick={handleCallClick}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-1"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm">Call</span>
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700 hover:text-indigo-600"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-t border-gray-200"
          >
            <div className="px-4 py-3 space-y-3">
              <button 
                onClick={() => scrollToSection('about')} 
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('subjects')} 
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
              >
                Subjects
              </button>
              <button 
                onClick={() => scrollToSection('faculty')} 
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
              >
                Faculty
              </button>
              <button 
                onClick={() => scrollToSection('timings')} 
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
              >
                Timings
              </button>
              <button 
                onClick={() => scrollToSection('enquiry-form')} 
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
              >
                Contact
              </button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      {/* 
        LAUNCH INSTRUCTION: Replace gradient background with teacher group photo
        1. Add your teacher group photo to /public folder (e.g., teacher-group.jpg)
        2. Uncomment the background image line below
        3. Comment out or remove the gradient background classes
        
        Example after adding photo:
        <section className="relative text-white overflow-hidden" style={{ backgroundColor: '#312C85', backgroundImage: 'url(/teacher-group.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
      */}
      <section className="relative text-white overflow-hidden" style={{ backgroundColor: '#312C85' }}>
        <div className="absolute inset-0 bg-black/20"></div>
        {/* LAUNCH TIP: Increase overlay opacity to bg-black/50 or bg-black/60 when using teacher photo for better text readability */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-6"
            >
              Build Strong Foundations for <br />Academic Excellence
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-2xl mx-auto mb-8 text-indigo-100"
            >
              Expert coaching for Classes 6–10 | CBSE & State Board | Taught by experienced school teachers
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <button 
                onClick={handleCallClick}
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </button>
              <button 
                onClick={handleEnquireClick}
                className="bg-white text-indigo-900 px-8 py-4 rounded-lg hover:bg-gray-100 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              >
                Enquire for Free Demo
              </button>
            </motion.div>
            
            {/* Trust Highlights */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-12 flex flex-wrap justify-center gap-8 text-sm"
            >
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Experienced Teachers</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Small Batches</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Personal Attention</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <AnimatedSection className="py-16 bg-white" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="mb-6 text-indigo-900">About Our Coaching Center</h2>
            <p className="text-gray-700 leading-relaxed">
              Our coaching center is run by experienced school teachers who understand the curriculum inside out. 
              We focus on building strong conceptual clarity through regular practice, personalized attention, 
              and continuous feedback. Every student receives the individual care they need to excel in their studies. 
              Our evening batches are designed to complement school education and help students achieve their full potential.
            </p>
          </div>

          {/* Achievement Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-5xl mx-auto">
            {[
              { number: '15+', label: 'Years in Education', icon: Award },
              { number: '500+', label: 'Students Taught', icon: Users },
              { number: '95%', label: 'Parent Satisfaction', icon: CheckCircle },
              { number: '100%', label: 'Board Pass Rate', icon: TrendingUp }
            ].map((badge, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-indigo-50 p-6 rounded-xl text-center"
              >
                <badge.icon className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
                <p className="text-3xl text-indigo-900 mb-1">{badge.number}</p>
                <p className="text-sm text-gray-600">{badge.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Subjects & Classes */}
      <AnimatedSection className="py-16 bg-gray-50" id="subjects">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12 text-indigo-900">Subjects & Classes Offered</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Mathematics', desc: 'Complete coverage of algebra, geometry, and problem-solving', classes: 'Classes 6-10' },
              { title: 'Science', desc: 'Physics, Chemistry, and Biology with practical concepts', classes: 'Classes 6-10' },
              { title: 'All Subjects', desc: 'Complete support for CBSE & State Board curriculum', classes: 'Classes 6-10' }
            ].map((subject, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                transition={{ duration: 0.3 }}
                className="bg-white p-6 rounded-xl shadow-md"
              >
                <BookOpen className="w-12 h-12 text-indigo-600 mb-4" />
                <h3 className="mb-2 text-indigo-900">{subject.title}</h3>
                <p className="text-gray-600 mb-3">{subject.desc}</p>
                <p className="text-sm text-indigo-600">{subject.classes}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Teaching Approach */}
      <AnimatedSection className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12 text-indigo-900">Our Teaching Approach</h2>
          <div className="grid md:grid-cols-5 gap-4">
            {[
              { step: '1', title: 'Concept Explanation', desc: 'Clear, simple teaching' },
              { step: '2', title: 'Practice', desc: 'Regular exercises' },
              { step: '3', title: 'Weekly Tests', desc: 'Track progress' },
              { step: '4', title: 'Doubt Clearing', desc: 'One-on-one support' },
              { step: '5', title: 'Parent Feedback', desc: 'Regular updates' }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">{item.step}</span>
                </div>
                <h4 className="mb-2 text-indigo-900">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Our Faculty - Carousel */}
      <AnimatedSection className="py-16 bg-gray-50" id="faculty">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12 text-indigo-900">Our Faculty</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: 'Mr. Rajesh Kumar',
                subject: 'Mathematics',
                experience: '15 years',
                qualification: 'M.Sc. Mathematics, B.Ed',
                image: 'https://i.pinimg.com/1200x/7e/0f/d0/7e0fd09f16b5e8935ceee0eac3f69b9f.jpg'
              },
              {
                name: 'Mrs. Priya Sharma',
                subject: 'Science (Physics & Chemistry)',
                experience: '12 years',
                qualification: 'M.Sc. Chemistry, B.Ed',
                image: 'https://i.pinimg.com/736x/fc/a2/68/fca268b232cf67feea85ecc9a9f2cd7d.jpg'
              },
              {
                name: 'Mr. Amit Verma',
                subject: 'Science (Biology)',
                experience: '10 years',
                qualification: 'M.Sc. Biology, B.Ed',
                image: 'https://i.pinimg.com/736x/5d/4e/6f/5d4e6f704a039dbc458c7cd7762fd236.jpg'
              },
              {
                name: 'Mrs. Neha Patel',
                subject: 'All Subjects (Classes 6-8)',
                experience: '13 years',
                qualification: 'M.A., B.Ed',
                image: 'https://i.pinimg.com/736x/33/86/73/3386739a5f559926dc2544fa4a6eb451.jpg'
              }
            ].map((teacher, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <div className="h-64 overflow-hidden">
                  <img src={teacher.image} alt={teacher.name} className="w-full h-full object-cover object-top" />
                </div>
                <div className="p-6">
                  <h3 className="mb-1 text-indigo-900">{teacher.name}</h3>
                  <p className="text-indigo-600 mb-2">{teacher.subject}</p>
                  <p className="text-sm text-gray-600 mb-1">Experience: {teacher.experience}</p>
                  <p className="text-sm text-gray-500">{teacher.qualification}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Classroom Photos */}
      <AnimatedSection className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-indigo-900 py-8 rounded-xl">
          <h2 className="text-center mb-4 text-white">Classroom & Students</h2>
          <p className="text-center text-indigo-200 mb-12">Photos from our actual classroom</p>
          <ClassroomCarousel />
        </div>
      </AnimatedSection>

      {/* Student Results / Success Stories */}
      <AnimatedSection className="py-16 bg-gradient-to-br from-green-50 to-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-4 text-indigo-900">Student Results & Success Stories</h2>
          <p className="text-center text-gray-600 mb-12">Real improvements from our students</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              { name: 'Rahul Sharma', class: 'Class 10', subject: 'Mathematics', before: '68%', after: '94%', improvement: '+26%' },
              { name: 'Priya Singh', class: 'Class 9', subject: 'Science', before: '62%', after: '89%', improvement: '+27%' },
              { name: 'Arjun Patel', class: 'Class 10', subject: 'All Subjects', before: '71%', after: '92%', improvement: '+21%' },
              { name: 'Sneha Gupta', class: 'Class 8', subject: 'Mathematics', before: '58%', after: '86%', improvement: '+28%' },
              { name: 'Aman Kumar', class: 'Class 10', subject: 'Science', before: '65%', after: '91%', improvement: '+26%' },
              { name: 'Riya Verma', class: 'Class 9', subject: 'All Subjects', before: '70%', after: '88%', improvement: '+18%' }
            ].map((student, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0,0,0,0.15)" }}
                className="bg-white p-6 rounded-xl shadow-md"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-indigo-900 mb-1">{student.name}</h4>
                    <p className="text-sm text-gray-600">{student.class} • {student.subject}</p>
                  </div>
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex-1 text-center py-3 bg-red-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Before</p>
                    <p className="text-xl text-red-600">{student.before}</p>
                  </div>
                  <div className="text-2xl text-gray-400">→</div>
                  <div className="flex-1 text-center py-3 bg-green-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">After</p>
                    <p className="text-xl text-green-600">{student.after}</p>
                  </div>
                </div>
                <div className="mt-3 text-center">
                  <span className="inline-block px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    {student.improvement} Improvement
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Board Exam Success */}
          <div className="bg-white p-8 rounded-xl shadow-md text-center max-w-3xl mx-auto">
            <h3 className="mb-6 text-indigo-900">Board Exam Results (2024-25)</h3>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <p className="text-4xl text-indigo-600 mb-2">100%</p>
                <p className="text-sm text-gray-600">Pass Rate</p>
              </div>
              <div>
                <p className="text-4xl text-green-600 mb-2">78%</p>
                <p className="text-sm text-gray-600">Scored 75%+</p>
              </div>
              <div>
                <p className="text-4xl text-purple-600 mb-2">45%</p>
                <p className="text-sm text-gray-600">Scored 90%+</p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Study Materials Offered */}
      <AnimatedSection className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-4 text-indigo-900">Study Materials Provided</h2>
          <p className="text-center text-gray-600 mb-12">Complete learning resources for every student</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                icon: FileText, 
                title: 'Chapter-wise Notes', 
                desc: 'Comprehensive notes for every topic in simple language',
                color: 'indigo'
              },
              { 
                icon: BookOpen, 
                title: 'Practice Worksheets', 
                desc: 'Regular practice sheets with solved examples',
                color: 'green'
              },
              { 
                icon: FileText, 
                title: 'Test Papers', 
                desc: 'Previous year question papers and sample tests',
                color: 'purple'
              },
              { 
                icon: Award, 
                title: 'Reference Materials', 
                desc: 'Additional study material for advanced learning',
                color: 'orange'
              }
            ].map((material, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -8, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
                className="bg-gray-50 p-6 rounded-xl text-center"
              >
                <div className={`w-16 h-16 bg-${material.color}-100 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <material.icon className={`w-8 h-8 text-${material.color}-600`} />
                </div>
                <h4 className="mb-2 text-indigo-900">{material.title}</h4>
                <p className="text-sm text-gray-600">{material.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              <CheckCircle className="w-5 h-5 text-green-600 inline mr-2" />
              All materials are included in the course fee - No extra charges
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* Batch Timings */}
      <AnimatedSection className="py-16 bg-gray-50" id="timings">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12 text-indigo-900">Batch Timings & Structure</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { time: '5:00 PM - 6:30 PM', level: 'Classes 6-8', size: 'Max 12 students' },
              { time: '6:45 PM - 8:15 PM', level: 'Classes 9-10', size: 'Max 10 students' }
            ].map((batch, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-xl shadow-md"
              >
                <Clock className="w-10 h-10 text-indigo-600 mb-3" />
                <h3 className="mb-2 text-indigo-900">{batch.time}</h3>
                <p className="text-gray-700 mb-1">{batch.level}</p>
                <p className="text-sm text-gray-600">{batch.size}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Fees Structure */}
      <AnimatedSection className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12 text-indigo-900">Fees Structure</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-indigo-50 p-8 rounded-xl text-center">
              <Users className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
              <h3 className="mb-3 text-indigo-900">Group Classes</h3>
              <p className="text-3xl mb-2 text-indigo-600">₹2,500</p>
              <p className="text-sm text-gray-600">per month (per subject)</p>
            </div>
            <div className="bg-green-50 p-8 rounded-xl text-center">
              <Award className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="mb-3 text-green-900">Individual Attention</h3>
              <p className="text-3xl mb-2 text-green-600">₹4,500</p>
              <p className="text-sm text-gray-600">per month (per subject)</p>
            </div>
          </div>
          <p className="text-center text-gray-600 mt-6">*Fees may vary based on class and subject combination</p>
        </div>
      </AnimatedSection>

      {/* Why Parents Choose Us */}
      <AnimatedSection className="py-16 bg-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12 text-indigo-900">Why Parents Choose Us</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Users, title: 'School Teacher Experience', desc: 'All our teachers have 10+ years of school teaching experience' },
              { icon: CheckCircle, title: 'Regular Tests', desc: 'Weekly tests to track and improve student performance' },
              { icon: Award, title: 'Focus on Weak Students', desc: 'Extra attention for students who need more help' },
              { icon: MessageCircle, title: 'Friendly Environment', desc: 'Supportive atmosphere where students feel comfortable asking questions' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl text-center">
                <item.icon className="w-10 h-10 text-indigo-600 mx-auto mb-3" />
                <h4 className="mb-2 text-indigo-900">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Testimonials */}
      <AnimatedSection className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12 text-indigo-900">What Parents Say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Mrs. Sharma', text: 'My son\'s Math improved from 65% to 92% in just 6 months. The teachers are very patient and explain concepts clearly.', class: 'Parent of Class 9 student' },
              { name: 'Mr. Patel', text: 'The regular parent feedback sessions help me understand my daughter\'s progress. She enjoys coming to classes every day.', class: 'Parent of Class 8 student' },
              { name: 'Mrs. Kumar', text: 'Small batch size ensures every child gets attention. My son finally understands Science properly. Thank you!', class: 'Parent of Class 10 student' }
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-gray-50 p-6 rounded-xl"
              >
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <p className="text-indigo-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.class}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Enquiry Form */}
      <AnimatedSection id="enquiry-form" className="py-16 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-4 text-indigo-900">Admission Enquiry</h2>
          <p className="text-center text-gray-600 mb-8">Fill the form below and we'll call you back</p>
          <form className="bg-white p-8 rounded-xl shadow-md" onSubmit={handleFormSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Parent Name</label>
              <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Enter your name" />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Phone Number</label>
              <input type="tel" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Enter your phone number" />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Student Class</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option>Select Class</option>
                <option>Class 6</option>
                <option>Class 7</option>
                <option>Class 8</option>
                <option>Class 9</option>
                <option>Class 10</option>
              </select>
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 mb-2">Message (Optional)</label>
              <textarea rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Any specific requirements or questions?"></textarea>
            </div>
            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-lg transition-colors duration-300">
              Submit Enquiry
            </button>
          </form>
        </div>
      </AnimatedSection>

      {/* FAQ Section */}
      <AnimatedSection className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12 text-indigo-900">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: 'Do you offer a demo class?', a: 'Yes! We offer one free demo class so students can experience our teaching before enrolling.' },
              { q: 'What is the batch size?', a: 'We maintain small batches of maximum 10-12 students to ensure personal attention to every child.' },
              { q: 'Which boards do you cover?', a: 'We cover both CBSE and State Board curriculum for Classes 6 to 10.' },
              { q: 'What if my child misses a class?', a: 'We provide recorded notes and arrange doubt-clearing sessions to cover missed topics.' }
            ].map((faq, idx) => (
              <div 
                key={idx} 
                className="bg-gray-50 p-6 rounded-xl cursor-pointer"
                onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
              >
                <div className="flex justify-between items-center">
                  <h4 className="text-indigo-900">{faq.q}</h4>
                  <span className="text-indigo-600 text-xl">{openFaqIndex === idx ? '−' : '+'}</span>
                </div>
                {openFaqIndex === idx && (
                  <motion.p 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 text-gray-700"
                  >
                    {faq.a}
                  </motion.p>
                )}
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Location */}
      <AnimatedSection className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4 text-indigo-900">Location & Area Covered</h2>
          <p className="text-gray-700 mb-2">Near City Center Mall, Main Road</p>
          <p className="text-gray-600">We cover students from Malviya Nagar, Sector 12, and nearby areas</p>
        </div>
      </AnimatedSection>

      {/* Footer */}
      <footer className="bg-indigo-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="mb-2">Contact: +91 98765 43210</p>
          <p className="text-indigo-300 text-sm mb-6">Serving: Malviya Nagar, Sector 12, and nearby areas</p>
          <p className="text-indigo-400 text-sm">© 2025 Excellence Coaching Center. All rights reserved.</p>
          <p className="text-indigo-400 text-xs mt-2">This is a local coaching center. We are committed to protecting student privacy and do not collect or share personal information.</p>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      {showMobileCTA && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-0 left-0 right-0 bg-white shadow-2xl p-4 flex gap-3 md:hidden z-50 border-t border-gray-200"
        >
          <button 
            onClick={handleCallClick}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg flex items-center justify-center gap-2"
          >
            <Phone className="w-5 h-5" />
            Call Now
          </button>
          <button 
            onClick={handleEnquireClick}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg"
          >
            Enquire
          </button>
        </motion.div>
      )}

      {/* WhatsApp Floating Button */}
      <motion.a
        href="https://wa.me/919876543210?text=Hello,%20I%20want%20to%20enquire%20about%20coaching%20classes"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-20 right-6 md:bottom-6 md:right-6 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center z-40 transition-colors"
      >
        <MessageCircle className="w-7 h-7" />
      </motion.a>
    </div>
  );
}

// Classroom Carousel Component
function ClassroomCarousel() {
  const classrooms = [
    'https://i.pinimg.com/1200x/84/26/66/8426663f4b5bc444d0e68a1a8dfa4384.jpg',
    'https://i.pinimg.com/1200x/dc/3c/15/dc3c152b917642787f293742d1116049.jpg',
    'https://i.pinimg.com/736x/93/06/50/930650e681e5c50ff732878e3d4f9450.jpg',
    'https://i.pinimg.com/1200x/dd/08/05/dd08058b08463b85d73aef204fe2d405.jpg',
    'https://i.pinimg.com/1200x/9d/c5/ef/9dc5efcd4c92a159b6d245b6bca3b09b.jpg',
    'https://i.pinimg.com/736x/e3/76/6d/e3766d573b7b6abb65ce5a4bfcadb345.jpg'
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isTouching, setIsTouching] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const autoScrollIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Handle scroll to update active index for pagination dots
  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const scrollLeft = container.scrollLeft;
    const itemWidth = container.offsetWidth * 0.92; // ~92% width per item on mobile
    const newIndex = Math.round(scrollLeft / itemWidth);
    setActiveIndex(Math.min(newIndex, classrooms.length - 1));
  };

  // Scroll to specific index
  const scrollToIndex = (index: number) => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const itemWidth = container.offsetWidth * 0.92;
    container.scrollTo({
      left: index * itemWidth,
      behavior: 'smooth'
    });
  };

  // Auto-scroll functionality (pauses on touch)
  useEffect(() => {
    const startAutoScroll = () => {
      autoScrollIntervalRef.current = setInterval(() => {
        if (!isTouching && scrollContainerRef.current) {
          const nextIndex = (activeIndex + 1) % classrooms.length;
          scrollToIndex(nextIndex);
        }
      }, 4000); // 4 second interval
    };

    startAutoScroll();

    return () => {
      if (autoScrollIntervalRef.current) {
        clearInterval(autoScrollIntervalRef.current);
      }
    };
  }, [activeIndex, isTouching, classrooms.length]);

  // Desktop: Use react-slick carousel
  const desktopSettings = {
    dots: false,
    infinite: true,
    speed: 6000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: 'linear',
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2
        }
      }
    ]
  };

  return (
    <>
      {/* Mobile Carousel - Horizontal snap scroll */}
      <div className="md:hidden">
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          onTouchStart={() => setIsTouching(true)}
          onTouchEnd={() => setIsTouching(false)}
          className="classroom-mobile-carousel flex overflow-x-auto snap-x snap-mandatory scrollbar-hide px-3 gap-3"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {classrooms.map((img, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 snap-center"
              style={{ width: '92%' }}
            >
              <div className="classroom-card bg-white rounded-2xl overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={img}
                    alt={`Classroom ${idx + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-4">
          {classrooms.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToIndex(idx)}
              className={`transition-all duration-300 rounded-full ${
                idx === activeIndex
                  ? 'w-6 h-2 bg-white'
                  : 'w-2 h-2 bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Desktop Carousel - Original react-slick */}
      <div className="hidden md:block teacher-carousel">
        <Slider {...desktopSettings}>
          {classrooms.map((img, idx) => (
            <div key={idx} className="px-3">
              <motion.div
                whileHover={{ y: -8, boxShadow: "0 4px 10px rgba(0,0,0,0.2)" }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <div className="h-64 overflow-hidden">
                  <img src={img} alt={`Classroom ${idx + 1}`} className="w-full h-full object-cover" />
                </div>
              </motion.div>
            </div>
          ))}
        </Slider>
      </div>
    </>
  );
}