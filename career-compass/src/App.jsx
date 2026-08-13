import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar/Navbar";
import Footer from "./components/layout/Footer/Footer";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Careers from "./pages/Careers/Careers";
import CareerDetails from "./pages/CareerDetails/CareerDetails";
import Assessment from "./pages/Assessment/Assessment";
import Recommendation from "./pages/Recommendation/Recommendation";
import Contact from "./pages/Contact/Contact";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import Profile from "./pages/Profile/Profile";
import Roadmaps from "./pages/Roadmaps/Roadmaps";
import Resources from "./pages/Resources/Resources";
import Compare from "./pages/Compare/Compare";
import SavedCareers from "./pages/SavedCareers/SavedCareers";
import Admin from "./pages/Admin/Admin";
import Settings from "./pages/Settings/Settings";

const App = () => {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* Home */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* About */}
        <Route
          path="/about"
          element={<About />}
        />

        {/* Careers */}
        <Route
          path="/careers"
          element={<Careers />}
        />
            
        {/* Career Details */}
        <Route
          path="/careers/details"
          element={<CareerDetails />}
        />

        {/* Assessment */}
        <Route
          path="/assessment"
          element={<Assessment />}
        />

        {/* Recommendation */}
        <Route
          path="/recommendation"
          element={<Recommendation />}
        />

        {/* Contact */}
        <Route
          path="/contact"
          element={<Contact />}
        />

        {/* Authentication */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* User Pages */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/roadmaps"
          element={<Roadmaps />}
        />

        <Route
          path="/resources"
          element={<Resources />}
        />

        <Route
          path="/compare"
          element={<Compare />}
        />

        <Route
          path="/saved-careers"
          element={<SavedCareers />}
        />

        {/* Admin */}
        <Route
          path="/admin"
          element={<Admin />}
        />

        {/* Settings */}
        <Route
          path="/settings"
          element={<Settings />}
        />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
};

export default App;