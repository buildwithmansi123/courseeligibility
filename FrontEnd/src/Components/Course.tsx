import React, { useState } from "react";
import { ArrowRight, Filter, GraduationCap } from "lucide-react";
import { useNavigate } from "react-router-dom";

type University = {
  id: number;
  name: string;
  country: string;
};

type Course = {
  id: number;
  title: string;
  university: string;
  level: string;
  duration: string;
};

const universities: University[] = [
  { id: 1, name: "Delhi University", country: "India" },
  { id: 2, name: "Jawaharlal Nehru University", country: "India" },
  { id: 3, name: "Banaras Hindu University", country: "India" },
  { id: 4, name: "IIT Delhi", country: "India" },
];

const courses: Course[] = [
  { id: 1, title: "Computer Science", university: "Delhi University", level: "Undergraduate", duration: "4 Years" },
  { id: 2, title: "Mechanical Engineering", university: "Delhi University", level: "Undergraduate", duration: "4 Years" },
  { id: 9, title: "Law", university: "Delhi University", level: "Undergraduate", duration: "3 Years" },
  { id: 3, title: "Business Administration", university: "Jawaharlal Nehru University", level: "Postgraduate", duration: "2 Years" },
  { id: 4, title: "Economics", university: "Jawaharlal Nehru University", level: "Postgraduate", duration: "2 Years" },
  { id: 5, title: "Data Science", university: "Banaras Hindu University", level: "Postgraduate", duration: "1.5 Years" },
  { id: 6, title: "Philosophy", university: "Banaras Hindu University", level: "Undergraduate", duration: "3 Years" },
  { id: 7, title: "Artificial Intelligence", university: "IIT Delhi", level: "Postgraduate", duration: "2 Years" },
  { id: 8, title: "Civil Engineering", university: "IIT Delhi", level: "Undergraduate", duration: "4 Years" },
  { id: 10, title: "Mathematics", university: "IIT Delhi", level: "Postgraduate", duration: "2 Years" },
];

const CoursesAndUniversities: React.FC = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedUniversity, setSelectedUniversity] = useState<string>("");

  const navigate = useNavigate();

  const filteredCourses = selectedUniversity
    ? courses.filter((course) => course.university === selectedUniversity)
    : courses;

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <main className="max-w-7xl mx-auto px-4 md:px-6 mt-10">
        <button
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="lg:hidden w-full mb-6 flex items-center justify-center gap-2 bg-white border border-gray-200 py-3 rounded-xl font-bold text-[#1a2b4b] shadow-sm"
        >
          <Filter size={18} /> {isFilterOpen ? "Hide Filters" : "Show Filters"}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className={`${isFilterOpen ? "block" : "hidden"} lg:block lg:col-span-1 order-1 lg:order-2`}>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 h-fit mt-14 top-6">
              <div className="flex items-center gap-2 text-[#1a2b4b] mt-6 mb-6">
                <Filter size={18} />
                <h3 className="text-lg font-bold">Filter Results</h3>
              </div>

              <div className="space-y-4">
                <select
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 outline-none text-sm bg-white cursor-pointer"
                  value={selectedUniversity}
                  onChange={(e) => setSelectedUniversity(e.target.value)}
                >
                  <option value="">Select University</option>
                  {universities.map((uni) => (
                    <option key={uni.id} value={uni.name}>
                      {uni.name}
                    </option>
                  ))}
                </select>

                <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 outline-none text-sm bg-white cursor-pointer">
                  <option>Country</option>
                  <option>India</option>
                  <option>USA</option>
                </select>

                <input
                  type="number"
                  placeholder="Max Fees"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-[#38b2ac] outline-none text-sm"
                />
                <button className="w-full bg-[#38b2ac] text-white py-3 rounded-xl font-bold hover:bg-[#319795] transition-colors mt-2 shadow-md shadow-teal-100">
                  Apply Filters
                </button>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-3 space-y-10 order-2 lg:order-1">
            <section className="space-y-6">
              <div className="flex items-center gap-2 mb-6">
                <GraduationCap className="text-[#38b2ac]" size={22} />
                <h2 className="text-2xl font-bold text-[#1a2b4b]">Courses</h2>
              </div>
              <div className="space-y-4 ">
                {filteredCourses.map((course) => (
                  <div
                    key={course.id}
                    className="p-5 rounded-2xl bg-white border border-black-60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-lg transition-all"
                  >
                    <div>
                      <p className="font-bold text-lg text-gray-800 leading-tight">{course.title}</p>
                      <p className="text-sm text-[#38b2ac] font-semibold mt-1">{course.university}</p>
                      <div className="flex items-center gap-3 mt-3">
                        <span className="text-[10px] bg-gray-100 px-2 py-1 rounded-md text-gray-500 font-bold uppercase tracking-wider">
                          {course.level}
                        </span>
                        <span className="text-[10px] bg-gray-100 px-2 py-1 rounded-md text-gray-500 font-bold uppercase tracking-wider">
                          {course.duration}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => navigate(`/courses/${course.id}`)}
                      className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-50 text-[#1a2b4b] px-5 py-2.5 rounded-xl font-bold hover:bg-[#38b2ac] hover:text-white transition-all group"
                    >
                      View Details <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CoursesAndUniversities;
