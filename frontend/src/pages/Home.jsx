import { motion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  Shield, Users, Briefcase, Calendar, TrendingUp, Award, 
  Lock, Sparkles, ChevronRight, ArrowUpRight, 
  CheckCircle, Eye, Fingerprint, Heart, Zap, Star
} from "lucide-react";
import { useRef } from "react";

function Home() {
  const navigate = useNavigate();
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.5]);

  const features = [
    { 
      icon: Fingerprint, 
      title: "Biometric Identity", 
      desc: "Advanced liveness detection with 99.9% accuracy", 
      color: "#7B68EE",
      badge: "AI-Powered"
    },
    { 
      icon: Briefcase, 
      title: "Enterprise Verification", 
      desc: "Comprehensive business validation & ownership proof", 
      color: "#00D4FF",
      badge: "Enterprise"
    },
    { 
      icon: Calendar, 
      title: "Trusted Events", 
      desc: "Escrow-protected payments & fraud prevention", 
      color: "#FF6B9D",
      badge: "Secure"
    },
    { 
      icon: TrendingUp, 
      title: "Direct Investment", 
      desc: "Owner-to-investor with zero intermediaries", 
      color: "#00E5A0",
      badge: "Direct"
    },
    { 
      icon: Users, 
      title: "Professional Network", 
      desc: "Curated connections with verified leaders", 
      color: "#FFB347",
      badge: "Elite"
    },
    { 
      icon: Award, 
      title: "Smart Promotion", 
      desc: "AI-driven targeted reach & analytics", 
      color: "#FF6B6B",
      badge: "AI-Driven"
    },
  ];

  const stats = [
    { number: "10,000+", label: "Verified Users", trend: "+45%" },
    { number: "$5.2M+", label: "Protected Volume", trend: "+128%" },
    { number: "99.97%", label: "Fraud Prevention", trend: "Industry Best" },
    { number: "24/7", label: "Security Monitoring", trend: "Real-time" },
  ];

  return (
    <div ref={targetRef} style={{ overflowX: "hidden" }}>
      {/* Hero Section */}
      <div style={{ 
        minHeight: "90vh", 
        display: "flex", 
        alignItems: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Subtle Background Elements */}
        <div style={{ 
          position: "absolute", 
          top: "15%", 
          left: "-10%", 
          width: "500px", 
          height: "500px", 
          background: "radial-gradient(circle, rgba(123,104,238,0.08) 0%, transparent 70%)", 
          borderRadius: "50%",
          animation: "fadeIn 2s ease-out"
        }} />
        <div style={{ 
          position: "absolute", 
          bottom: "10%", 
          right: "-5%", 
          width: "400px", 
          height: "400px", 
          background: "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)", 
          borderRadius: "50%",
          animation: "fadeIn 2.5s ease-out"
        }} />
        
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Elegant Trust Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="badge-subtle"
              style={{ 
                display: "inline-flex", 
                alignItems: "center", 
                gap: "8px",
                marginBottom: "32px"
              }}
            >
              <Sparkles size={14} />
              <span>TrustScore 98.7 — Industry Leading</span>
            </motion.div>
            
            <h1 style={{ marginBottom: "24px" }}>
              Build Trust in a
              <span className="gradient-text" style={{ display: "block", marginTop: "8px" }}>Decentralized World</span>
            </h1>
            
            <p style={{ 
              fontSize: "18px", 
              color: "rgba(255,255,255,0.55)", 
              marginBottom: "48px", 
              maxWidth: "520px",
              lineHeight: "1.6",
              fontWeight: 400
            }}>
              The complete ecosystem for verified identity, company authenticity, 
              trusted events, and direct investment.
            </p>
            
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                className="btn-gradient"
                onClick={() => navigate("/verify-identity")}
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                Get Verified <ArrowUpRight size={16} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                className="btn-primary"
                onClick={() => navigate("/network")}
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                Explore Network <ChevronRight size={16} />
              </motion.button>
            </div>

            {/* Elegant Trust Indicators */}
            <div style={{ 
              display: "flex", 
              gap: "32px", 
              marginTop: "64px",
              flexWrap: "wrap",
              borderTop: "1px solid rgba(255,255,255,0.04)",
              paddingTop: "32px"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Shield size={18} color="rgba(255,255,255,0.3)" />
                <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>ISO 27001</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Lock size={18} color="rgba(255,255,255,0.3)" />
                <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>GDPR Compliant</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Eye size={18} color="rgba(255,255,255,0.3)" />
                <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>24/7 Monitoring</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Section - Minimal */}
      <div style={{ padding: "60px 5%", borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
          gap: "40px", 
          maxWidth: "1000px", 
          margin: "0 auto" 
        }}>
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              style={{ textAlign: "center" }}
            >
              <h2 style={{ fontSize: "36px", fontWeight: 500, marginBottom: "8px" }}>{stat.number}</h2>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px", marginBottom: "4px" }}>{stat.label}</p>
              <span style={{ color: "#00E5A0", fontSize: "12px" }}>{stat.trend}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Features Grid - Elegant */}
      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "64px" }}
        >
          <span className="badge-subtle" style={{ display: "inline-block", marginBottom: "16px" }}>CAPABILITIES</span>
          <h2 style={{ marginBottom: "16px" }}>
            Complete Trust<br />Infrastructure
          </h2>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.45)", maxWidth: "480px", margin: "0 auto" }}>
            Everything you need to build trust in the digital economy
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="card-elegant"
              style={{
                padding: "28px",
                cursor: "pointer",
              }}
              onClick={() => {
                const routes = {
                  "Biometric Identity": "/verify-identity",
                  "Enterprise Verification": "/verify-company",
                  "Trusted Events": "/events",
                  "Direct Investment": "/investment",
                  "Professional Network": "/network",
                  "Smart Promotion": "/promotion"
                };
                navigate(routes[feature.title]);
              }}
            >
              <feature.icon size={32} color={feature.color} style={{ marginBottom: "20px" }} />
              <h3 style={{ fontSize: "18px", marginBottom: "8px", fontWeight: 500 }}>{feature.title}</h3>
              <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "14px", lineHeight: "1.5", marginBottom: "16px" }}>{feature.desc}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="badge-subtle">{feature.badge}</span>
                <ChevronRight size={16} color="rgba(255,255,255,0.3)" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Elegant CTA Section */}
      <div style={{ textAlign: "center", padding: "80px 5%", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Heart size={32} color="#7B68EE" style={{ marginBottom: "24px", opacity: 0.6 }} />
          <h2 style={{ fontSize: "28px", marginBottom: "16px", fontWeight: 500 }}>Ready to build trust?</h2>
          <p style={{ color: "rgba(255,255,255,0.45)", marginBottom: "32px" }}>
            Join thousands of verified professionals
          </p>
          <button 
            className="btn-gradient" 
            onClick={() => navigate("/signup")}
            style={{ padding: "12px 32px" }}
          >
            Get Started
          </button>
        </motion.div>
      </div>
    </div>
  );
}

export default Home;