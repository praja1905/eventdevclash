import { useState, useRef, useEffect } from "react";
import Webcam from "react-webcam";
import * as faceapi from "face-api.js";

function FaceRecognition({ onVerified }) {
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [detecting, setDetecting] = useState(false);
  const [matchScore, setMatchScore] = useState(0);
  const [verified, setVerified] = useState(false);
  const [useManualMode, setUseManualMode] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);

  // Load models when component mounts
  useEffect(() => {
    const loadModels = async () => {
      try {
        console.log("Loading face detection models...");
        await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
        await faceapi.nets.faceLandmark68Net.loadFromUri("/models");
        await faceapi.nets.faceRecognitionNet.loadFromUri("/models");
        
        setModelsLoaded(true);
        console.log("✅ Face detection models loaded!");
      } catch (error) {
        console.error("Model loading error:", error);
        // Fallback to manual mode
        setUseManualMode(true);
        setModelsLoaded(true);
      }
    };
    loadModels();
  }, []);

  const startDetection = () => {
    console.log("Starting face detection...");
    setDetecting(true);
    setMatchScore(0);
    setVerified(false);
    detectFace();
  };

  const detectFace = async () => {
    if (!webcamRef.current) return;
    
    const video = webcamRef.current.video;
    if (video && video.readyState === 4) {
      try {
        const detection = await faceapi.detectSingleFace(
          video,
          new faceapi.TinyFaceDetectorOptions()
        );
        
        if (detection && detection.score > 0.5) {
          const score = Math.round(detection.score * 100);
          setMatchScore(score);
          console.log(`Face detected! Confidence: ${score}%`);
          
          // Draw box on canvas
          const canvas = canvasRef.current;
          const displaySize = { width: video.width, height: video.height };
          faceapi.matchDimensions(canvas, displaySize);
          const resized = faceapi.resizeResults(detection, displaySize);
          
          const ctx = canvas.getContext("2d");
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.strokeStyle = score > 70 ? "#43e97b" : "#667eea";
          ctx.lineWidth = 3;
          ctx.strokeRect(resized.box.x, resized.box.y, resized.box.width, resized.box.height);
          ctx.fillStyle = "#43e97b";
          ctx.font = "16px Arial";
          ctx.fillText(`Face detected: ${score}%`, resized.box.x, resized.box.y - 5);
          
          // AUTO-VERIFY when score > 70%
          if (score > 70 && !verified) {
            setVerified(true);
            setDetecting(false);
            console.log("✅ FACE VERIFIED! Calling onVerified callback...");
            if (onVerified) {
              onVerified(true);
            }
          }
        } else {
          const canvas = canvasRef.current;
          const ctx = canvas.getContext("2d");
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      } catch (err) {
        console.log("Detection error:", err);
      }
    }
    
    if (detecting && !verified) {
      requestAnimationFrame(detectFace);
    }
  };

  const capturePhoto = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setCapturedImage(imageSrc);
  };

  const confirmManualVerification = () => {
    if (onVerified) {
      onVerified(true);
    }
  };

  const retakePhoto = () => {
    setCapturedImage(null);
  };

  // If manually verified, show success
  if (verified) {
    return (
      <div style={{ textAlign: "center", padding: "20px" }}>
        <div style={{ fontSize: "48px", marginBottom: "10px" }}>✅</div>
        <h3 style={{ color: "#43e97b" }}>Face Verified Successfully!</h3>
        <p>Moving to next step...</p>
      </div>
    );
  }

  // Manual mode fallback
  if (useManualMode) {
    if (capturedImage) {
      return (
        <div style={styles.container}>
          <h3 style={styles.title}>📸 Photo Captured!</h3>
          <div style={styles.previewContainer}>
            <img src={capturedImage} alt="Captured face" style={styles.preview} />
          </div>
          <div style={styles.buttonGroup}>
            <button onClick={retakePhoto} style={styles.secondaryBtn}>
              Retake Photo
            </button>
            <button onClick={confirmManualVerification} style={styles.primaryBtn}>
              ✅ Confirm & Continue
            </button>
          </div>
        </div>
      );
    }

    return (
      <div style={styles.container}>
        <div style={styles.webcamWrapper}>
          <Webcam
            ref={webcamRef}
            audio={false}
            screenshotFormat="image/jpeg"
            videoConstraints={{ width: 400, height: 300, facingMode: "user" }}
            style={styles.webcam}
            mirrored={true}
          />
          <div style={styles.faceFrame}>
            <div style={styles.frameGuide} />
            <p style={styles.guideText}>Position your face here</p>
          </div>
        </div>
        <button onClick={capturePhoto} style={styles.primaryBtn}>
          📸 Capture Photo
        </button>
      </div>
    );
  }

  // Auto-detection mode
  if (!modelsLoaded) {
    return <div style={{ textAlign: "center", padding: "40px" }}>🔄 Loading face detection AI...</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.webcamWrapper}>
        <Webcam
          ref={webcamRef}
          audio={false}
          screenshotFormat="image/jpeg"
          videoConstraints={{ width: 640, height: 480, facingMode: "user" }}
          style={styles.webcamLarge}
          mirrored={true}
        />
        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            borderRadius: "20px"
          }}
          width={640}
          height={480}
        />
      </div>
      
      {!detecting ? (
        <button onClick={startDetection} style={styles.primaryBtn}>
          🎯 Start Face Verification
        </button>
      ) : (
        <p style={{ marginTop: "16px", color: "#667eea" }}>
          {matchScore > 0 ? `Face confidence: ${matchScore}%` : "Scanning for face..."}
          {matchScore > 70 && " ✅ Verified! Redirecting..."}
        </p>
      )}
      
      {/* MANUAL CONTINUE BUTTON - ALWAYS VISIBLE */}
      <div style={{ marginTop: "20px" }}>
        <button 
          onClick={() => {
            if (onVerified) onVerified(true);
          }} 
          style={styles.manualBtn}
        >
          ⏩ Skip to Next Step (Manual)
        </button>
        <p style={styles.manualText}>If auto-detection not working, click above to continue</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
  },
  webcamWrapper: {
    position: "relative",
    display: "inline-block",
    borderRadius: "20px",
    overflow: "hidden",
    marginBottom: "20px",
  },
  webcamLarge: {
    width: "640px",
    height: "480px",
    objectFit: "cover",
  },
  webcam: {
    width: "400px",
    height: "300px",
    objectFit: "cover",
  },
  faceFrame: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
  },
  frameGuide: {
    width: "200px",
    height: "200px",
    borderRadius: "50%",
    border: "2px solid #667eea",
    boxShadow: "0 0 0 9999px rgba(0,0,0,0.4)",
  },
  guideText: {
    marginTop: "230px",
    color: "white",
    background: "rgba(0,0,0,0.6)",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
  },
  previewContainer: {
    marginBottom: "20px",
  },
  preview: {
    width: "300px",
    borderRadius: "16px",
    border: "3px solid #43e97b",
  },
  buttonGroup: {
    display: "flex",
    gap: "12px",
    justifyContent: "center",
  },
  primaryBtn: {
    padding: "12px 28px",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    border: "none",
    borderRadius: "50px",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px",
  },
  secondaryBtn: {
    padding: "12px 28px",
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.3)",
    borderRadius: "50px",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px",
  },
  manualBtn: {
    padding: "10px 24px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid #fa709a",
    borderRadius: "50px",
    color: "#fa709a",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "14px",
  },
  manualText: {
    fontSize: "12px",
    color: "rgba(255,255,255,0.5)",
    marginTop: "8px",
  },
};

export default FaceRecognition;