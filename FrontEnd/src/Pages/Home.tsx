import React from 'react';
import Hero from '../Components/Hero';
import Stats from '../Components/Stats';
import Features from '../Components/Features';
import Work from '../Components/Work';
import Footer from '../Components/Footer';
import PerfectCourse from '../Components/GetStart';



const Home: React.FC = () => {
  return (
    <div className="mt-10">
      <Hero />
      <Stats />
      <Features />
      <Work />
      <PerfectCourse />
      <Footer />
    </div>
  );
};

export default Home;
