import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import FaceScanner from "../components/FaceScanner";
import { Shield, Award, TrendingUp, CheckCircle } from "lucide-react";

function Verify() {
  const [verificationComplete, setVerificationComplete] = useState(false);
  const [verificationData, setVerificationData] = useState(null);
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  const handleSuccess = (data) => {
    setVerificationData(data);
    setVerificationComplete(true);
    
    // Store verification status
    localStorage.setItem("userVerified", "true");
    localStorage.setItem("verificationData", JSON.stringify(data));
    
    // Redirect after 2 seconds
    setTimeout(() => {
      navigate("/dashboard");
    }, 2500);
  };

  const handleError = (error) => {
    console.error("Verification error:", error);
  };

  const handleProgress = (progressValue) => {
    setProgress(progressValue);
  };

  return (
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-premium"
        style={{ padding: "48px", maxWidth: "900px", margin: "0 auto" }}
      >
        {!verificationComplete ? (
          <>
            <div style={{ textAlign: "center", marginBottom: "32px" }}>
              <Shield size={48} color="#667eea" />
              <h2 style={{ fontSize: "32px", marginTop: "16px", marginBottom: "8px" }}>
                Human Identity Verification
              </h2>
              <p style={{ color: "rgba(255,255,255,0.7)" }}>
                Fast, accurate, and resistant to spoofing attempts
              </p>
            </div>

            <FaceScanner 
              onSuccess={handleSuccess}
              onError={handleError}
              onProgress={handleProgress}
            />
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: "center" }}
          >
            <CheckCircle size={80} color="#43e97b" />
            <h2 style={{ fontSize: "28px", marginTop: "20px", color: "#43e97b" }}>
              Verification Complete!
            </h2>
            <p style={{ marginTop: "12px", color: "rgba(255,255,255,0.8)" }}>
              Your identity has been successfully verified.
            </p>
            
            {/* Verification Stats */}
            <div style={{ 
              marginTop: "30px", 
              padding: "20px", 
              background: "rgba(255,255,255,0.05)", 
              borderRadius: "16px",
              textAlign: "left"
            }}>
              <h4 style={{ marginBottom: "12px" }}>Verification Summary</h4>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>Method</p>
                  <p style={{ fontWeight: 600 }}>Liveness Detection + Face Match</p>
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>Timestamp</p>
                  <p style={{ fontWeight: 600 }}>{new Date().toLocaleString()}</p>
                </div>
              </div>
            </div>

            <p style={{ marginTop: "20px", fontSize: "14px", color: "rgba(255,255,255,0.6)" }}>
              Redirecting to dashboard...
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

export default Verify;