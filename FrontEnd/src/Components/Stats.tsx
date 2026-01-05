interface Stat {
  value: string;
  label: string;
}

const Stats: React.FC = () => {
  const stats: Stat[] = [
    { value: "500+", label: "Universities" },
    { value: "10K+", label: "Courses" },
    { value: "50+", label: "Countries" },
    { value: "100K+", label: "Students Helped" },
  ];

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {stats.map((item, index) => (
            <div key={index}>
              <h2 className="text-4xl font-bold text-teal-500">{item.value}</h2>
              <p className="mt-2 text-gray-600 font-medium">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
