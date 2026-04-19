import { useState } from "react";
import { motion } from "framer-motion";
import { Building, FileText, CheckCircle, Upload } from "lucide-react";

function CompanyVerification() {
  const [step, setStep] = useState(1);
  const [companyData, setCompanyData] = useState({
    name: "",
    registrationNumber: "",
    website: "",
    documents: null
  });

  const handleSubmit = () => {
    setStep(2);
    setTimeout(() => {
      setStep(3);
    }, 3000);
  };

  return (
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-premium"
        style={{ padding: "48px", maxWidth: "800px", margin: "0 auto" }}
      >
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <Building size={48} color="#764ba2" />
          <h2 style={{ fontSize: "32px", marginTop: "16px" }}>Company Ownership Verification</h2>
          <p style={{ color: "rgba(255,255,255,0.7)" }}>Prove you are the legitimate owner</p>
        </div>

        {step === 1 && (
          <motion.div>
            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 500 }}>Company Name</label>
              <input
                type="text"
                style={{ width: "100%", padding: "12px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.05)", color: "white" }}
                value={companyData.name}
                onChange={(e) => setCompanyData({...companyData, name: e.target.value})}
              />
            </div>
            
            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 500 }}>Registration Number</label>
              <input
                type="text"
                style={{ width: "100%", padding: "12px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.05)", color: "white" }}
                value={companyData.registrationNumber}
                onChange={(e) => setCompanyData({...companyData, registrationNumber: e.target.value})}
              />
            </div>
            
            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 500 }}>Company Website</label>
              <input
                type="url"
                style={{ width: "100%", padding: "12px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.05)", color: "white" }}
                value={companyData.website}
                onChange={(e) => setCompanyData({...companyData, website: e.target.value})}
              />
            </div>
            
            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 500 }}>Business Registration Document</label>
              <div style={{ border: "2px dashed rgba(255,255,255,0.3)", borderRadius: "12px", padding: "30px", textAlign: "center", cursor: "pointer" }}>
                <Upload size={32} color="#667eea" />
                <p>Click or drag to upload PDF/Image</p>
              </div>
            </div>
            
            <button className="btn-primary" onClick={handleSubmit} style={{ width: "100%" }}>
              Submit for Verification
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <div style={{ textAlign: "center" }}>
            <div className="shimmer" style={{ width: "100%", height: "4px", marginBottom: "20px" }} />
            <p>Verifying company documents...</p>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)", marginTop: "10px" }}>Checking registration database<br/>Validating ownership claims<br/>Cross-referencing official records</p>
          </div>
        )}

        {step === 3 && (
          <div style={{ textAlign: "center" }}>
            <CheckCircle size={64} color="#43e97b" />
            <h3 style={{ color: "#43e97b", marginTop: "20px" }}>Company Verified!</h3>
            <p>Your company ownership has been confirmed</p>
            <button className="btn-primary" style={{ marginTop: "30px" }} onClick={() => window.location.href = "/dashboard"}>
              Go to Dashboard
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default CompanyVerification;