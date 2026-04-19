import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Shield, AlertCircle, CheckCircle, Mail, Globe, Briefcase } from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";

function IdentityClaimForm({ onVerified }) {
  const [formData, setFormData] = useState({
    claimedName: "",
    linkedinUrl: "",
    companyEmail: "",
    officialWebsite: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [claimStatus, setClaimStatus] = useState(null);
  const [riskAnalysis, setRiskAnalysis] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    checkExistingClaim();
  }, []);

  const checkExistingClaim = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/identity-claim/status", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.hasClaim) {
        setClaimStatus(res.data);
      }
    } catch (error) {
      console.error("Error checking claim status:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const response = await axios.post("http://localhost:5000/api/identity-claim/submit", formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setRiskAnalysis(response.data);
      
      if (onVerified) {
        onVerified({
          riskScore: response.data.riskScore,
          requiresManualReview: response.data.requiresManualReview
        });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Submission failed");
    } finally {
      setSubmitting(false);
    }
  };

  if (claimStatus?.verificationStatus === "verified") {
    return (
      <div style={styles.successContainer}>
        <CheckCircle size={48} color="#43e97b" />
        <h3>Identity Claim Verified!</h3>
        <p>You are verified as "{claimStatus.claimedName}"</p>
        <p style={styles.badge}>✓ Verified Professional</p>
      </div>
    );
  }

  if (claimStatus?.verificationStatus === "in_review") {
    return (
      <div style={styles.pendingContainer}>
        <AlertCircle size={48} color="#f093fb" />
        <h3>Identity Claim Under Review</h3>
        <p>Your claim requires manual verification by our team.</p>
        <p style={styles.pendingText}>We'll notify you within 24 hours.</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {riskAnalysis && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            ...styles.riskBox,
            background: riskAnalysis.riskScore > 50 ? "rgba(250,112,154,0.1)" : "rgba(67,233,123,0.1)"
          }}
        >
          <h4>Risk Analysis Result</h4>
          <p>Risk Score: <strong>{riskAnalysis.riskScore}/100</strong></p>
          <p>Required Level: <strong>{riskAnalysis.verificationLevel?.toUpperCase()}</strong></p>
          {riskAnalysis.riskFactors?.length > 0 && (
            <>
              <p>Risk Factors:</p>
              <ul>
                {riskAnalysis.riskFactors.map((factor, i) => (
                  <li key={i}>{factor}</li>
                ))}
              </ul>
            </>
          )}
          {riskAnalysis.requiresManualReview && (
            <p style={{ color: "#fa709a" }}>⚠️ This claim requires admin review</p>
          )}
        </motion.div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={styles.inputGroup}>
          <label>Full Name You Claim</label>
          <input
            type="text"
            placeholder="e.g., Elon Musk, John Doe"
            style={styles.input}
            value={formData.claimedName}
            onChange={(e) => setFormData({...formData, claimedName: e.target.value})}
            required
          />
          <small>This is the identity you are claiming</small>
        </div>

        <div style={styles.inputGroup}>
          <Briefcase size={18} color="#667eea" />
          <label>LinkedIn Profile URL</label>
          <input
            type="url"
            placeholder="https://linkedin.com/in/yourprofile"
            style={styles.input}
            value={formData.linkedinUrl}
            onChange={(e) => setFormData({...formData, linkedinUrl: e.target.value})}
          />
        </div>

        <div style={styles.inputGroup}>
          <Mail size={18} color="#667eea" />
          <label>Company Email</label>
          <input
            type="email"
            placeholder="you@company.com"
            style={styles.input}
            value={formData.companyEmail}
            onChange={(e) => setFormData({...formData, companyEmail: e.target.value})}
          />
          <small>Required for high-profile claims</small>
        </div>

        <div style={styles.inputGroup}>
          <Globe size={18} color="#667eea" />
          <label>Official Website (Optional)</label>
          <input
            type="url"
            placeholder="https://yourcompany.com"
            style={styles.input}
            value={formData.officialWebsite}
            onChange={(e) => setFormData({...formData, officialWebsite: e.target.value})}
          />
        </div>

        <button type="submit" style={styles.button} disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Identity Claim"}
        </button>
      </form>

      <div style={styles.infoBox}>
        <AlertCircle size={16} color="#f093fb" />
        <small>
          If you claim a public figure name, you'll need to provide additional verification
          and your claim will be reviewed by our team.
        </small>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: "500px", margin: "0 auto", padding: "20px" },
  inputGroup: { marginBottom: "20px" },
  input: {
    width: "100%",
    padding: "12px",
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "8px",
    color: "white",
    marginTop: "4px"
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    border: "none",
    borderRadius: "8px",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer"
  },
  riskBox: { padding: "16px", borderRadius: "12px", marginBottom: "24px" },
  successContainer: { textAlign: "center", padding: "40px" },
  pendingContainer: { textAlign: "center", padding: "40px" },
  badge: { background: "#43e97b", padding: "4px 12px", borderRadius: "50px", display: "inline-block" },
  pendingText: { color: "#f093fb", marginTop: "12px" },
  infoBox: { marginTop: "16px", padding: "12px", background: "rgba(240,147,251,0.1)", borderRadius: "8px" }
};

export default IdentityClaimForm;