import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Network from "./pages/Network";
import Marketplace from "./pages/Marketplace";
import Promotion from "./pages/Promotion";
import CompanyVerification from "./pages/CompanyVerification";
import IdentityVerification from "./pages/IdentityVerification";
import AdminVerification from "./pages/AdminVerification";
import "./styles/global.css";
import "./styles/animations.css";
import CompanyVerify from "./pages/CompanyVerify";

function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/events" element={<Events />} />
          <Route path="/network" element={<Network />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/promotion" element={<Promotion />} />
          <Route path="/verify-company" element={<CompanyVerify />} />
          <Route path="/verify-identity" element={<IdentityVerification />} />
          <Route path="/admin/verifications" element={<AdminVerification />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  );
}

export default App;