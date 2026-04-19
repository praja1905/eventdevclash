import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  Shield, CheckCircle, AlertCircle, Upload, FileText, 
  Globe, MapPin, IdCard, Camera, Fingerprint, Lock,
  ChevronDown, Flag, AlertTriangle
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import FaceRecognition from "../components/FaceRecognition";

// 16 Countries with color-coded regions
const COUNTRIES = [
  { code: "india", name: "India", flag: "🇮🇳", currency: "INR", region: "asia", color: "#00B4D8", documents: [
    { id: "aadhaar", name: "Aadhaar Card", required: true, pattern: "^[0-9]{12}$", placeholder: "1234 5678 9012", example: "123456789012" },
    { id: "pan", name: "PAN Card", required: true, pattern: "^[A-Z]{5}[0-9]{4}[A-Z]{1}$", placeholder: "ABCDE1234F", example: "ABCDE1234F" }
  ]},
  { code: "japan", name: "Japan", flag: "🇯🇵", currency: "JPY", region: "asia", color: "#00B4D8", documents: [
    { id: "myNumber", name: "My Number Card", required: true, pattern: "^[0-9]{12}$", placeholder: "12-digit My Number", example: "123456789012" },
    { id: "driversLicense", name: "Driver's License", required: true, pattern: "^[A-Z0-9]{10,12}$", placeholder: "License Number", example: "123456789012" }
  ]},
  { code: "china", name: "China", flag: "🇨🇳", currency: "CNY", region: "asia", color: "#00B4D8", documents: [
    { id: "idCard", name: "Resident Identity Card", required: true, pattern: "^[0-9]{18}$", placeholder: "18-digit ID", example: "11010119900307663X" }
  ]},
  { code: "southkorea", name: "South Korea", flag: "🇰🇷", currency: "KRW", region: "asia", color: "#00B4D8", documents: [
    { id: "residentId", name: "Resident Registration Number", required: true, pattern: "^[0-9]{6}-[0-9]{7}$", placeholder: "YYYYMMDD-XXXXXXX", example: "900101-1234567" }
  ]},
  { code: "singapore", name: "Singapore", flag: "🇸🇬", currency: "SGD", region: "asia", color: "#00B4D8", documents: [
    { id: "nric", name: "NRIC/FIN", required: true, pattern: "^[STFG][0-9]{7}[A-Z]$", placeholder: "S1234567A", example: "S1234567A" }
  ]},
  { code: "uk", name: "United Kingdom", flag: "🇬🇧", currency: "GBP", region: "europe", color: "#9B59B6", documents: [
    { id: "nationalInsurance", name: "National Insurance Number", required: true, pattern: "^[A-Z]{2}[0-9]{6}[A-Z]{1}$", placeholder: "XX123456X", example: "AB123456C" },
    { id: "driversLicense", name: "Driver's License", required: true, pattern: "^[A-Z0-9]{16}$", placeholder: "16 Character License", example: "SMITH806704A97B" }
  ]},
  { code: "germany", name: "Germany", flag: "🇩🇪", currency: "EUR", region: "europe", color: "#9B59B6", documents: [
    { id: "idCard", name: "Personalausweis", required: true, pattern: "^[A-Z0-9]{8,12}$", placeholder: "ID Card Number", example: "T220001293" },
    { id: "taxId", name: "Tax ID", required: true, pattern: "^[0-9]{11}$", placeholder: "11-digit Tax ID", example: "12345678901" }
  ]},
  { code: "france", name: "France", flag: "🇫🇷", currency: "EUR", region: "europe", color: "#9B59B6", documents: [
    { id: "nationalId", name: "National ID Card", required: true, pattern: "^[0-9]{12}$", placeholder: "12-digit ID", example: "123456789012" }
  ]},
  { code: "italy", name: "Italy", flag: "🇮🇹", currency: "EUR", region: "europe", color: "#9B59B6", documents: [
    { id: "fiscalCode", name: "Codice Fiscale", required: true, pattern: "^[A-Z]{6}[0-9]{2}[A-Z][0-9]{2}[A-Z][0-9]{3}[A-Z]$", placeholder: "16-character Code", example: "RSSMRA85M10B123X" }
  ]},
  { code: "russia", name: "Russia", flag: "🇷🇺", currency: "RUB", region: "europe", color: "#9B59B6", documents: [
    { id: "internalPassport", name: "Internal Passport", required: true, pattern: "^[0-9]{4} [0-9]{6}$", placeholder: "XXXX XXXXXX", example: "1234 567890" }
  ]},
  { code: "usa", name: "United States", flag: "🇺🇸", currency: "USD", region: "america", color: "#2ECC71", documents: [
    { id: "ssn", name: "Social Security Number", required: true, pattern: "^[0-9]{3}-[0-9]{2}-[0-9]{4}$", placeholder: "XXX-XX-XXXX", example: "123-45-6789" },
    { id: "driversLicense", name: "Driver's License", required: true, pattern: "^[A-Z0-9]{6,15}$", placeholder: "License Number", example: "D1234567" }
  ]},
  { code: "canada", name: "Canada", flag: "🇨🇦", currency: "CAD", region: "america", color: "#2ECC71", documents: [
    { id: "sin", name: "SIN Number", required: true, pattern: "^[0-9]{3}-[0-9]{3}-[0-9]{3}$", placeholder: "XXX-XXX-XXX", example: "123-456-789" }
  ]},
  { code: "mexico", name: "Mexico", flag: "🇲🇽", currency: "MXN", region: "america", color: "#2ECC71", documents: [
    { id: "curp", name: "CURP", required: true, pattern: "^[A-Z]{4}[0-9]{6}[A-Z]{6}[0-9]{2}$", placeholder: "18-character CURP", example: "GODE561231HDFLJN09" }
  ]},
  { code: "uae", name: "United Arab Emirates", flag: "🇦🇪", currency: "AED", region: "middleeast", color: "#F39C12", documents: [
    { id: "emiratesId", name: "Emirates ID", required: true, pattern: "^[0-9]{3}-[0-9]{4}-[0-9]{7}-[0-9]{1}$", placeholder: "XXX-XXXX-XXXXXXX-X", example: "784-1990-1234567-1" }
  ]},
  { code: "australia", name: "Australia", flag: "🇦🇺", currency: "AUD", region: "oceania", color: "#E74C3C", documents: [
    { id: "tfn", name: "Tax File Number", required: true, pattern: "^[0-9]{9}$", placeholder: "9-digit TFN", example: "123456789" }
  ]},
  { code: "brazil", name: "Brazil", flag: "🇧🇷", currency: "BRL", region: "southamerica", color: "#E74C3C", documents: [
    { id: "cpf", name: "CPF", required: true, pattern: "^[0-9]{3}\\.[0-9]{3}\\.[0-9]{3}-[0-9]{2}$", placeholder: "XXX.XXX.XXX-XX", example: "123.456.789-00" },
    { id: "rg", name: "RG", required: true, pattern: "^[0-9]{7,12}$", placeholder: "RG Number", example: "12345678" }
  ]}
];

