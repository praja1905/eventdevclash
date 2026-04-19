import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Shield, Users, Briefcase, Calendar, TrendingUp, Network, 
  Sparkles, LogIn, UserPlus, LayoutDashboard, Building 
} from "lucide-react";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const navItems = [
    { path: "/", name: "Home", icon: Sparkles },
    { path: "/events", name: "Events", icon: Calendar },
    { path: "/network", name: "Network", icon: Users },
    { path: "/marketplace", name: "Marketplace", icon: Network },
    { path: "/promotion", name: "Promote", icon: TrendingUp },
    { path: "/investment", name: "Invest", icon: TrendingUp },
    { path: "/verify-identity", name: "Verify ID", icon: Shield },
    { path: "/verify-company", name: "Verify Company", icon: Building },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
    window.location.reload();
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "rgba(15, 12, 41, 0.95)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        padding: "16px 5%",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <Shield size={32} color="#667eea" />
          <h1 style={{ fontSize: "24px", background: "linear-gradient(135deg, #667eea, #764ba2)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
            TrustSphere
          </h1>
        </Link>

        <div style={{ display: "flex", gap: "24px", alignItems: "center", flexWrap: "wrap" }}>
          {navItems.map((item) => (
            <Link key={item.path} to={item.path} style={{ textDecoration: "none" }}>
              <motion.div
                whileHover={{ scale: 1.1 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 16px",
                  borderRadius: "50px",
                  background: location.pathname === item.path ? "rgba(102, 126, 234, 0.2)" : "transparent",
                  border: location.pathname === item.path ? "1px solid rgba(102, 126, 234, 0.5)" : "none",
                }}
              >
                <item.icon size={18} />
                <span style={{ fontSize: "14px", fontWeight: 500, color: "white" }}>{item.name}</span>
              </motion.div>
            </Link>
          ))}
          
          {token ? (
            <>
              <Link to="/dashboard" style={{ textDecoration: "none" }}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 20px",
                    borderRadius: "50px",
                    background: "rgba(102,126,234,0.2)",
                    cursor: "pointer",
                  }}
                >
                  <LayoutDashboard size={18} />
                  <span>Dashboard</span>
                </motion.div>
              </Link>
              <span style={{ color: "#667eea", fontSize: "14px" }}>👋 {user.name}</span>
              <button onClick={handleLogout} style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                padding: "8px 20px",
                borderRadius: "50px",
                color: "white",
                cursor: "pointer",
                fontSize: "14px"
              }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ textDecoration: "none" }}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 20px",
                    borderRadius: "50px",
                    background: "rgba(255,255,255,0.1)",
                    cursor: "pointer",
                  }}
                >
                  <LogIn size={18} />
                  <span>Login</span>
                </motion.div>
              </Link>
              
              <Link to="/signup" style={{ textDecoration: "none" }}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 20px",
                    borderRadius: "50px",
                    background: "linear-gradient(135deg, #667eea, #764ba2)",
                    cursor: "pointer",
                  }}
                >
                  <UserPlus size={18} />
                  <span>Sign Up</span>
                </motion.div>
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
}

export default Navbar;