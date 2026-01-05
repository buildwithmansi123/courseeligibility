import React from "react"; 
import {
  GraduationCap,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const features: Feature[] = [
  {
    title: "Top Universities",
    description:
      "Explore degree programs from top-ranked universities across the USA, UK, Canada, and Australia.",
    icon: GraduationCap,
  },
  {
    title: "Free Online Courses",
    description:
      "Access free courses offered by international universities with optional certifications.",
    icon: BookOpen,
  },
];


const Features: React.FC = () => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            University & Course Opportunities
          </h2>
          <p className="mt-4 text-base text-slate-500">
            Discover universities, degree programs, and free learning
            opportunities from around the world.
          </p>
        </div>

       
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-50">
                  <Icon className="h-6 w-6 text-cyan-600" />
                </div>

                <h3 className="mb-2 text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;