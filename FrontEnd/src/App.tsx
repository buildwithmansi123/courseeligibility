import React from "react";
import Header from "./Components/Header";
import Home from "./Pages/Home";
import FindCourse from "./Pages/FindCourse";
import { Route, Routes } from "react-router-dom";
import CourseDetails from "./Components/CourceDetailed";
import AdminPanel from "./Pages/AdminPannel";


const App: React.FC = () => {
  return (
    <>
      <Header />
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<AdminPanel/>} />
          <Route path="/student" element={<FindCourse />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
