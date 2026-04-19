import { useState, useEffect } from "react";
import axios from "axios";

function AdminVerification() {
  const [pending, setPending] = useState([]);
  const [selected, setSelected] = useState(null);
  const [adminNote, setAdminNote] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchPending();
  }, []);

  const fetchPending = async () => {
    const res = await axios.get("http://localhost:5000/api/verification/pending", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setPending(res.data);
  };

  const handleReview = async (id, action) => {
    await axios.put(`http://localhost:5000/api/verification/review/${id}`, {
      action,
      adminNotes: adminNote
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchPending();
    setSelected(null);
    setAdminNote("");
  };

  return (
    <div style={styles.container}>
      <h1>Admin: Identity Verification Panel</h1>
      
      <div style={styles.grid}>
        {pending.map(req => (
          <div key={req._id} style={styles.card} onClick={() => setSelected(req)}>
            <h3>{req.claimedName}</h3>
            <p>Risk Score: <strong>{req.riskScore}/100</strong></p>
            <p>Level: {req.verificationLevel}</p>
            <p>User: {req.userId?.name || req.userId?.email}</p>
            <div style={styles.riskBadge}>
              {req.riskScore > 70 ? "⚠️ High Risk" : "🟡 Medium Risk"}
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <h2>Review: {selected.claimedName}</h2>
            
            <div style={styles.section}>
              <h4>Risk Analysis</h4>
              <p>Score: {selected.riskScore}/100</p>
              <ul>
                {selected.riskFactors?.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
            </div>

            <div style={styles.section}>
              <h4>Professional Proof</h4>
              <p>LinkedIn: {selected.professionalProof?.linkedinUrl || "Not provided"}</p>
              <p>Company Email: {selected.professionalProof?.companyEmail || "Not provided"}</p>
            </div>

            <div style={styles.section}>
              <h4>Admin Notes</h4>
              <textarea
                style={styles.textarea}
                placeholder="Add verification notes..."
                value={adminNote}
                onChange={(e) => setAdminNote(e.target.value)}
              />
            </div>

            <div style={styles.buttonGroup}>
              <button style={styles.approveBtn} onClick={() => handleReview(selected._id, "approve")}>
                ✅ Approve Identity
              </button>
              <button style={styles.rejectBtn} onClick={() => handleReview(selected._id, "reject")}>
                ❌ Reject
              </button>
              <button style={styles.closeBtn} onClick={() => setSelected(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: "40px", background: "#0f0c29", minHeight: "100vh", color: "white" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px", marginTop: "30px" },
  card: { background: "rgba(255,255,255,0.1)", padding: "20px", borderRadius: "16px", cursor: "pointer" },
  riskBadge: { marginTop: "10px", fontSize: "12px" },
  modal: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center" },
  modalContent: { background: "#1a1a3e", padding: "30px", borderRadius: "24px", maxWidth: "500px", width: "90%" },
  section: { marginBottom: "20px" },
  textarea: { width: "100%", padding: "10px", borderRadius: "8px", marginTop: "8px" },
  buttonGroup: { display: "flex", gap: "12px", marginTop: "20px" },
  approveBtn: { background: "#43e97b", border: "none", padding: "10px 20px", borderRadius: "8px", cursor: "pointer" },
  rejectBtn: { background: "#fa709a", border: "none", padding: "10px 20px", borderRadius: "8px", cursor: "pointer" },
  closeBtn: { background: "#666", border: "none", padding: "10px 20px", borderRadius: "8px", cursor: "pointer" },
};

export default AdminVerification;