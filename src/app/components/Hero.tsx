import { Phone, Users, Award, Target } from 'lucide-react';
import { Button } from './ui/button';

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-indigo-900 via-indigo-800 to-indigo-900 text-white py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="mb-6">
            Build Strong Foundations with Expert Teachers
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-indigo-100">
            Quality Coaching for Classes 6–10 | CBSE & State Board
            <br />
            <span className="text-lg">Evening Batches by Experienced School Teachers</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-6 text-lg"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white hover:text-indigo-900 px-8 py-6 text-lg"
            >
              Enquire for Free Demo
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="flex flex-col items-center p-4 bg-white/10 backdrop-blur-sm rounded-xl">
              <Award className="h-8 w-8 mb-2 text-emerald-400" />
              <p className="text-sm">Experienced School Teachers</p>
            </div>
            <div className="flex flex-col items-center p-4 bg-white/10 backdrop-blur-sm rounded-xl">
              <Users className="h-8 w-8 mb-2 text-emerald-400" />
              <p className="text-sm">Small Batches</p>
            </div>
            <div className="flex flex-col items-center p-4 bg-white/10 backdrop-blur-sm rounded-xl">
              <Target className="h-8 w-8 mb-2 text-emerald-400" />
              <p className="text-sm">Personal Attention</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
