
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-extrabold text-slate-900 mb-6">Redefining Wellness</h1>
        <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
          VitalityFlow was born from the idea that health tracking should be as beautiful as it is functional.
        </p>
      </div>

      <div className="space-y-16">
        <section className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <img src="https://picsum.photos/seed/fitness1/800/600" alt="Fitness" className="rounded-3xl shadow-xl" />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-slate-600 leading-relaxed">
              We aim to empower individuals by providing a seamless, AI-driven platform that makes health data actionable. We believe that when you see your progress clearly, staying motivated becomes natural.
            </p>
          </div>
        </section>

        <section className="flex flex-col md:flex-row-reverse gap-12 items-center">
          <div className="md:w-1/2">
            <img src="https://picsum.photos/seed/health2/800/600" alt="Health" className="rounded-3xl shadow-xl" />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold mb-6">Core Values</h2>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 text-orange-600 font-bold">1</div>
                <div>
                  <h4 className="font-bold">Privacy First</h4>
                  <p className="text-sm text-slate-500">Your health data is sensitive. We ensure it's stored securely and only accessible by you.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 text-green-600 font-bold">2</div>
                <div>
                  <h4 className="font-bold">Scientifically Grounded</h4>
                  <p className="text-sm text-slate-500">All our calculations and metrics follow established health guidelines.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0 text-yellow-600 font-bold">3</div>
                <div>
                  <h4 className="font-bold">Inclusive Fitness</h4>
                  <p className="text-sm text-slate-500">Whether you're an athlete or just starting, our platform scales to your journey.</p>
                </div>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
