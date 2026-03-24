import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, BarChart3, ArrowRight } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col gap-20 py-10">
      <section className="text-center max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
          Transparent Supply Chain <br />
          <span className="text-blue-600">Powered by Blockchain</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          The ultimate platform for manufacturers, suppliers, and distributors to track goods 
          in real-time with an immutable audit trail.
        </p>
        <div className="flex gap-4 justify-center">
          <Link 
            to="/login" 
            className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-2 hover:bg-blue-700 transform transition hover:-translate-y-1 shadow-lg shadow-blue-200"
          >
            Get Started <ArrowRight size={20} />
          </Link>
          <a 
            href="#features" 
            className="bg-white text-gray-700 border border-gray-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition shadow-sm"
          >
            Learn More
          </a>
        </div>
      </section>

      <section id="features" className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
            <ShieldCheck size={28} />
          </div>
          <h3 className="text-xl font-bold mb-3">Immutability</h3>
          <p className="text-gray-600 leading-relaxed">
            Every status update is logged with a permanent timestamp, ensuring a tamper-proof history of your products.
          </p>
        </div>
        
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6">
            <Zap size={28} />
          </div>
          <h3 className="text-xl font-bold mb-3">Real-time Tracking</h3>
          <p className="text-gray-600 leading-relaxed">
            Monitor the movement of goods from raw material suppliers to the final retail customer in real-time.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
          <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
            <BarChart3 size={28} />
          </div>
          <h3 className="text-xl font-bold mb-3">Process Insight</h3>
          <p className="text-gray-600 leading-relaxed">
            Optimize your supply chain by identifying bottlenecks and analyzing the speed of manufacturing and delivery.
          </p>
        </div>
      </section>

      <section className="bg-blue-600 rounded-[2rem] p-12 text-center text-white max-w-6xl mx-auto w-full">
        <h2 className="text-3xl font-bold mb-4">Ready to modernize your logistics?</h2>
        <p className="text-blue-100 mb-8 text-lg">Join 500+ companies using BlockSupply for their logistics needs.</p>
        <Link 
          to="/login" 
          className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg inline-block hover:bg-blue-50 transition"
        >
          Enter the Portal
        </Link>
      </section>
    </div>
  );
};

export default LandingPage;