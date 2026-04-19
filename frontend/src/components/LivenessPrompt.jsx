function LivenessPrompt({ text, onComplete }) {
  return (
    <div className="glass" style={{ textAlign:"center" }}>
      <h3>{text}</h3>
      <button 
        className="button-primary"
        onClick={onComplete}
        style={{ marginTop:"20px" }}
      >
        I Completed This
      </button>
    </div>
  );
}

export default LivenessPrompt;