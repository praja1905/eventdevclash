import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion } from "framer-motion";
import { Upload, FileText, CheckCircle, X } from "lucide-react";

function DocumentUpload({ onUpload, documents }) {
  const onDrop = useCallback((acceptedFiles, type) => {
    const file = acceptedFiles[0];
    const reader = new FileReader();
    reader.onload = () => {
      onUpload({ ...documents, [type]: { file, preview: reader.result } });
    };
    reader.readAsDataURL(file);
  }, [documents, onUpload]);

  const documentTypes = [
    { id: "aadhaar", name: "Aadhaar Card", icon: FileText, required: true },
    { id: "panCard", name: "PAN Card", icon: FileText, required: true },
    { id: "passport", name: "Passport (Optional)", icon: FileText, required: false },
  ];

  return (
    <div style={styles.container}>
      {documentTypes.map((doc) => (
        <div key={doc.id} style={styles.dropzoneContainer}>
          <div style={styles.dropzoneHeader}>
            <doc.icon size={20} color="#667eea" />
            <span style={styles.dropzoneTitle}>{doc.name}</span>
            {doc.required && <span style={styles.required}>Required</span>}
          </div>
          
          {!documents[doc.id] ? (
            <div {...useDropzone({ onDrop: (files) => onDrop(files, doc.id) }).getRootProps()} style={styles.dropzone}>
              <input {...useDropzone({ onDrop: (files) => onDrop(files, doc.id) }).getInputProps()} />
              <Upload size={32} color="#667eea" />
              <p>Drag & drop or click to upload</p>
              <span style={styles.fileTypes}>PDF, JPG, PNG (max 5MB)</span>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={styles.uploadedFile}
            >
              <CheckCircle size={20} color="#43e97b" />
              <span>{documents[doc.id].file.name}</span>
              <X 
                size={16} 
                style={{ cursor: "pointer", marginLeft: "auto" }}
                onClick={() => onUpload({ ...documents, [doc.id]: null })}
              />
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  dropzoneContainer: {
    background: "rgba(255,255,255,0.03)",
    borderRadius: "16px",
    padding: "16px",
  },
  dropzoneHeader: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "12px",
  },
  dropzoneTitle: {
    fontWeight: 500,
  },
  required: {
    fontSize: "10px",
    padding: "2px 8px",
    background: "rgba(250,112,154,0.2)",
    borderRadius: "50px",
    color: "#fa709a",
  },
  dropzone: {
    border: "2px dashed rgba(102,126,234,0.5)",
    borderRadius: "12px",
    padding: "30px",
    textAlign: "center",
    cursor: "pointer",
    transition: "all 0.3s",
  },
  fileTypes: {
    fontSize: "12px",
    color: "rgba(255,255,255,0.5)",
    marginTop: "8px",
    display: "block",
  },
  uploadedFile: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px",
    background: "rgba(67,233,123,0.1)",
    borderRadius: "8px",
  },
};

export default DocumentUpload;