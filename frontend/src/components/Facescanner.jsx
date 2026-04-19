import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Webcam from "react-webcam";
import { 
  Camera, 
  Scan, 
  CheckCircle, 
  AlertCircle, 
  RefreshCw, 
  Shield, 
  Eye, 
  Smile, 
  User, 
  Loader,
  Zap,
  Fingerprint,
  Lock,
  Sparkles
} from "lucide-react";

const FaceScanner = ({ onSuccess, onError, onProgress }) => {
  const [step, setStep] = useState("initial"); // initial, scanning, processing, success, error
  const [progress, setProgress] = useState(0);
  const [livenessChecks, setLivenessChecks] = useState({
    eyeBlink: false,
    headMovement: false,
    smile: false,
    lighting: false
  });
  const [currentPrompt, setCurrentPrompt] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const webcamRef = useRef(null);
  const intervalRef = useRef(null);

  // Liveness prompts sequence
  const prompts = [
    { id: "eyeBlink", text: "Blink your eyes twice", icon: Eye, check: () => checkEyeBlink() },
    { id: "headMovement", text: "Slowly turn your head left and right", icon: User, check: () => checkHeadMovement() },
    { id: "smile", text: "Smile naturally", icon: Smile, check: () => checkSmile() },
    { id: "lighting", text: "Ensure proper lighting", icon: Zap, check: () => checkLighting() }
  ];

  // Anti-spoofing detection simulation
  const checkEyeBlink = () => {
    // Simulate eye blink detection
    return new Promise((resolve) => {
      setTimeout(() => resolve(true), 1500);
    });
  };

  const checkHeadMovement = () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(true), 2000);
    });
  };

  const checkSmile = () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(true), 1000);
    });
  };

  const checkLighting = () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(true), 1000);
    });
  };

  const startScanning = async () => {
    setStep("scanning");
    setProgress(0);
    
    // Run liveness checks sequentially
    for (let i = 0; i < prompts.length; i++) {
      const prompt = prompts[i];
      setCurrentPrompt(prompt.text);
      
      // Update progress
      setProgress(((i) / prompts.length) * 100);
      if (onProgress) onProgress(((i) / prompts.length) * 100);
      
      // Perform liveness check
      const result = await prompt.check();
      
      if (result) {
        setLivenessChecks(prev => ({ ...prev, [prompt.id]: true }));
      } else {
        setErrorMessage(`Failed: ${prompt.text}`);
        setStep("error");
        if (onError) onError("Liveness check failed");
        return;
      }
      
      // Small delay between checks
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    setProgress(100);
    if (onProgress) onProgress(100);
    
    // Face capture after liveness checks
    setTimeout(() => {
      captureAndVerify();
    }, 500);
  };

  const captureAndVerify = () => {
    setStep("processing");
    
    // Simulate AI processing
    setTimeout(() => {
      // Random success for demo (90% success rate)
      const isSuccess = Math.random() > 0.1;
      
      if (isSuccess) {
        setStep("success");
        setTimeout(() => {
          if (onSuccess) onSuccess({
            verified: true,
            timestamp: new Date().toISOString(),
            livenessChecks: livenessChecks
          });
        }, 1500);
      } else {
        setErrorMessage("Face verification failed. Please try again.");
        setStep("error");
        if (onError) onError("Verification failed");
      }
    }, 2000);
  };

  const resetScanner = () => {
    setStep("initial");
    setProgress(0);
    setLivenessChecks({
      eyeBlink: false,
      headMovement: false,
      smile: false,
      lighting: false
    });
    setErrorMessage("");
    setCurrentPrompt("");
  };

  const videoConstraints = {
    width: 1280,
    height: 720,
    facingMode: "user"
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <Shield size={32} color="#667eea" />
        <h3 style={styles.title}>Face Verification & Liveness Detection</h3>
        <p style={styles.subtitle}>Anti-spoofing technology | Real human verification</p>
      </div>

      {/* Webcam Section */}
      <div style={styles.webcamContainer}>
        {step !== "success" && (
          <Webcam
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={videoConstraints}
            style={styles.webcam}
            mirrored={true}
          />
        )}
        
        {/* Scanning Overlay */}
        {step === "scanning" && (
          <div style={styles.scanningOverlay}>
            <div style={styles.scanLine} />
            <div style={styles.promptBox}>
              <Sparkles size={20} color="#667eea" />
              <p>{currentPrompt}</p>
            </div>
          </div>
        )}

        {/* Processing Overlay */}
        {step === "processing" && (
          <div style={styles.processingOverlay}>
            <Loader size={48} color="#667eea" className="pulse" />
            <p style={styles.processingText}>AI analyzing facial features...</p>
            <p style={styles.processingSubtext}>Checking against spoofing database</p>
          </div>
        )}

        {/* Success Overlay */}
        {step === "success" && (
          <div style={styles.successOverlay}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <CheckCircle size={80} color="#43e97b" />
            </motion.div>
            <h3 style={styles.successText}>Verification Successful!</h3>
            <p style={styles.successSubtext}>Human identity confirmed</p>
          </div>
        )}

        {/* Error Overlay */}
        {step === "error" && (
          <div style={styles.errorOverlay}>
            <AlertCircle size={64} color="#fa709a" />
            <h3 style={styles.errorText}>Verification Failed</h3>
            <p style={styles.errorSubtext}>{errorMessage}</p>
            <button onClick={resetScanner} style={styles.retryButton}>
              <RefreshCw size={18} /> Try Again
            </button>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      {step !== "initial" && step !== "success" && step !== "error" && (
        <div style={styles.progressContainer}>
          <div style={styles.progressBar}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
              style={styles.progressFill}
            />
          </div>
          <p style={styles.progressText}>{Math.round(progress)}% Complete</p>
        </div>
      )}

      {/* Liveness Checks Status */}
      {step === "scanning" && (
        <div style={styles.checksContainer}>
          <h4 style={styles.checksTitle}>Liveness Checks</h4>
          <div style={styles.checksGrid}>
            {Object.entries(livenessChecks).map(([key, value]) => (
              <div key={key} style={styles.checkItem}>
                {value ? (
                  <CheckCircle size={16} color="#43e97b" />
                ) : (
                  <div style={styles.pendingCircle} />
                )}
                <span style={styles.checkLabel}>
                  {key === "eyeBlink" && "Eye Blink"}
                  {key === "headMovement" && "Head Movement"}
                  {key === "smile" && "Smile Detection"}
                  {key === "lighting" && "Lighting Check"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Anti-Spoofing Info */}
      {step === "initial" && (
        <div style={styles.infoContainer}>
          <div style={styles.infoIcon}>
            <Lock size={24} color="#667eea" />
          </div>
          <div>
            <h4 style={styles.infoTitle}>Advanced Anti-Spoofing Protection</h4>
            <p style={styles.infoText}>
              Our system detects and prevents: printed photos, screen captures, 
              masks, deepfakes, and static images.
            </p>
          </div>
        </div>
      )}

      {/* Action Button */}
      {step === "initial" && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={startScanning}
          style={styles.startButton}
        >
          <Camera size={20} />
          Start Face Verification
        </motion.button>
      )}
    </div>
  );
};

const styles = {
  container: {
    width: "100%",
    maxWidth: "800px",
    margin: "0 auto",
    padding: "24px",
  },
  header: {
    textAlign: "center",
    marginBottom: "24px",
  },
  title: {
    fontSize: "24px",
    marginTop: "12px",
    marginBottom: "8px",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
  },
  subtitle: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.6)",
  },
  webcamContainer: {
    position: "relative",
    borderRadius: "24px",
    overflow: "hidden",
    background: "#000",
    marginBottom: "24px",
    aspectRatio: "16/9",
  },
  webcam: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  scanningOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  scanLine: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: "linear-gradient(90deg, transparent, #667eea, transparent)",
    animation: "scan 2s linear infinite",
  },
  promptBox: {
    background: "rgba(0,0,0,0.8)",
    padding: "16px 24px",
    borderRadius: "50px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    backdropFilter: "blur(10px)",
  },
  processingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.8)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "16px",
  },
  processingText: {
    fontSize: "18px",
    fontWeight: 500,
  },
  processingSubtext: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.6)",
  },
  successOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(67,233,123,0.9)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "16px",
  },
  successText: {
    fontSize: "24px",
    fontWeight: 700,
    color: "#fff",
  },
  successSubtext: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.9)",
  },
  errorOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(250,112,154,0.9)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "16px",
  },
  errorText: {
    fontSize: "24px",
    fontWeight: 700,
    color: "#fff",
  },
  errorSubtext: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.9)",
  },
  retryButton: {
    background: "white",
    border: "none",
    padding: "12px 24px",
    borderRadius: "50px",
    color: "#fa709a",
    fontWeight: 600,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginTop: "16px",
  },
  progressContainer: {
    marginBottom: "24px",
  },
  progressBar: {
    background: "rgba(255,255,255,0.1)",
    borderRadius: "10px",
    height: "8px",
    overflow: "hidden",
  },
  progressFill: {
    background: "linear-gradient(90deg, #667eea, #764ba2)",
    height: "100%",
    borderRadius: "10px",
    transition: "width 0.3s ease",
  },
  progressText: {
    fontSize: "12px",
    textAlign: "center",
    marginTop: "8px",
    color: "rgba(255,255,255,0.6)",
  },
  checksContainer: {
    background: "rgba(255,255,255,0.05)",
    borderRadius: "16px",
    padding: "20px",
    marginBottom: "24px",
  },
  checksTitle: {
    fontSize: "14px",
    fontWeight: 500,
    marginBottom: "12px",
    color: "rgba(255,255,255,0.8)",
  },
  checksGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
    gap: "12px",
  },
  checkItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  pendingCircle: {
    width: "16px",
    height: "16px",
    borderRadius: "50%",
    border: "2px solid rgba(255,255,255,0.3)",
  },
  checkLabel: {
    fontSize: "13px",
    color: "rgba(255,255,255,0.7)",
  },
  infoContainer: {
    background: "rgba(102,126,234,0.1)",
    borderRadius: "16px",
    padding: "20px",
    display: "flex",
    gap: "16px",
    marginBottom: "24px",
    border: "1px solid rgba(102,126,234,0.3)",
  },
  infoIcon: {
    flexShrink: 0,
  },
  infoTitle: {
    fontSize: "14px",
    fontWeight: 600,
    marginBottom: "4px",
  },
  infoText: {
    fontSize: "13px",
    color: "rgba(255,255,255,0.7)",
    lineHeight: "1.5",
  },
  startButton: {
    width: "100%",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    border: "none",
    padding: "16px",
    borderRadius: "50px",
    color: "white",
    fontWeight: 600,
    fontSize: "16px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    transition: "all 0.3s ease",
  },
};

// Add keyframes animation
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes scan {
    0% { transform: translateY(0); }
    100% { transform: translateY(100vh); }
  }
  .pulse {
    animation: pulse 1.5s ease-in-out infinite;
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(1.1); }
  }
`;
document.head.appendChild(styleSheet);

export default FaceScanner;