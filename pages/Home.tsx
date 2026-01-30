
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-orange-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-green-100 rounded-full blur-3xl opacity-50"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-orange-600 uppercase bg-orange-50 rounded-full">
            Elevate Your Lifestyle
          </span>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 mb-8 leading-tight">
            Your Health, <span className="gradient-text">Redefined</span> <br /> by Intelligence.
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            VitalityFlow combines modern fitness tracking with personalized AI insights to help you reach your goals faster and live a more vibrant life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/tracker"
              className="px-8 py-4 bg-orange-500 text-white rounded-2xl font-semibold shadow-xl shadow-orange-200 hover:bg-orange-600 hover:-translate-y-1 transition-all"
            >
              Start Tracking Now
            </Link>
            <Link
              to="/about"
              className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-semibold hover:bg-slate-50 transition-all"
            >
              Learn More
            </Link>
          </div>
          
          <div className="mt-16 relative">
            <img 
              src="https://picsum.photos/seed/healthhero/1200/600" 
              alt="Dashboard Preview" 
              className="rounded-3xl shadow-2xl border border-white/50 w-full object-cover max-h-[500px]"
            />
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">One Platform, Complete Wellness</h2>
            <p className="text-slate-600">Everything you need to maintain a healthy balance in your life.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon="🏃" 
              title="Fitness Tracking" 
              description="Log your daily activities, workouts, and steps with an intuitive, clean interface."
              color="bg-orange-50"
              borderColor="border-orange-100"
            />
            <FeatureCard 
              icon="📊" 
              title="Dashboard Insights" 
              description="Visualize your progress with beautiful, easy-to-read charts and weekly summaries."
              color="bg-yellow-50"
              borderColor="border-yellow-100"
            />
            <FeatureCard 
              icon="⚖️" 
              title="BMI Calculator" 
              description="Calculate and track your Body Mass Index with color-coded results and category tracking."
              color="bg-green-50"
              borderColor="border-green-100"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, color, borderColor }: { icon: string, title: string, description: string, color: string, borderColor: string }) => (
  <div className={`p-8 rounded-3xl border ${borderColor} ${color} soft-shadow transition-transform hover:-translate-y-1`}>
    <div className="text-4xl mb-6">{icon}</div>
    <h3 className="text-xl font-bold mb-4 text-slate-900">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{description}</p>
  </div>
);

export default Home;
