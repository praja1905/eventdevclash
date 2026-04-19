import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  Store, Briefcase, TrendingUp, Handshake, Filter, Search,
  Shield, Users, DollarSign, CheckCircle, XCircle,
  Building, Award, Star, MessageCircle, Send,
  ArrowRight, Plus, List, Eye, Clock, Lock,
  UserCheck, FileText, Wallet, CreditCard, Upload,
  Mail, Phone, MapPin, PieChart, Target
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Marketplace() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("opportunities");
  const [selectedRound, setSelectedRound] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [messages, setMessages] = useState([
    { id: 1, sender: "founder", text: "Hi! Thanks for your interest in our company.", time: "10:30 AM" },
    { id: 2, sender: "investor", text: "I've reviewed your pitch deck. Impressive traction!", time: "10:32 AM" },
    { id: 3, sender: "founder", text: "Thank you! Would you like to schedule a call to discuss further?", time: "10:33 AM" },
  ]);

  // Investment opportunities - ALL verified owners, NO middlemen
  const opportunities = [
    {
      id: 1,
      type: "Funding",
      title: "NeuralAI Technologies - Series A",
      company: "NeuralAI Technologies",
      founder: "Dr. Sarah Chen",
      founderVerified: true,
      founderImage: "S",
      ask: "$2,000,000",
      equity: "15%",
      valuation: "$13,300,000",
      industry: "Artificial Intelligence",
      stage: "Series A",
      trustBadge: "platinum",
      trustScore: 98,
      description: "Revolutionary neural network architecture for real-time AI processing.",
      problem: "Current AI models are too expensive and slow for real-time applications.",
      solution: "Proprietary neural architecture that runs 10x faster with 80% less power.",
      traction: "3 enterprise pilots, $500k ARR, 5 patents pending",
      team: "Ex-Google, MIT, Stanford PhDs",
      noMiddleman: true,
      directContact: true,
      investors: ["Andreessen Horowitz", "Sequoia Capital"],
      raisedAmount: "$1.5M",
      documentsShared: 15,
      responseTime: "< 1 hour"
    },
    {
      id: 2,
      type: "Funding",
      title: "GreenGrid Energy - Series A",
      company: "GreenGrid Energy",
      founder: "Michael Rodriguez",
      founderVerified: true,
      founderImage: "M",
      ask: "$3,000,000",
      equity: "20%",
      valuation: "$15,000,000",
      industry: "Clean Energy",
      stage: "Series A",
      trustBadge: "platinum",
      trustScore: 96,
      description: "Smart grid technology for renewable energy optimization.",
      problem: "40% of renewable energy is wasted due to grid inefficiency.",
      solution: "AI-powered grid optimization that reduces waste by 85%.",
      traction: "Deployed in 3 cities, $2M revenue, government contracts",
      team: "Ex-Tesla, Siemens, GE",
      noMiddleman: true,
      directContact: true,
      investors: ["Breakthrough Energy", "Lowercarbon Capital"],
      raisedAmount: "$4M",
      documentsShared: 12,
      responseTime: "< 2 hours"
    },
    {
      id: 3,
      type: "Acquisition",
      title: "E-commerce Platform",
      valuation: "$2M",
      industry: "Retail",
      stage: "Growth",
      verified: true,
      description: "Profitable e-commerce platform with 50K+ active users.",
      revenue: "$500K/year",
      growth: "45% YoY"
    },
    {
      id: 4,
      type: "Partnership",
      title: "Strategic Partnership - Blockchain",
      terms: "Revenue Share",
      industry: "Blockchain",
      stage: "Series A",
      verified: true,
      description: "Looking for strategic partners to expand blockchain infrastructure.",
      requirements: "Technical expertise and network access"
    },
    {
      id: 5,
      type: "Funding",
      title: "MediScan Diagnostics - Seed",
      company: "MediScan Diagnostics",
      founder: "Dr. Emily Watson",
      founderVerified: true,
      founderImage: "E",
      ask: "$1,500,000",
      equity: "12%",
      valuation: "$12,500,000",
      industry: "Healthcare",
      stage: "Seed",
      trustBadge: "gold",
      trustScore: 94,
      description: "AI-powered medical imaging for early cancer detection.",
      problem: "30% of cancers are missed in early stages.",
      solution: "98% accurate detection using deep learning.",
      traction: "FDA approval pending, 5 hospital trials",
      team: "Harvard Medical, Mayo Clinic",
      noMiddleman: true,
      directContact: true,
      documentsShared: 8,
      responseTime: "< 4 hours"
    },
    {
      id: 6,
      type: "Service",
      title: "Marketing Agency Needed",
      budget: "$50K/mo",
      industry: "Marketing",
      stage: "Any",
      verified: true,
      description: "Seeking experienced marketing agency for global campaign.",
      requirements: "Experience in tech/SaaS industry preferred"
    }
  ];

  const getBadgeClass = (badge) => {
    switch(badge) {
      case "platinum": return "badge-platinum";
      case "gold": return "badge-gold";
      case "silver": return "badge-silver";
      default: return "badge-bronze";
    }
  };

  const sendMessage = () => {
    if (!message.trim()) return;
    setMessages([...messages, {
      id: Date.now(),
      sender: "investor",
      text: message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
    setMessage("");
    toast.success("Message sent to founder!");
  };

  const filteredOpportunities = opportunities.filter(opp => {
    const matchesSearch = opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          opp.industry.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === "all" || opp.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="container">
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <Store size={48} color="#fa709a" />
          <h2 style={{ fontSize: "40px", marginTop: "16px" }}>Business Opportunity Marketplace</h2>
          <p style={{ color: "rgba(255,255,255,0.7)" }}>Discover funding, acquisitions, partnerships & collaborations</p>
        </div>

        {/* Trust Banner */}
        <div style={{ 
          background: "rgba(102,126,234,0.15)", 
          borderRadius: "16px", 
          padding: "20px", 
          marginBottom: "32px",
          border: "1px solid rgba(102,126,234,0.3)"
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Lock size={24} color="#43e97b" />
              <span><strong>No Middlemen Guarantee</strong> - Direct owner-to-investor only</span>
            </div>
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><CheckCircle size={16} color="#43e97b" /> Verified Owners</span>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><CheckCircle size={16} color="#43e97b" /> No Broker Fees</span>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><CheckCircle size={16} color="#43e97b" /> Direct Chat</span>
            </div>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div style={{ 
          display: "flex", 
          justifyContent: "center", 
          gap: "16px", 
          marginBottom: "32px",
          flexWrap: "wrap"
        }}>
          <button 
            className="btn-primary" 
            onClick={() => navigate("/founder/create-round")}
            style={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            <Plus size={18} /> Create Investment Round
          </button>
          <button 
            className="btn-outline" 
            onClick={() => navigate("/founder/my-rounds")}
            style={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            <List size={18} /> View My Rounds
          </button>
          <button 
            className="btn-outline" 
            onClick={() => navigate("/founder-verification")}
            style={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            <Shield size={18} /> Founder Verification
          </button>
          <button 
            className="btn-outline" 
            onClick={() => navigate("/investor-verification")}
            style={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            <Users size={18} /> Investor Verification
          </button>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "16px", marginBottom: "30px", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "16px", flexWrap: "wrap" }}>
          <button
            onClick={() => setActiveTab("opportunities")}
            style={{
              padding: "10px 24px",
              borderRadius: "50px",
              background: activeTab === "opportunities" ? "linear-gradient(135deg, #667eea, #764ba2)" : "transparent",
              border: activeTab === "opportunities" ? "none" : "1px solid rgba(255,255,255,0.2)",
              color: "white",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px"
            }}
          >
            <TrendingUp size={18} /> Investment Opportunities
          </button>
          <button
            onClick={() => setActiveTab("verify")}
            style={{
              padding: "10px 24px",
              borderRadius: "50px",
              background: activeTab === "verify" ? "linear-gradient(135deg, #667eea, #764ba2)" : "transparent",
              border: activeTab === "verify" ? "none" : "1px solid rgba(255,255,255,0.2)",
              color: "white",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px"
            }}
          >
            <Shield size={18} /> Get Verified
          </button>
        </div>

        {/* Search Bar - Only show for opportunities tab */}
        {activeTab === "opportunities" && (
          <div style={{ display: "flex", gap: "16px", marginBottom: "40px", flexWrap: "wrap" }}>
            <div style={{ flex: 1, display: "flex", alignItems: "center", background: "rgba(255,255,255,0.1)", borderRadius: "50px", padding: "8px 20px" }}>
              <Search size={20} style={{ marginRight: "12px" }} />
              <input 
                type="text" 
                placeholder="Search opportunities by title or industry..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ background: "transparent", border: "none", color: "white", width: "100%", outline: "none" }} 
              />
            </div>
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              style={{ background: "rgba(255,255,255,0.1)", border: "none", padding: "8px 24px", borderRadius: "50px", color: "white", cursor: "pointer" }}
            >
              <option value="all">All Types</option>
              <option value="Funding">Funding</option>
              <option value="Acquisition">Acquisition</option>
              <option value="Partnership">Partnership</option>
              <option value="Service">Service</option>
            </select>
            <button style={{ background: "rgba(255,255,255,0.1)", border: "none", padding: "8px 24px", borderRadius: "50px", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
              <Filter size={18} /> Filter
            </button>
          </div>
        )}

        {/* Opportunities Tab */}
        {activeTab === "opportunities" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", gap: "30px" }}>
            {filteredOpportunities.map((opp) => (
              <motion.div
                key={opp.id}
                whileHover={{ y: -10 }}
                className="glass-premium"
                style={{ padding: "24px", cursor: "pointer" }}
                onClick={() => opp.type === "Funding" && opp.founderVerified ? setSelectedRound(opp) : null}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "16px" }}>
                  <div style={{ padding: "8px 16px", borderRadius: "50px", background: "rgba(102,126,234,0.2)", fontSize: "14px" }}>
                    {opp.type}
                  </div>
                  {opp.type === "Funding" && opp.founderVerified && (
                    <div style={{ display: "flex", gap: "8px" }}>
                      <UserCheck size={16} color="#43e97b" title="Verified Founder" />
                      <Shield size={16} color="#ffd700" title="No Middleman" />
                    </div>
                  )}
                  {opp.verified && (
                    <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#43e97b" }} />
                  )}
                </div>
                
                <h3 style={{ fontSize: "20px", marginBottom: "12px" }}>{opp.title}</h3>
                
                {opp.type === "Funding" && opp.founderVerified && (
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                    <div style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #667eea, #764ba2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "16px",
                      fontWeight: "bold"
                    }}>
                      {opp.founderImage}
                    </div>
                    <div>
                      <div style={{ fontWeight: 500 }}>{opp.founder}</div>
                      <div className={`badge ${getBadgeClass(opp.trustBadge)}`} style={{ fontSize: "10px", padding: "2px 8px", borderRadius: "50px" }}>
                        {opp.trustBadge?.toUpperCase()} TRUST
                      </div>
                    </div>
                  </div>
                )}
                
                <div style={{ marginBottom: "16px" }}>
                  {opp.type === "Funding" && (
                    <>
                      <p><strong>Ask:</strong> {opp.ask}</p>
                      <p><strong>Equity:</strong> {opp.equity}</p>
                      <p><strong>Valuation:</strong> {opp.valuation}</p>
                    </>
                  )}
                  {opp.type === "Acquisition" && <p><strong>Valuation:</strong> {opp.valuation}</p>}
                  {opp.type === "Partnership" && <p><strong>Terms:</strong> {opp.terms}</p>}
                  {opp.type === "Service" && <p><strong>Budget:</strong> {opp.budget}</p>}
                  <p><strong>Industry:</strong> {opp.industry}</p>
                  <p><strong>Stage:</strong> {opp.stage}</p>
                  {opp.type === "Funding" && opp.trustScore && (
                    <p><strong>Trust Score:</strong> <span style={{ color: "#43e97b" }}>{opp.trustScore}/100</span></p>
                  )}
                </div>

                {opp.type === "Funding" && opp.founderVerified && (
                  <button 
                    className="btn-primary" 
                    style={{ width: "100%" }}
                    onClick={(e) => { e.stopPropagation(); setSelectedRound(opp); }}
                  >
                    Connect with Founder <ArrowRight size={16} style={{ marginLeft: "8px" }} />
                  </button>
                )}
                {opp.type !== "Funding" && (
                  <button className="btn-primary" style={{ width: "100%" }}>
                    View Details
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* Get Verified Tab */}
        {activeTab === "verify" && (
          <div>
            {/* Founder Verification Card */}
            <div className="glass-premium" style={{ padding: "32px", marginBottom: "24px", textAlign: "center" }}>
              <Building size={48} color="#764ba2" />
              <h3 style={{ fontSize: "24px", marginTop: "16px", marginBottom: "8px" }}>Are you a Founder?</h3>
              <p style={{ marginBottom: "20px" }}>Get verified to raise investments directly from investors</p>
              <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap", marginBottom: "24px" }}>
                <span className="badge-verified" style={{ padding: "4px 12px", borderRadius: "50px", fontSize: "12px" }}>✓ Company Verification</span>
                <span className="badge-verified" style={{ padding: "4px 12px", borderRadius: "50px", fontSize: "12px" }}>✓ Ownership Proof</span>
                <span className="badge-verified" style={{ padding: "4px 12px", borderRadius: "50px", fontSize: "12px" }}>✓ No Middlemen</span>
              </div>
              <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
                <button className="btn-primary" onClick={() => navigate("/founder-verification")}>
                  Apply for Verification
                </button>
                <button className="btn-outline" onClick={() => navigate("/founder/create-round")}>
                  <Plus size={16} style={{ marginRight: "6px" }} /> Create Investment Round
                </button>
                <button className="btn-outline" onClick={() => navigate("/founder/my-rounds")}>
                  <List size={16} style={{ marginRight: "6px" }} /> View My Rounds
                </button>
              </div>
            </div>

            {/* Investor Verification Card */}
            <div className="glass-premium" style={{ padding: "32px", textAlign: "center" }}>
              <Users size={48} color="#667eea" />
              <h3 style={{ fontSize: "24px", marginTop: "16px", marginBottom: "8px" }}>Are you an Investor?</h3>
              <p style={{ marginBottom: "20px" }}>Get verified to access exclusive investment opportunities</p>
              <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap", marginBottom: "24px" }}>
                <span className="badge-verified" style={{ padding: "4px 12px", borderRadius: "50px", fontSize: "12px" }}>✓ Identity Verification</span>
                <span className="badge-verified" style={{ padding: "4px 12px", borderRadius: "50px", fontSize: "12px" }}>✓ Funds Proof</span>
                <span className="badge-verified" style={{ padding: "4px 12px", borderRadius: "50px", fontSize: "12px" }}>✓ Direct Access</span>
              </div>
              <button className="btn-primary" onClick={() => navigate("/investor-verification")}>
                Apply for Investor Verification
              </button>
            </div>
          </div>
        )}
      </motion.div>

      {/* Investment Round Modal */}
      {selectedRound && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.95)",
          backdropFilter: "blur(10px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          padding: "20px",
          overflow: "auto"
        }} onClick={() => setSelectedRound(null)}>
          <div className="glass-premium" style={{ maxWidth: "700px", width: "100%", maxHeight: "85vh", overflow: "auto" }} onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div className={`badge ${getBadgeClass(selectedRound.trustBadge)}`} style={{ padding: "4px 12px", borderRadius: "50px", fontSize: "12px", fontWeight: "bold" }}>
                {selectedRound.trustBadge?.toUpperCase()} TRUST
              </div>
              <button onClick={() => setSelectedRound(null)} style={{ background: "none", border: "none", color: "white", fontSize: "24px", cursor: "pointer" }}>×</button>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "24px" }}>
              <div style={{
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #667eea, #764ba2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: "bold"
              }}>{selectedRound.founderImage}</div>
              <div>
                <h2>{selectedRound.company}</h2>
                <p>{selectedRound.founder} • {selectedRound.title || "Founder & CEO"}</p>
                <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
                  <span className="badge-verified" style={{ background: "rgba(67,233,123,0.2)", padding: "4px 12px", borderRadius: "50px", fontSize: "12px" }}><UserCheck size={12} /> Verified Founder</span>
                  <span className="badge-verified" style={{ background: "rgba(67,233,123,0.2)", padding: "4px 12px", borderRadius: "50px", fontSize: "12px" }}><Shield size={12} /> No Middleman</span>
                </div>
              </div>
            </div>

            <div style={{ background: "rgba(102,126,234,0.1)", borderRadius: "16px", padding: "20px", marginBottom: "24px" }}>
              <h4>✅ Direct Owner-to-Investor Trust Verified</h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "12px", fontSize: "14px" }}>
                <div>✓ Founder Identity Verified</div>
                <div>✓ Company Ownership Verified</div>
                <div>✓ No Middleman Declaration</div>
                <div>✓ Direct Communication Only</div>
                <div>✓ {selectedRound.documentsShared} Documents Shared</div>
                <div>✓ Response: {selectedRound.responseTime}</div>
              </div>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <h3>Investment Terms</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginTop: "16px" }}>
                <div><strong>Ask Amount:</strong> {selectedRound.ask}</div>
                <div><strong>Equity:</strong> {selectedRound.equity}</div>
                <div><strong>Valuation:</strong> {selectedRound.valuation}</div>
                <div><strong>Stage:</strong> {selectedRound.stage}</div>
                <div><strong>Already Raised:</strong> {selectedRound.raisedAmount}</div>
                <div><strong>Previous Investors:</strong> {selectedRound.investors?.join(", ") || "None"}</div>
              </div>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <h3>About the Company</h3>
              <p><strong>Problem:</strong> {selectedRound.problem}</p>
              <p><strong>Solution:</strong> {selectedRound.solution}</p>
              <p><strong>Traction:</strong> {selectedRound.traction}</p>
              <p><strong>Team:</strong> {selectedRound.team}</p>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <h3>Direct Message Founder</h3>
                <span style={{ fontSize: "12px", color: "#43e97b" }}>No middlemen • Direct only</span>
              </div>
              
              <div style={{ background: "rgba(0,0,0,0.3)", borderRadius: "16px", padding: "16px", height: "200px", overflow: "auto", marginBottom: "16px" }}>
                {messages.map(msg => (
                  <div key={msg.id} style={{ display: "flex", justifyContent: msg.sender === "investor" ? "flex-end" : "flex-start", marginBottom: "12px" }}>
                    <div style={{
                      maxWidth: "70%",
                      background: msg.sender === "investor" ? "linear-gradient(135deg, #667eea, #764ba2)" : "rgba(255,255,255,0.1)",
                      padding: "10px 14px",
                      borderRadius: msg.sender === "investor" ? "16px 4px 16px 16px" : "4px 16px 16px 16px"
                    }}>
                      <p style={{ margin: 0, fontSize: "14px" }}>{msg.text}</p>
                      <p style={{ margin: "4px 0 0", fontSize: "10px", color: "rgba(255,255,255,0.5)" }}>{msg.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: "12px" }}>
                <input 
                  type="text" 
                  value={message} 
                  onChange={(e) => setMessage(e.target.value)} 
                  onKeyPress={(e) => e.key === "Enter" && sendMessage()} 
                  placeholder="Type your message to the founder..." 
                  style={{ marginBottom: 0, flex: 1 }} 
                />
                <button onClick={sendMessage} style={{ background: "linear-gradient(135deg, #667eea, #764ba2)", border: "none", borderRadius: "12px", padding: "0 20px", cursor: "pointer" }}>
                  <Send size={18} color="white" />
                </button>
              </div>
            </div>

            <div style={{ display: "flex", gap: "16px" }}>
              <button className="btn-primary" style={{ flex: 1 }}>Request Investment Meeting</button>
              <button className="btn-outline" style={{ flex: 1 }}>Request Due Diligence</button>
            </div>
          </div>
        </div>
      )}

      {/* Chat Widget */}
      {chatOpen && (
        <div style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          width: "350px",
          height: "450px",
          background: "#1a1a2e",
          borderRadius: "16px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
          display: "flex",
          flexDirection: "column",
          zIndex: 1001,
          overflow: "hidden"
        }}>
          <div style={{ padding: "16px", background: "linear-gradient(135deg, #667eea, #764ba2)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div><h4 style={{ margin: 0 }}>Direct Founder Chat</h4><p style={{ fontSize: "10px", margin: "4px 0 0", opacity: 0.8 }}>Verified Owner • No Middleman</p></div>
            <button onClick={() => setChatOpen(false)} style={{ background: "none", border: "none", color: "white", fontSize: "20px", cursor: "pointer" }}>×</button>
          </div>
          <div style={{ flex: 1, overflow: "auto", padding: "16px" }}>
            {messages.slice(-5).map(msg => (
              <div key={msg.id} style={{ marginBottom: "12px", textAlign: msg.sender === "investor" ? "right" : "left" }}>
                <div style={{ display: "inline-block", background: msg.sender === "investor" ? "linear-gradient(135deg, #667eea, #764ba2)" : "rgba(255,255,255,0.1)", padding: "8px 12px", borderRadius: "12px", maxWidth: "80%" }}>
                  <p style={{ margin: 0, fontSize: "13px" }}>{msg.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ padding: "16px", borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", gap: "8px" }}>
            <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} onKeyPress={(e) => e.key === "Enter" && sendMessage()} placeholder="Message founder..." style={{ marginBottom: 0, fontSize: "13px", flex: 1 }} />
            <button onClick={sendMessage} style={{ background: "#667eea", border: "none", borderRadius: "8px", padding: "0 12px", cursor: "pointer" }}><Send size={16} color="white" /></button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Marketplace;