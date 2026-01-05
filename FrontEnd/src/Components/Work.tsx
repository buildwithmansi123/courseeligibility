import {
  User,
  GraduationCap,
  BookOpen,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Create Your Profile",
    description:
      "Add your academic details, interests, and preferred study destination.",
    icon: User,
  },
  {
    number: "02",
    title: "Explore Universities",
    description:
      "Browse top universities and institutions offering global degree programs.",
    icon: GraduationCap,
  },
  {
    number: "03",
    title: "Choose Best Courses",
    description:
      "Select the best courses, free programs, or certifications that match your goals.",
    icon: BookOpen,
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-4">
       
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            How It Works
          </h2>
          <p className="mt-3 text-slate-500">
            Three simple steps to explore universities and courses
          </p>
        </div>

        
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={index} className="text-center">
                <div className="relative mb-6 flex justify-center">
                  <span className="absolute -top-8 text-7xl font-bold text-slate-200">
                    {step.number}
                  </span>

                  
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl bg-slate-900">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>

              
                <h3 className="mb-2 text-lg font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-500">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
