import React from "react";
import { GraduationCap, Search } from "lucide-react";
import { Link } from "react-router-dom";

const PerfectCourse: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-[400px] bg-gray-50 p-6">
      
      <div className="bg-white rounded-[24px] p-10 md:p-16 shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-100 max-w-3xl w-full text-center">
        
        <div className="flex justify-center mb-6">
          <div className="p-3">
            <GraduationCap
              size={64}
              strokeWidth={1.5}
              className="text-[#38b2ac]"
            />
          </div>
        </div>

        <h2 className="text-[#0f172a] text-3xl md:text-4xl font-extrabold mb-4 tracking-tight">
          Ready to Find Your Perfect Course?
        </h2>

        <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed max-w-xl mx-auto mb-10">
          Enter your details and discover which international courses match your
          profile.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/student"
            className="inline-flex items-center justify-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-gray-800 transition"
          >
            <Search size={18} />
            Get Started Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PerfectCourse;
