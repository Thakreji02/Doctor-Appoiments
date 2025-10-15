import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Doctors from "./Pages/Doctors";
import Contact from "./Pages/Contact";
import DoctorDetails from "./Pages/DoctorDetails";
import About from "./Pages/About";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Profile from "./Pages/Profile";
import Services from "./Pages/Services";
import MyAppoiments from "./Pages/MyAppoiments";


const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/doctor-deatls/:id" element={<DoctorDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/services" element={<Services />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/my-appo" element={<MyAppoiments />} />
      </Routes>
    </div>
  );
};

export default App;
