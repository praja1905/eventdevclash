import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import axios from "axios";
import { User, Mail, Phone, Lock, MapPin, UserPlus } from "lucide-react";

function Signup() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    address: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters!");
      return;
    }

    setLoading(true);

    try {
      const { confirmPassword, ...userData } = formData;
      const response = await axios.post("http://localhost:5000/api/auth/register", userData);
      
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        toast.success("Registration successful! 🎉");
        // ✅ REDIRECT TO VERIFICATION PAGE (NOT DASHBOARD)
        setTimeout(() => navigate("/verify-identity"), 1500);
      }
    } catch (error) {
      console.error("Signup error:", error);
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Registration failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={styles.card}
      >
        <div style={styles.header}>
          <UserPlus size={48} color="#667eea" />
          <h1 style={styles.title}>Create Account</h1>
          <p style={styles.subtitle}>Join TrustSphere today</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={styles.inputGroup}>
            <User size={20} color="#667eea" />
            <input
              type="text"
              placeholder="Full Name"
              style={styles.input}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <Mail size={20} color="#667eea" />
            <input
              type="email"
              placeholder="Email Address"
              style={styles.input}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <Phone size={20} color="#667eea" />
            <input
              type="tel"
              placeholder="Phone Number"
              style={styles.input}
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <Lock size={20} color="#667eea" />
            <input
              type="password"
              placeholder="Password (min 6 characters)"
              style={styles.input}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <Lock size={20} color="#667eea" />
            <input
              type="password"
              placeholder="Confirm Password"
              style={styles.input}
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <MapPin size={20} color="#667eea" />
            <input
              type="text"
              placeholder="Address"
              style={styles.input}
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              required
            />
          </div>

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p style={styles.footer}>
          Already have an account? <Link to="/login" style={styles.link}>Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "calc(100vh - 80px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px",
    background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
  },
  card: {
    maxWidth: "500px",
    width: "100%",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(20px)",
    borderRadius: "32px",
    padding: "40px",
    border: "1px solid rgba(255,255,255,0.1)",
  },
  header: { textAlign: "center", marginBottom: "32px" },
  title: { fontSize: "32px", marginTop: "16px", color: "white" },
  subtitle: { color: "rgba(255,255,255,0.7)", marginTop: "8px" },
  inputGroup: {
    marginBottom: "16px",
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  input: {
    width: "100%",
    padding: "12px 16px 12px 44px",
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "12px",
    color: "white",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    border: "none",
    borderRadius: "12px",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "20px",
  },
  footer: { textAlign: "center", marginTop: "24px", color: "rgba(255,255,255,0.6)" },
  link: { color: "#667eea", textDecoration: "none" },
};

export default Signup;