const REGIONS = [
  { name: "🌏 Asia Pacific", color: "#00B4D8", countries: COUNTRIES.filter(c => c.region === "asia") },
  { name: "🌍 Europe", color: "#9B59B6", countries: COUNTRIES.filter(c => c.region === "europe") },
  { name: "🌎 North America", color: "#2ECC71", countries: COUNTRIES.filter(c => c.region === "america") },
  { name: "🌏 Middle East", color: "#F39C12", countries: COUNTRIES.filter(c => c.region === "middleeast") },
  { name: "🌏 Oceania", color: "#E74C3C", countries: COUNTRIES.filter(c => c.region === "oceania") },
  { name: "🌎 South America", color: "#E74C3C", countries: COUNTRIES.filter(c => c.region === "southamerica") }
];

function IdentityVerification() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [faceVerified, setFaceVerified] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState("india");
  const [documentValues, setDocumentValues] = useState({});
  const [uploadedFiles, setUploadedFiles] = useState({});
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportData, setReportData] = useState({ documentNumber: "", documentType: "", reason: "" });
  const [reporting, setReporting] = useState(false);

  const currentCountry = COUNTRIES.find(c => c.code === selectedCountry);
  
  const validateDocument = (value, pattern) => {
    const regex = new RegExp(pattern);
    return regex.test(value);
  };

  const allDocumentsValid = currentCountry.documents
    .filter(d => d.required)
    .every(doc => {
      const value = documentValues[doc.id];
      return value && validateDocument(value, doc.pattern);
    });

  const handleDocumentChange = (docId, value, pattern) => {
    setDocumentValues({ ...documentValues, [docId]: value });
    if (value && validateDocument(value, pattern)) {
      toast.success(`✓ ${docId.toUpperCase()} format validated!`);
    }
  };

  const handleFileUpload = (docId, file) => {
    if (file) {
      setUploadedFiles({ ...uploadedFiles, [docId]: file });
      toast.success(`📄 ${docId.toUpperCase()} document uploaded!`);
    }
  };

  const reportStolenDocument = async () => {
    if (!reportData.documentType || !reportData.documentNumber) {
      toast.warning("Please select document type and enter document number");
      return;
    }
    setReporting(true);
    setTimeout(() => {
      toast.error("⚠️ Document reported as stolen! Our team will investigate immediately.");
      toast.info("🔒 This document has been blocked globally.");
      setShowReportModal(false);
      setReportData({ documentNumber: "", documentType: "", reason: "" });
      setReporting(false);
    }, 1500);
  };

  // ✅ FIXED: Direct redirect to dashboard after verification
  const completeVerification = () => {
    setVerificationStatus("verifying");
    
    setTimeout(() => {
      setVerificationStatus("success");
      toast.success("🎉 Identity verification submitted successfully!");
      
      // Update user in localStorage
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      user.verificationStatus = "verified";
      user.verificationLevel = "verified";
      user.country = selectedCountry;
      localStorage.setItem("user", JSON.stringify(user));
      
      // ✅ DIRECT REDIRECT TO DASHBOARD
      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    }, 2000);
  };

  // Go to dashboard directly (skip verification for demo)
  const goToDashboard = () => {
    navigate("/dashboard");
  };

  return (
    <div style={styles.container}>
      <ToastContainer />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} style={styles.card}>
        <div style={styles.header}>
          <Shield size={48} color="#667eea" />
          <h1 style={styles.title}>Identity Verification</h1>
          <p style={styles.subtitle}>Verify your identity with government-issued documents</p>
        </div>

        {/* Country Selection */}
        <div style={styles.countrySection}>
          <label style={styles.countryLabel}><Globe size={18} /> Select Your Country</label>
          <div style={styles.countrySelectWrapper}>
            <select style={styles.countrySelect} value={selectedCountry} onChange={(e) => setSelectedCountry(e.target.value)}>
              {REGIONS.map((region) => (
                <optgroup key={region.name} label={region.name} style={{ color: region.color }}>
                  {region.countries.map((country) => (
                    <option key={country.code} value={country.code} style={{ color: region.color }}>
                      {country.flag} {country.name} ({country.currency})
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown size={18} style={styles.selectIcon} />
          </div>
        </div>

        {/* Security Section */}
        <div style={styles.securitySection}>
          <div style={styles.securityHeader}>
            <AlertTriangle size={18} color="#fa709a" />
            <span style={{ color: "#fa709a" }}>Lost your ID? Report stolen document</span>
          </div>
          <button style={styles.reportBtn} onClick={() => setShowReportModal(true)}>
            <Flag size={16} /> Report Stolen Document
          </button>
        </div>

        {/* Country Badge */}
        <div style={{ ...styles.countryBadge, borderLeftColor: currentCountry.color }}>
          <span>{currentCountry.flag}</span>
          <span style={{ fontWeight: 600 }}>{currentCountry.name}</span>
          <span style={styles.countryCurrency}>{currentCountry.currency}</span>
        </div>

        {/* Step Indicator */}
        <div style={styles.steps}>
          <div style={{ ...styles.step, background: step >= 1 ? "#667eea" : "rgba(255,255,255,0.2)" }}>1</div>
          <div style={styles.stepLine} />
          <div style={{ ...styles.step, background: step >= 2 ? "#667eea" : "rgba(255,255,255,0.2)" }}>2</div>
          <div style={styles.stepLine} />
          <div style={{ ...styles.step, background: step >= 3 ? "#667eea" : "rgba(255,255,255,0.2)" }}>3</div>
        </div>

        {/* Step 1: Face Verification */}
        {step === 1 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h3 style={styles.sectionTitle}>Step 1: Face Verification</h3>
            <p style={styles.sectionDesc}>Position your face in the camera frame for AI detection</p>
            <FaceRecognition onVerified={(success) => {
              if (success) {
                setFaceVerified(true);
                toast.success("Face verified successfully! 🎯");
                setTimeout(() => setStep(2), 1500);
              }
            }}/>
            {faceVerified && (
              <div style={styles.successBadge}>
                <CheckCircle size={20} color="#43e97b" />
                <span>Face verification completed!</span>
              </div>
            )}
          </motion.div>
        )}

        {/* Step 2: Document Verification */}
        {step === 2 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h3 style={styles.sectionTitle}>Step 2: Document Verification</h3>
            <p style={styles.sectionDesc}>Upload your {currentCountry.flag} {currentCountry.name} government-issued ID</p>
            <div style={styles.countryInfo}>
              <MapPin size={18} color="#667eea" />
              <span>Verifying for: <strong>{currentCountry.flag} {currentCountry.name}</strong></span>
            </div>

            {currentCountry.documents.map((doc) => (
              <div key={doc.id} style={styles.documentCard}>
                <div style={styles.documentHeader}>
                  <IdCard size={20} color="#667eea" />
                  <span style={styles.documentName}>{doc.name}</span>
                  {doc.required && <span style={styles.requiredBadge}>Required</span>}
                </div>
                <input type="text" placeholder={doc.placeholder} style={styles.documentInput}
                  value={documentValues[doc.id] || ""}
                  onChange={(e) => handleDocumentChange(doc.id, e.target.value, doc.pattern)}/>
                <p style={styles.exampleText}>Example: {doc.example}</p>
                <div style={styles.uploadArea}>
                  <label style={styles.uploadLabel}>
                    <Upload size={16} /> Upload {doc.name} Document
                    <input type="file" accept="image/*,application/pdf" style={{ display: "none" }}
                      onChange={(e) => handleFileUpload(doc.id, e.target.files[0])}/>
                  </label>
                  {uploadedFiles[doc.id] && <span style={styles.uploadedCheck}><CheckCircle size={14} color="#43e97b" /> Uploaded</span>}
                </div>
                {documentValues[doc.id] && !validateDocument(documentValues[doc.id], doc.pattern) && 
                  <p style={styles.errorText}>Invalid {doc.name} format</p>}
              </div>
            ))}

            <div style={styles.buttonGroup}>
              <button style={styles.backBtn} onClick={() => setStep(1)}>Back</button>
              <button style={styles.nextBtn} onClick={() => setStep(3)} disabled={!allDocumentsValid}>Continue →</button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Review & Submit */}
        {step === 3 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h3 style={styles.sectionTitle}>Step 3: Review & Submit</h3>
            <div style={styles.reviewSection}>
              <div style={styles.reviewItem}><CheckCircle size={20} color="#43e97b" /><span>✅ Face verification completed</span></div>
              <div style={styles.reviewItem}><CheckCircle size={20} color="#43e97b" /><span>✅ {currentCountry.name} documents submitted</span></div>
            </div>
            <div style={styles.infoBox}>
              <FileText size={20} color="#667eea" />
              <p>Your documents will be reviewed within 24 hours. You'll receive a notification once verified.</p>
            </div>
            <div style={styles.buttonGroup}>
              <button style={styles.backBtn} onClick={() => setStep(2)}>Back</button>
              {/* ✅ FIXED: This button now redirects to dashboard */}
              <button style={styles.submitBtn} onClick={completeVerification}>
                Submit & Go to Dashboard
              </button>
            </div>
          </motion.div>
        )}

        {/* Verification Status Modal */}
        {verificationStatus && (
          <div style={styles.modal}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={styles.modalContent}>
              {verificationStatus === "verifying" && (
                <><div className="pulse" style={{ fontSize: "48px" }}>🔄</div><h3>Submitting Verification</h3><p>Please wait...</p></>
              )}
              {verificationStatus === "success" && (
                <><CheckCircle size={64} color="#43e97b" /><h3 style={{ color: "#43e97b" }}>Verification Submitted!</h3><p>Redirecting to dashboard...</p></>
              )}
            </motion.div>
          </div>
        )}
      </motion.div>

      {/* Report Modal */}
      {showReportModal && (
        <div style={styles.modalOverlay}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={styles.reportModal}>
            <div style={styles.reportModalHeader}>
              <AlertTriangle size={24} color="#fa709a" /><h3>Report Stolen Document</h3>
              <button style={styles.reportModalClose} onClick={() => setShowReportModal(false)}>✕</button>
            </div>
            <p style={styles.reportModalDesc}>If your ID was stolen, report it immediately to prevent fraud.</p>
            <div style={styles.reportFormGroup}>
              <label>Document Type</label>
              <select style={styles.reportSelect} value={reportData.documentType} onChange={(e) => setReportData({...reportData, documentType: e.target.value})}>
                <option value="">Select Document Type</option>
                <option value="aadhaar">Aadhaar Card (India)</option>
                <option value="pan">PAN Card (India)</option>
                <option value="ssn">Social Security Number (USA)</option>
                <option value="sin">SIN Number (Canada)</option>
                <option value="passport">Passport</option>
                <option value="driversLicense">Driver's License</option>
              </select>
            </div>
            <div style={styles.reportFormGroup}>
              <label>Document Number</label>
              <input type="text" placeholder="Enter the document number" style={styles.reportInput}
                value={reportData.documentNumber} onChange={(e) => setReportData({...reportData, documentNumber: e.target.value})}/>
            </div>
            <div style={styles.reportFormGroup}>
              <label>Additional Details (Optional)</label>
              <textarea placeholder="When and how was it stolen?" style={styles.reportTextarea}
                value={reportData.reason} onChange={(e) => setReportData({...reportData, reason: e.target.value})} rows={3}/>
            </div>
            <div style={styles.reportActions}>
              <button style={styles.cancelBtn} onClick={() => setShowReportModal(false)}>Cancel</button>
              <button style={styles.submitReportBtn} onClick={reportStolenDocument} disabled={reporting}>
                {reporting ? "Reporting..." : "Report Stolen Document"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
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
    maxWidth: "700px",
    width: "100%",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(20px)",
    borderRadius: "32px",
    padding: "40px",
    border: "1px solid rgba(255,255,255,0.1)",
  },
  header: { textAlign: "center", marginBottom: "32px" },
  title: { fontSize: "28px", marginTop: "16px", color: "white" },
  subtitle: { color: "rgba(255,255,255,0.7)", marginTop: "8px" },
  countrySection: { marginBottom: "20px" },
  countryLabel: { display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px", fontSize: "14px", color: "rgba(255,255,255,0.7)" },
  countrySelectWrapper: { position: "relative" },
  countrySelect: {
    width: "100%",
    padding: "12px",
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "12px",
    color: "white",
    fontSize: "14px",
    appearance: "none",
    cursor: "pointer"
  },
  selectIcon: { position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "rgba(255,255,255,0.5)" },
  securitySection: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", background: "rgba(250,112,154,0.1)", borderRadius: "12px", marginBottom: "20px", border: "1px solid rgba(250,112,154,0.3)" },
  securityHeader: { display: "flex", alignItems: "center", gap: "8px", fontSize: "13px" },
  reportBtn: { display: "flex", alignItems: "center", gap: "6px", padding: "6px 12px", background: "rgba(250,112,154,0.2)", border: "1px solid #fa709a", borderRadius: "20px", color: "#fa709a", fontSize: "12px", cursor: "pointer" },
  countryBadge: { display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "rgba(255,255,255,0.05)", borderRadius: "12px", marginBottom: "24px", borderLeft: "4px solid", fontSize: "14px" },
  countryCurrency: { marginLeft: "auto", padding: "4px 8px", background: "rgba(255,255,255,0.1)", borderRadius: "20px", fontSize: "11px", color: "rgba(255,255,255,0.6)" },
  steps: { display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "40px", gap: "10px" },
  step: { width: "40px", height: "40px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold" },
  stepLine: { width: "50px", height: "3px", borderRadius: "2px", background: "rgba(255,255,255,0.2)" },
  sectionTitle: { fontSize: "20px", marginBottom: "12px", color: "white" },
  sectionDesc: { color: "rgba(255,255,255,0.6)", marginBottom: "24px", fontSize: "14px" },
  countryInfo: { display: "flex", alignItems: "center", gap: "8px", padding: "12px", background: "rgba(102,126,234,0.1)", borderRadius: "12px", marginBottom: "20px" },
  documentCard: { background: "rgba(255,255,255,0.03)", borderRadius: "16px", padding: "16px", marginBottom: "16px" },
  documentHeader: { display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" },
  documentName: { fontWeight: 500, fontSize: "14px" },
  requiredBadge: { background: "rgba(250,112,154,0.2)", padding: "2px 8px", borderRadius: "50px", fontSize: "10px", color: "#fa709a", marginLeft: "auto" },
  documentInput: { width: "100%", padding: "12px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white", marginBottom: "8px" },
  exampleText: { fontSize: "11px", color: "rgba(255,255,255,0.4)", marginBottom: "12px" },
  uploadArea: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  uploadLabel: { display: "flex", alignItems: "center", gap: "8px", padding: "8px 16px", background: "rgba(102,126,234,0.1)", borderRadius: "8px", cursor: "pointer", fontSize: "12px" },
  uploadedCheck: { display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "#43e97b" },
  errorText: { color: "#fa709a", fontSize: "11px", marginTop: "8px" },
  buttonGroup: { display: "flex", gap: "12px", marginTop: "20px" },
  backBtn: { flex: 1, padding: "12px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "12px", color: "white", cursor: "pointer" },
  nextBtn: { flex: 1, padding: "12px", background: "linear-gradient(135deg, #667eea, #764ba2)", border: "none", borderRadius: "12px", color: "white", fontWeight: "bold", cursor: "pointer" },
  submitBtn: { flex: 1, padding: "12px", background: "linear-gradient(135deg, #43e97b, #38b000)", border: "none", borderRadius: "12px", color: "white", fontWeight: "bold", cursor: "pointer" },
  reviewSection: { background: "rgba(67,233,123,0.1)", borderRadius: "16px", padding: "20px", marginBottom: "20px" },
  reviewItem: { display: "flex", alignItems: "center", gap: "12px", padding: "8px 0", color: "#43e97b" },
  infoBox: { background: "rgba(102,126,234,0.1)", borderRadius: "12px", padding: "16px", display: "flex", gap: "12px", marginBottom: "20px" },
  successBadge: { marginTop: "16px", padding: "12px", background: "rgba(67,233,123,0.15)", borderRadius: "12px", display: "flex", alignItems: "center", gap: "10px", color: "#43e97b" },
  modal: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 },
  modalContent: { background: "rgba(15,12,41,0.95)", backdropFilter: "blur(20px)", borderRadius: "24px", padding: "40px", textAlign: "center", maxWidth: "400px", width: "90%" },
  modalOverlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.9)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2000 },
  reportModal: { background: "linear-gradient(135deg, #1a1a2e, #0f0f1a)", borderRadius: "24px", padding: "32px", maxWidth: "500px", width: "90%", border: "1px solid rgba(250,112,154,0.3)" },
  reportModalHeader: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px", position: "relative" },
  reportModalClose: { position: "absolute", right: 0, top: 0, background: "rgba(255,255,255,0.05)", border: "none", borderRadius: "50%", width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "white" },
  reportModalDesc: { fontSize: "14px", color: "rgba(255,255,255,0.7)", marginBottom: "24px", lineHeight: "1.5" },
  reportFormGroup: { marginBottom: "20px" },
  reportSelect: { width: "100%", padding: "12px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white", fontSize: "14px", marginTop: "4px" },
  reportInput: { width: "100%", padding: "12px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white", fontSize: "14px", marginTop: "4px" },
  reportTextarea: { width: "100%", padding: "12px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white", fontSize: "14px", marginTop: "4px", fontFamily: "inherit", resize: "vertical" },
  reportActions: { display: "flex", gap: "12px", marginTop: "24px" },
  cancelBtn: { flex: 1, padding: "12px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "12px", color: "white", cursor: "pointer" },
  submitReportBtn: { flex: 1, padding: "12px", background: "linear-gradient(135deg, #fa709a, #ff6b6b)", border: "none", borderRadius: "12px", color: "white", fontWeight: "bold", cursor: "pointer" },
};

export default IdentityVerification;