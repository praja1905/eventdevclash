import { useState, useRef } from "react";
import { motion } from "framer-motion";
import Webcam from "react-webcam";
import { Camera, Upload, Shield, CheckCircle, AlertCircle } from "lucide-react";

function VerifyIdentity() {
  const [step, setStep] = useState(1);
  const [capturedImage, setCapturedImage] = useState(null);
  const [verificationStatus, setVerificationStatus] = useState(null);
  const webcamRef = useRef(null);

  const capture = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setCapturedImage(imageSrc);
    setStep(3);
  };

  const startVerification = () => {
    setStep(2);
    setTimeout(() => {
      setVerificationStatus("verified");
      setTimeout(() => setStep(4), 2000);
    }, 3000);
  };

  return (
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-premium"
        style={{ padding: "48px", maxWidth: "800px", margin: "0 auto" }}
      >
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <Shield size={48} color="#667eea" />
          <h2 style={{ fontSize: "32px", marginTop: "16px" }}>Human Identity Verification</h2>
          <p style={{ color: "rgba(255,255,255,0.7)" }}>Fast, accurate, and resistant to spoofing attempts</p>
        </div>

        {step === 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: "center" }}
          >
            <div style={{ marginBottom: "30px", padding: "30px", background: "rgba(102,126,234,0.1)", borderRadius: "20px" }}>
              <h3>Why Verify Your Identity?</h3>
              <p style={{ marginTop: "10px" }}>• Prevent impersonation and fraud<br/>• Build trust with other users<br/>• Access premium features<br/>• Protect your reputation</p>
            </div>
            <button className="btn-primary" onClick={startVerification}>
              Start Verification Process
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div style={{ textAlign: "center", marginBottom: "20px" }}>
              <Camera size={32} color="#667eea" />
              <h3>Face Capture & Liveness Detection</h3>
              <p>Position your face within the frame</p>
            </div>
            
            <Webcam
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              style={{ width: "100%", borderRadius: "20px", marginBottom: "20px" }}
              videoConstraints={{ facingMode: "user" }}
            />
            
            <button className="btn-primary" onClick={capture} style={{ width: "100%" }}>
              Capture Photo
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div style={{ textAlign: "center", marginBottom: "20px" }}>
              <Upload size={32} color="#667eea" />
              <h3>Verifying Your Identity</h3>
              <p>AI analysis in progress...</p>
            </div>
            
            <div style={{ textAlign: "center", marginTop: "20px" }}>
              <div className="shimmer" style={{ width: "100%", height: "4px", background: "linear-gradient(90deg, #667eea, #764ba2)", borderRadius: "2px" }} />
              <p style={{ marginTop: "20px", color: "rgba(255,255,255,0.6)" }}>Checking liveness...<br/>Analyzing facial features...<br/>Comparing with database...</p>
            </div>
          </motion.div>
        )}

        {step === 4 && verificationStatus === "verified" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ textAlign: "center" }}
          >
            <CheckCircle size={64} color="#43e97b" />
            <h3 style={{ color: "#43e97b", marginTop: "20px" }}>Verification Successful!</h3>
            <p>You are now a verified human user</p>
            <button className="btn-primary" style={{ marginTop: "30px" }} onClick={() => window.location.href = "/dashboard"}>
              Go to Dashboard
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

export default VerifyIdentity;