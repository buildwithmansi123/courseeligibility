import React from "react";
import { useParams, useNavigate } from "react-router-dom";

type Course = {
  id: number;
  title: string;
  university: string;
  level: string;
  duration: string;
  description: string;
};

const courses: Course[] = [
  {
    id: 1,
    title: "Computer Science",
    university: "Delhi University",
    level: "Undergraduate",
    duration: "4 Years",
    description:
      "Covers programming, algorithms, data structures, operating systems, software development, and computer networks. Prepares students for careers in software engineering and IT.",
  },
  {
    id: 2,
    title: "Mechanical Engineering",
    university: "Delhi University",
    level: "Undergraduate",
    duration: "4 Years",
    description:
      "Focuses on thermodynamics, mechanics, material science, and machine design. Students learn to design, analyze, and manufacture mechanical systems.",
  },
  {
    id: 3,
    title: "Law",
    university: "Delhi University",
    level: "Undergraduate",
    duration: "3 Years",
    description:
      "Provides education in civil, criminal, corporate, and constitutional law. Includes legal research, ethics, and courtroom practice.",
  },
  {
    id: 4,
    title: "Business Administration",
    university: "Jawaharlal Nehru University",
    level: "Postgraduate",
    duration: "2 Years",
    description:
      "Covers management, marketing, finance, human resources, and leadership skills. Prepares students for managerial and entrepreneurial roles.",
  },
  {
    id: 5,
    title: "Economics",
    university: "Jawaharlal Nehru University",
    level: "Postgraduate",
    duration: "2 Years",
    description:
      "Advanced study in microeconomics, macroeconomics, econometrics, and international trade. Focus on research and policy analysis.",
  },
  {
    id: 6,
    title: "Data Science",
    university: "Banaras Hindu University",
    level: "Postgraduate",
    duration: "1.5 Years",
    description:
      "Covers machine learning, data analysis, big data technologies, and statistical modeling. Students learn to extract insights from complex datasets.",
  },
  {
    id: 7,
    title: "Philosophy",
    university: "Banaras Hindu University",
    level: "Undergraduate",
    duration: "3 Years",
    description:
      "Study of ethics, logic, metaphysics, and contemporary philosophical theories. Encourages critical thinking and ethical reasoning.",
  },
  {
    id: 8,
    title: "Artificial Intelligence",
    university: "Indian Institute of Technology Delhi",
    level: "Postgraduate",
    duration: "2 Years",
    description:
      "Advanced study of deep learning, neural networks, natural language processing, and robotics. Prepares students for research and AI-driven careers.",
  },
  {
    id: 9,
    title: "Civil Engineering",
    university: "Indian Institute of Technology Delhi",
    level: "Undergraduate",
    duration: "4 Years",
    description:
      "Covers structural analysis, construction management, geotechnical engineering, and infrastructure design. Prepares students for engineering careers in construction and planning.",
  },
  {
    id: 10,
    title: "Mathematics",
    university: "Indian Institute of Technology Delhi",
    level: "Postgraduate",
    duration: "2 Years",
    description:
      "Advanced courses in algebra, calculus, statistics, applied mathematics, and mathematical modeling. Suitable for research and teaching careers.",
  },
];

const CourseDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const course = courses.find((c) => c.id === Number(id));

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">Course not found</h1>
        <button
          onClick={() => navigate("/")}
          className="mt-4 px-4 py-2 bg-teal-500 text-white rounded-lg"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-xl w-full">
        <h1 className="text-3xl font-bold text-[#1a2b4b]">{course.title}</h1>
        <p className="mt-2 text-[#38b2ac] font-semibold">{course.university}</p>
        <div className="mt-4 space-y-2">
          <p>
            <strong>Level:</strong> {course.level}
          </p>
          <p>
            <strong>Duration:</strong> {course.duration}
          </p>
          <p>
            <strong>Description:</strong> {course.description}
          </p>
        </div>
        <button
          onClick={() => navigate("/")}
          className="mt-6 px-6 py-2 bg-[#38b2ac] text-white rounded-xl font-bold hover:bg-[#319795] transition-colors"
        >
          Back to Courses
        </button>
      </div>
    </div>
  );
};

export default CourseDetails;
