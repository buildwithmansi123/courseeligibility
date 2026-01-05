import React from "react";
import { Link } from "react-router-dom";
import { Search} from "lucide-react";

const Hero: React.FC = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-4xl mx-auto text-center px-4">
        <p className="inline-flex items-center mb-4 text-sm font-medium text-teal-600 bg-teal-50 px-3 py-1 rounded-full">
          <span className="mr-2">🎓</span>
          Your Path to International Education
        </p>

       
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
          Find Your Perfect{" "}
          <span className="text-teal-500">University Course</span>
        </h1>

       
        <p className="text-gray-600 mb-8 text-lg sm:text-xl">
          Discover courses that match your profile. Our intelligent system checks
          your eligibility across hundreds of international universities and programs.
        </p>

   
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/student"
            className="inline-flex items-center justify-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-gray-800 transition"
          >
            <Search size={18} />
            Find Courses
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
