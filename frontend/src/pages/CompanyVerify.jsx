import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  Building, Mail, Globe, FileText, Shield, CheckCircle, 
  AlertCircle, Award, Zap, TrendingUp, 
  Lock, Sparkles, ArrowRight, RefreshCw, X
} from "lucide-react";
import { toast } from "react-toastify";
import axios from "axios";

// Custom LinkedIn icon
const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

function CompanyVerify() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [verificationStatus, setVerificationStatus] = useState(null);
  const [formData, setFormData] = useState({
    companyName: "",
    registrationNumber: "",
    companyEmail: "",
    website: "",
    linkedinCompanyUrl: ""
  });
  
  const token = localStorage.getItem("token");

  // Check existing verification on load
  useEffect(() => {
    checkStatus();
  }, []);

  const checkStatus = async () => {
    if (!token) return;
    try {
      const res = await axios.get("http://localhost:5000/api/company-verification/status", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.hasVerification) {
        setVerificationStatus(res.data);
        if (res.data.verificationStatus === "verified") {
          setStep(4);
        }
      }
    } catch (error) {
      console.error("Status check error:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.companyName) {
      toast.error("Company name is required");
      return;
    }
    if (!formData.companyEmail) {
      toast.error("Company email is required");
      return;
    }
    
    setLoading(true);
    setStep(2);
    
    try {
      const response = await axios.post(
        "http://localhost:5000/api/company-verification/submit",
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      console.log("API Response:", response.data);
      setAiAnalysis(response.data);
      
      toast.success("AI analysis complete!");
      setTimeout(() => setStep(3), 2000);
      
    } catch (error) {
      console.error("Submit error:", error.response?.data);
      toast.error(error.response?.data?.message || "Submission failed");
      setStep(1);
    } finally {
      setLoading(false);
    }
  };

  // Success state
  if (verificationStatus?.verificationStatus === "verified") {
    return (
      <div style={styles.container}>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={styles.successCard}>
          <div style={styles.successIcon}>🏆</div>
          <h1 style={styles.successTitle}>Company Verified!</h1>
          <p style={styles.successText}>
            <strong>{verificationStatus.companyName}</strong> has been officially verified.
          </p>
          <div style={styles.verificationBadge}>
            <Shield size={20} color="#00E5A0" />
            <span>Verified Business Entity</span>
          </div>
          <button style={styles.dashboardBtn} onClick={() => navigate("/dashboard")}>
            Go to Dashboard <ArrowRight size={18} />
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.heroSection}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} style={styles.header}>
          <div style={styles.headerIcon}><Building size={56} color="#7B68EE" /></div>
          <h1 style={styles.title}>Verify Your Company</h1>
          <p style={styles.subtitle}>AI-powered verification to establish trust</p>
        </motion.div>

        {/* Step Indicator */}
        <div style={styles.stepsContainer}>
          <div style={{ ...styles.step, background: step >= 1 ? "#7B68EE" : "rgba(255,255,255,0.1)" }}>
            <span>1</span><span style={styles.stepLabel}>Details</span>
          </div>
          <div style={{ ...styles.stepLine, background: step >= 2 ? "#7B68EE" : "rgba(255,255,255,0.1)" }} />
          <div style={{ ...styles.step, background: step >= 2 ? "#7B68EE" : "rgba(255,255,255,0.1)" }}>
            <span>2</span><span style={styles.stepLabel}>AI Analysis</span>
          </div>
          <div style={{ ...styles.stepLine, background: step >= 3 ? "#7B68EE" : "rgba(255,255,255,0.1)" }} />
          <div style={{ ...styles.step, background: step >= 3 ? "#7B68EE" : "rgba(255,255,255,0.1)" }}>
            <span>3</span><span style={styles.stepLabel}>Verify</span>
          </div>
        </div>

        {/* Step 1: Company Details Form */}
        {step === 1 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={styles.formCard}>
            <form onSubmit={handleSubmit}>
              <div style={styles.inputGroup}>
                <Building size={18} color="#7B68EE" />
                <input type="text" placeholder="Company Name" style={styles.input} value={formData.companyName} onChange={(e) => setFormData({...formData, companyName: e.target.value})} required />
              </div>
              <div style={styles.inputGroup}>
                <FileText size={18} color="#7B68EE" />
                <input type="text" placeholder="Registration Number (Optional)" style={styles.input} value={formData.registrationNumber} onChange={(e) => setFormData({...formData, registrationNumber: e.target.value})} />
              </div>
              <div style={styles.inputGroup}>
                <Mail size={18} color="#7B68EE" />
                <input type="email" placeholder="Company Email (you@company.com)" style={styles.input} value={formData.companyEmail} onChange={(e) => setFormData({...formData, companyEmail: e.target.value})} required />
              </div>
              <div style={styles.inputGroup}>
                <Globe size={18} color="#7B68EE" />
                <input type="url" placeholder="Company Website" style={styles.input} value={formData.website} onChange={(e) => setFormData({...formData, website: e.target.value})} />
              </div>
              <div style={styles.inputGroup}>
                <LinkedinIcon />
                <input type="url" placeholder="LinkedIn Company Page URL" style={styles.input} value={formData.linkedinCompanyUrl} onChange={(e) => setFormData({...formData, linkedinCompanyUrl: e.target.value})} />
              </div>
              <div style={styles.aiInfoBox}>
                <Zap size={20} color="#FFB347" />
                <div><strong>AI Verification in Action</strong><p>Analyzes: Email domain, website match, LinkedIn presence, business registry</p></div>
              </div>
              <button type="submit" style={styles.submitBtn} disabled={loading}>
                {loading ? "Analyzing..." : "Start AI Verification"} <Sparkles size={16} />
              </button>
            </form>
          </motion.div>
        )}

        {/* Step 2: AI Analysis Results */}
        {step === 2 && aiAnalysis && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={styles.aiResultCard}>
            <div style={styles.aiHeader}>
              <div style={styles.aiIcon}>🤖</div>
              <h2>AI Trust Analysis</h2>
              <div style={styles.trustScoreCircle}>
                <span style={styles.trustScoreNumber}>{aiAnalysis.aiTrustScore || 0}</span>
                <span style={styles.trustScoreLabel}>/100</span>
              </div>
            </div>
            <div style={styles.riskBadgeContainer}>
              <div style={{ ...styles.riskBadge, background: aiAnalysis.aiTrustScore >= 70 ? "rgba(0,229,160,0.15)" : aiAnalysis.aiTrustScore >= 40 ? "rgba(255,180,71,0.15)" : "rgba(255,107,107,0.15)" }}>
                {aiAnalysis.aiTrustScore >= 70 ? "✅ Low Risk" : aiAnalysis.aiTrustScore >= 40 ? "⚠️ Medium Risk" : "🔴 High Risk"}
              </div>
            </div>
            <div style={styles.factorsGrid}>
              {aiAnalysis.aiFactors?.map((factor, i) => (
                <div key={i} style={styles.factorCard}>
                  <div style={styles.factorHeader}>
                    <span style={{ ...styles.factorStatus, background: factor.status === "verified" ? "rgba(0,229,160,0.2)" : factor.status === "warning" ? "rgba(255,180,71,0.2)" : "rgba(255,107,107,0.2)" }}>
                      {factor.status === "verified" ? "✓" : factor.status === "warning" ? "!" : "✗"}
                    </span>
                    <span style={styles.factorName}>{factor.name}</span>
                    <span style={styles.factorScore}>{factor.score}/30</span>
                  </div>
                  <p style={styles.factorMessage}>{factor.message}</p>
                </div>
              ))}
            </div>
            <div style={styles.actionButtons}>
              <button style={styles.backBtn} onClick={() => setStep(1)}>Edit Details</button>
              <button style={styles.continueBtn} onClick={() => setStep(3)}>Continue <ArrowRight size={16} /></button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Email Verification */}
        {step === 3 && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={styles.emailCard}>
            <div style={styles.emailIcon}>📧</div>
            <h2 style={styles.emailTitle}>Verify Your Company Email</h2>
            <p style={styles.emailText}>We've sent a verification link to <strong>{formData.companyEmail}</strong></p>
            <div style={styles.emailSteps}>
              <div style={styles.emailStep}><span>1</span><span>Open your company email inbox</span></div>
              <div style={styles.emailStep}><span>2</span><span>Click the verification link sent by TrustSphere</span></div>
              <div style={styles.emailStep}><span>3</span><span>Your company will be instantly verified</span></div>
            </div>
            <div style={styles.resendBox}>
              <Lock size={16} color="#00D4FF" />
              <span>Didn't receive email? </span>
              <button style={styles.resendBtn}>Click to resend</button>
            </div>
            <button style={styles.checkStatusBtn} onClick={checkStatus}><RefreshCw size={16} /> Check Verification Status</button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", background: "linear-gradient(135deg, #0a0a0a 0%, #0f0f1a 50%, #0a0a0f 100%)", padding: "60px 5%" },
  heroSection: { maxWidth: "900px", margin: "0 auto" },
  header: { textAlign: "center", marginBottom: "48px" },
  headerIcon: { display: "inline-block", marginBottom: "20px" },
  title: { fontSize: "48px", fontWeight: 700, background: "linear-gradient(135deg, #fff, #7B68EE, #00D4FF)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", marginBottom: "16px" },
  subtitle: { fontSize: "18px", color: "rgba(255,255,255,0.6)" },
  stepsContainer: { display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "48px", gap: "20px" },
  step: { width: "80px", height: "80px", borderRadius: "50%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px", fontSize: "24px", fontWeight: "bold", color: "white" },
  stepLabel: { fontSize: "11px", fontWeight: "normal" },
  stepLine: { width: "60px", height: "3px", borderRadius: "2px" },
  formCard: { background: "rgba(15,15,25,0.8)", backdropFilter: "blur(20px)", borderRadius: "32px", padding: "40px", border: "1px solid rgba(255,255,255,0.08)" },
  inputGroup: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px", background: "rgba(255,255,255,0.05)", borderRadius: "16px", padding: "4px 16px", border: "1px solid rgba(255,255,255,0.1)" },
  input: { flex: 1, background: "transparent", border: "none", padding: "16px 0", color: "white", fontSize: "15px", outline: "none" },
  aiInfoBox: { display: "flex", gap: "12px", padding: "16px", background: "rgba(255,180,71,0.08)", borderRadius: "16px", marginBottom: "24px", border: "1px solid rgba(255,180,71,0.2)" },
  submitBtn: { width: "100%", padding: "16px", background: "linear-gradient(135deg, #7B68EE, #00D4FF)", border: "none", borderRadius: "100px", color: "white", fontWeight: 600, fontSize: "16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" },
  aiResultCard: { background: "rgba(15,15,25,0.8)", backdropFilter: "blur(20px)", borderRadius: "32px", padding: "40px", border: "1px solid rgba(255,255,255,0.08)" },
  aiHeader: { textAlign: "center", marginBottom: "32px" },
  aiIcon: { fontSize: "48px", marginBottom: "16px" },
  trustScoreCircle: { display: "inline-flex", flexDirection: "column", alignItems: "center", justifyContent: "center", width: "100px", height: "100px", borderRadius: "50%", background: "linear-gradient(135deg, #7B68EE, #00D4FF)", marginTop: "20px" },
  trustScoreNumber: { fontSize: "36px", fontWeight: "bold", color: "white" },
  trustScoreLabel: { fontSize: "14px", color: "rgba(255,255,255,0.8)" },
  riskBadgeContainer: { textAlign: "center", marginBottom: "32px" },
  riskBadge: { display: "inline-block", padding: "8px 20px", borderRadius: "100px", fontSize: "14px", fontWeight: 500 },
  factorsGrid: { display: "flex", flexDirection: "column", gap: "12px", marginBottom: "32px" },
  factorCard: { background: "rgba(255,255,255,0.03)", borderRadius: "16px", padding: "16px", border: "1px solid rgba(255,255,255,0.05)" },
  factorHeader: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" },
  factorStatus: { width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px" },
  factorName: { flex: 1, fontWeight: 500 },
  factorScore: { fontSize: "14px", color: "#7B68EE" },
  factorMessage: { fontSize: "13px", color: "rgba(255,255,255,0.5)", marginLeft: "36px" },
  actionButtons: { display: "flex", gap: "16px" },
  backBtn: { flex: 1, padding: "14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "100px", color: "white", cursor: "pointer" },
  continueBtn: { flex: 1, padding: "14px", background: "linear-gradient(135deg, #7B68EE, #00D4FF)", border: "none", borderRadius: "100px", color: "white", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" },
  emailCard: { background: "rgba(15,15,25,0.8)", backdropFilter: "blur(20px)", borderRadius: "32px", padding: "48px", textAlign: "center", border: "1px solid rgba(255,255,255,0.08)" },
  emailIcon: { fontSize: "64px", marginBottom: "24px" },
  emailTitle: { fontSize: "28px", marginBottom: "16px" },
  emailText: { color: "rgba(255,255,255,0.7)", marginBottom: "32px" },
  emailSteps: { textAlign: "left", marginBottom: "32px", padding: "20px", background: "rgba(0,212,255,0.05)", borderRadius: "20px" },
  emailStep: { display: "flex", alignItems: "center", gap: "16px", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" },
  resendBox: { display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "16px", background: "rgba(255,255,255,0.03)", borderRadius: "16px", marginBottom: "20px" },
  resendBtn: { background: "none", border: "none", color: "#00D4FF", cursor: "pointer" },
  checkStatusBtn: { width: "100%", padding: "14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "100px", color: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" },
  successCard: { maxWidth: "600px", margin: "0 auto", background: "rgba(15,15,25,0.8)", backdropFilter: "blur(20px)", borderRadius: "32px", padding: "48px", textAlign: "center", border: "1px solid rgba(0,229,160,0.3)" },
  successIcon: { fontSize: "80px", marginBottom: "24px" },
  successTitle: { fontSize: "36px", marginBottom: "16px" },
  successText: { color: "rgba(255,255,255,0.7)", marginBottom: "24px" },
  verificationBadge: { display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(0,229,160,0.15)", padding: "8px 20px", borderRadius: "100px", marginBottom: "24px" },
  dashboardBtn: { padding: "14px 32px", background: "linear-gradient(135deg, #7B68EE, #00D4FF)", border: "none", borderRadius: "100px", color: "white", fontWeight: 600, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "8px" },
};

export default CompanyVerify;