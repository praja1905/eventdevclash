import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, Briefcase, MapPin, Star, MessageCircle, 
  UserPlus, CheckCircle, X, Search, Filter,
  Send, Clock, Award, Shield, Mail, Phone,
  Globe, Calendar, MoreVertical, Heart,
  Share2, Bookmark, Flag, Zap, Crown, Sparkles
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Network() {
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [messageInput, setMessageInput] = useState("");
  const [activeTab, setActiveTab] = useState("connections");
  const [searchQuery, setSearchQuery] = useState("");
  const [connectionRequests, setConnectionRequests] = useState([
    { id: 5, name: "David Kim", role: "Startup Founder", mutual: 8, avatar: "D", pending: true }
  ]);

  const [professionals, setProfessionals] = useState([
    { 
      id: 1, 
      name: "Alex Morgan", 
      role: "CEO at TechCorp", 
      location: "San Francisco", 
      verified: true, 
      trustScore: 98, 
      avatar: "A",
      mutualConnections: 12,
      bio: "Building the future of AI. Ex-Google, Stanford MBA.",
      skills: ["AI/ML", "Leadership", "Product Strategy"],
      experience: [
        { title: "CEO", company: "TechCorp", years: "2020-Present" },
        { title: "Product Lead", company: "Google", years: "2015-2020" }
      ],
      education: "Stanford University - MBA",
      connected: false,
      messages: []
    },
    { 
      id: 2, 
      name: "Priya Sharma", 
      role: "Investor at Sequoia", 
      location: "New York", 
      verified: true, 
      trustScore: 95, 
      avatar: "P",
      mutualConnections: 5,
      bio: "Investing in disruptive startups. Previously founded 2 unicorns.",
      skills: ["Venture Capital", "Due Diligence", "Networking"],
      experience: [
        { title: "Partner", company: "Sequoia", years: "2018-Present" },
        { title: "Founder", company: "Unicorn Inc", years: "2010-2018" }
      ],
      education: "Harvard Business School - MBA",
      connected: true,
      messages: [
        { id: 1, from: "Priya Sharma", message: "I saw your pitch deck. Impressive!", time: "Yesterday", isOwn: false },
        { id: 2, from: "You", message: "Thank you! Would love to discuss further", time: "Yesterday", isOwn: true },
        { id: 3, from: "Priya Sharma", message: "Let's schedule a call next week", time: "Yesterday", isOwn: false }
      ]
    },
    { 
      id: 3, 
      name: "Sarah Johnson", 
      role: "CTO at AI Labs", 
      location: "Seattle", 
      verified: true, 
      trustScore: 96, 
      avatar: "S",
      mutualConnections: 3,
      bio: "AI researcher turned CTO. PhD in Machine Learning.",
      skills: ["Deep Learning", "Computer Vision", "Team Building"],
      experience: [
        { title: "CTO", company: "AI Labs", years: "2021-Present" },
        { title: "Research Scientist", company: "OpenAI", years: "2018-2021" }
      ],
      education: "MIT - PhD in CS",
      connected: false,
      messages: []
    },
    { 
      id: 4, 
      name: "Mike Chen", 
      role: "Founder at GreenTech", 
      location: "Austin", 
      verified: true, 
      trustScore: 92, 
      avatar: "M",
      mutualConnections: 7,
      bio: "Clean energy entrepreneur. Forbes 30 Under 30.",
      skills: ["CleanTech", "Sustainability", "Fundraising"],
      experience: [
        { title: "Founder & CEO", company: "GreenTech", years: "2019-Present" }
      ],
      education: "Berkeley - MS Environmental Engineering",
      connected: false,
      messages: []
    }
  ]);

  const [messages, setMessages] = useState({});

  useEffect(() => {
    const initialMessages = {};
    professionals.forEach(prof => {
      if (prof.messages && prof.messages.length > 0) {
        initialMessages[prof.id] = prof.messages;
      } else {
        initialMessages[prof.id] = [];
      }
    });
    setMessages(initialMessages);
  }, []);

  const handleConnect = (person) => {
    setProfessionals(prev => prev.map(p => 
      p.id === person.id ? { ...p, connected: true } : p
    ));
    toast.success(`Connection request sent to ${person.name}!`, {
      position: "top-right",
      autoClose: 3000,
      theme: "dark",
    });
  };

  const handleAcceptRequest = (requestId) => {
    const request = connectionRequests.find(r => r.id === requestId);
    setConnectionRequests(prev => prev.filter(r => r.id !== requestId));
    setProfessionals(prev => [...prev, { 
      ...request, 
      connected: true,
      mutualConnections: request.mutual,
      messages: []
    }]);
    toast.success(`You are now connected with ${request.name}!`, {
      position: "top-right",
      autoClose: 3000,
      theme: "dark",
    });
  };

  const handleDeclineRequest = (requestId) => {
    const request = connectionRequests.find(r => r.id === requestId);
    setConnectionRequests(prev => prev.filter(r => r.id !== requestId));
    toast.info(`Connection request from ${request.name} declined`, {
      position: "top-right",
      autoClose: 3000,
      theme: "dark",
    });
  };

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedPerson) return;
    
    const newMessage = {
      id: Date.now(),
      from: "You",
      message: messageInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isOwn: true
    };
    
    setMessages(prev => ({
      ...prev,
      [selectedPerson.id]: [...(prev[selectedPerson.id] || []), newMessage]
    }));
    
    setMessageInput("");
    
    setTimeout(() => {
      const replyMessage = {
        id: Date.now() + 1,
        from: selectedPerson.name,
        message: "Thanks for reaching out! I'll get back to you soon.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isOwn: false
      };
      setMessages(prev => ({
        ...prev,
        [selectedPerson.id]: [...(prev[selectedPerson.id] || []), replyMessage]
      }));
      toast.info(`New message from ${selectedPerson.name}`, {
        position: "top-right",
        autoClose: 3000,
        theme: "dark",
      });
    }, 1000);
  };

  const filteredProfessionals = professionals.filter(prof =>
    prof.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    prof.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (prof.skills && prof.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  const connectedProfessionals = professionals.filter(p => p.connected);
  const pendingProfessionals = professionals.filter(p => !p.connected);

  return (
    <div style={styles.container}>
      <ToastContainer />
      
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        style={styles.header}
      >
        <div style={styles.headerIcon}>
          <Users size={48} color="#00D4FF" />
        </div>
        <h1 style={styles.title}>Professional Network</h1>
        <p style={styles.subtitle}>
          Connect with verified industry leaders • {connectedProfessionals.length} connections
        </p>
      </motion.div>

      {/* Search Bar */}
      <div style={styles.searchSection}>
        <div style={styles.searchBar}>
          <Search size={20} color="rgba(255,255,255,0.5)" />
          <input
            type="text"
            placeholder="Search by name, role, or skills..."
            style={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Filter size={20} color="rgba(255,255,255,0.5)" style={{ cursor: "pointer" }} />
        </div>
      </div>

      {/* Tabs */}
      <div style={styles.tabs}>
        <button 
          style={{ ...styles.tab, borderBottom: activeTab === "connections" ? "2px solid #7B68EE" : "none", color: activeTab === "connections" ? "white" : "rgba(255,255,255,0.6)" }}
          onClick={() => setActiveTab("connections")}
        >
          <Users size={18} /> Connections ({connectedProfessionals.length})
        </button>
        <button 
          style={{ ...styles.tab, borderBottom: activeTab === "requests" ? "2px solid #7B68EE" : "none", color: activeTab === "requests" ? "white" : "rgba(255,255,255,0.6)" }}
          onClick={() => setActiveTab("requests")}
        >
          <UserPlus size={18} /> Requests ({connectionRequests.length})
        </button>
        <button 
          style={{ ...styles.tab, borderBottom: activeTab === "discover" ? "2px solid #7B68EE" : "none", color: activeTab === "discover" ? "white" : "rgba(255,255,255,0.6)" }}
          onClick={() => setActiveTab("discover")}
        >
          <Sparkles size={18} /> Discover
        </button>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        {/* Left Panel - People List */}
        <div style={styles.peopleList}>
          {activeTab === "connections" && connectedProfessionals.map((prof) => (
            <motion.div
              key={prof.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ x: 5 }}
              style={{
                ...styles.peopleCard,
                background: selectedPerson?.id === prof.id ? "rgba(123,104,238,0.2)" : "rgba(255,255,255,0.03)"
              }}
              onClick={() => setSelectedPerson(prof)}
            >
              <div style={styles.peopleAvatar}>
                {prof.avatar}
              </div>
              <div style={styles.peopleInfo}>
                <div style={styles.peopleName}>
                  {prof.name}
                  {prof.verified && <Shield size={14} color="#00E5A0" />}
                </div>
                <div style={styles.peopleRole}>{prof.role}</div>
                <div style={styles.peopleMutual}>
                  <Users size={12} /> {prof.mutualConnections} mutual connections
                </div>
              </div>
              {messages[prof.id]?.filter(m => !m.isOwn).length > 0 && (
                <div style={styles.unreadBadge}>
                  {messages[prof.id].filter(m => !m.isOwn).length}
                </div>
              )}
            </motion.div>
          ))}

          {activeTab === "requests" && connectionRequests.map((req) => (
            <motion.div
              key={req.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              style={styles.requestCard}
            >
              <div style={styles.peopleAvatar}>{req.avatar}</div>
              <div style={styles.peopleInfo}>
                <div style={styles.peopleName}>{req.name}</div>
                <div style={styles.peopleRole}>{req.role}</div>
                <div style={styles.peopleMutual}>
                  <Users size={12} /> {req.mutual} mutual connections
                </div>
              </div>
              <div style={styles.requestActions}>
                <button style={styles.acceptBtn} onClick={() => handleAcceptRequest(req.id)}>
                  <CheckCircle size={16} /> Accept
                </button>
                <button style={styles.declineBtn} onClick={() => handleDeclineRequest(req.id)}>
                  <X size={16} />
                </button>
              </div>
            </motion.div>
          ))}

          {activeTab === "discover" && pendingProfessionals.map((prof) => (
            <motion.div
              key={prof.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ x: 5 }}
              style={styles.discoverCard}
              onClick={() => setSelectedPerson(prof)}
            >
              <div style={styles.peopleAvatar}>{prof.avatar}</div>
              <div style={styles.peopleInfo}>
                <div style={styles.peopleName}>
                  {prof.name}
                  {prof.verified && <Shield size={14} color="#00E5A0" />}
                </div>
                <div style={styles.peopleRole}>{prof.role}</div>
                <div style={styles.peopleMutual}>
                  <Users size={12} /> {prof.mutualConnections} mutual connections
                </div>
              </div>
              <button style={styles.connectBtn} onClick={(e) => { e.stopPropagation(); handleConnect(prof); }}>
                <UserPlus size={16} /> Connect
              </button>
            </motion.div>
          ))}
        </div>

        {/* Right Panel - Chat & Profile */}
        <div style={styles.chatPanel}>
          {selectedPerson ? (
            <>
              {/* Profile Header */}
              <div style={styles.chatHeader}>
                <div style={styles.chatHeaderInfo}>
                  <div style={styles.chatAvatar}>{selectedPerson.avatar}</div>
                  <div>
                    <div style={styles.chatName}>
                      {selectedPerson.name}
                      {selectedPerson.verified && <Shield size={16} color="#00E5A0" />}
                    </div>
                    <div style={styles.chatRole}>{selectedPerson.role}</div>
                    <div style={styles.chatLocation}>
                      <MapPin size={12} /> {selectedPerson.location}
                    </div>
                  </div>
                </div>
                <div style={styles.chatActions}>
                  <button style={styles.chatActionBtn}>
                    <Phone size={18} />
                  </button>
                  <button style={styles.chatActionBtn}>
                    <Mail size={18} />
                  </button>
                  <button style={styles.chatActionBtn}>
                    <MoreVertical size={18} />
                  </button>
                </div>
              </div>

              {/* Profile Details Toggle */}
              <details style={styles.profileDetails}>
                <summary style={styles.profileSummary}>
                  <Award size={16} /> View Full Profile
                </summary>
                <div style={styles.profileContent}>
                  <p><strong>Bio:</strong> {selectedPerson.bio}</p>
                  <p><strong>Skills:</strong> {selectedPerson.skills?.join(" • ")}</p>
                  <p><strong>Experience:</strong></p>
                  <ul>
                    {selectedPerson.experience?.map((exp, i) => (
                      <li key={i}>{exp.title} at {exp.company} ({exp.years})</li>
                    ))}
                  </ul>
                  <p><strong>Education:</strong> {selectedPerson.education}</p>
                  <div style={styles.trustScore}>
                    <Shield size={14} /> Trust Score: {selectedPerson.trustScore}/100
                  </div>
                </div>
              </details>

              {/* Messages */}
              <div style={styles.messagesArea}>
                {messages[selectedPerson.id]?.length > 0 ? (
                  messages[selectedPerson.id].map((msg) => (
                    <div key={msg.id} style={{
                      ...styles.message,
                      justifyContent: msg.isOwn ? "flex-end" : "flex-start"
                    }}>
                      <div style={{
                        ...styles.messageBubble,
                        background: msg.isOwn ? "linear-gradient(135deg, #7B68EE, #00D4FF)" : "rgba(255,255,255,0.1)"
                      }}>
                        <div style={styles.messageText}>{msg.message}</div>
                        <div style={styles.messageTime}>{msg.time}</div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div style={styles.noMessages}>
                    <MessageCircle size={32} color="rgba(255,255,255,0.3)" />
                    <p>No messages yet. Start a conversation!</p>
                  </div>
                )}
              </div>

              {/* Message Input */}
              <div style={styles.messageInputArea}>
                <input
                  type="text"
                  placeholder={`Message ${selectedPerson.name}...`}
                  style={styles.messageInput}
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                />
                <button style={styles.sendBtn} onClick={handleSendMessage}>
                  <Send size={18} />
                </button>
              </div>
            </>
          ) : (
            <div style={styles.noSelection}>
              <Users size={48} color="rgba(255,255,255,0.2)" />
              <h3>Select a conversation</h3>
              <p>Choose a professional from the list to start messaging</p>
            </div>
          )}
        </div>
      </div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        style={styles.statsSection}
      >
        <h2 style={styles.sectionTitle}>Network Insights</h2>
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <Users size={24} color="#7B68EE" />
            <div>
              <div style={styles.statValue}>{connectedProfessionals.length}</div>
              <div style={styles.statLabel}>Connections</div>
            </div>
          </div>
          <div style={styles.statCard}>
            <UserPlus size={24} color="#00D4FF" />
            <div>
              <div style={styles.statValue}>{connectionRequests.length}</div>
              <div style={styles.statLabel}>Pending Requests</div>
            </div>
          </div>
          <div style={styles.statCard}>
            <Star size={24} color="#FFB347" />
            <div>
              <div style={styles.statValue}>98</div>
              <div style={styles.statLabel}>Avg Trust Score</div>
            </div>
          </div>
          <div style={styles.statCard}>
            <Zap size={24} color="#00E5A0" />
            <div>
              <div style={styles.statValue}>45</div>
              <div style={styles.statLabel}>Profile Views</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "radial-gradient(ellipse at 20% 30%, #0a0a2a, #050510)",
    padding: "40px 5%",
  },
  header: { textAlign: "center", marginBottom: "32px" },
  headerIcon: { display: "inline-block", marginBottom: "16px" },
  title: { fontSize: "42px", fontWeight: 700, marginBottom: "12px", background: "linear-gradient(135deg, #fff, #7B68EE, #00D4FF)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" },
  subtitle: { fontSize: "16px", color: "rgba(255,255,255,0.6)" },
  searchSection: { marginBottom: "24px" },
  searchBar: { display: "flex", alignItems: "center", gap: "12px", background: "rgba(255,255,255,0.05)", borderRadius: "50px", padding: "12px 20px", maxWidth: "500px", margin: "0 auto" },
  searchInput: { flex: 1, background: "transparent", border: "none", color: "white", outline: "none", fontSize: "14px" },
  tabs: { display: "flex", justifyContent: "center", gap: "32px", marginBottom: "32px", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "12px" },
  tab: { background: "none", border: "none", padding: "8px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", transition: "all 0.3s" },
  mainContent: { display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "24px", minHeight: "60vh" },
  peopleList: { background: "rgba(15,15,25,0.5)", borderRadius: "20px", overflow: "hidden", maxHeight: "70vh", overflowY: "auto" },
  peopleCard: { display: "flex", alignItems: "center", gap: "12px", padding: "16px", cursor: "pointer", transition: "all 0.3s", borderBottom: "1px solid rgba(255,255,255,0.05)" },
  peopleAvatar: { width: "48px", height: "48px", borderRadius: "50%", background: "linear-gradient(135deg, #7B68EE, #00D4FF)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", fontSize: "18px" },
  peopleInfo: { flex: 1 },
  peopleName: { display: "flex", alignItems: "center", gap: "6px", fontWeight: 600, marginBottom: "4px" },
  peopleRole: { fontSize: "12px", color: "rgba(255,255,255,0.6)" },
  peopleMutual: { fontSize: "11px", color: "#00E5A0", marginTop: "4px", display: "flex", alignItems: "center", gap: "4px" },
  unreadBadge: { width: "20px", height: "20px", borderRadius: "50%", background: "#7B68EE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "bold" },
  requestCard: { display: "flex", alignItems: "center", gap: "12px", padding: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" },
  requestActions: { display: "flex", gap: "8px" },
  acceptBtn: { background: "rgba(0,229,160,0.2)", border: "none", padding: "6px 12px", borderRadius: "20px", color: "#00E5A0", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px", fontSize: "12px" },
  declineBtn: { background: "rgba(255,107,107,0.2)", border: "none", padding: "6px", borderRadius: "20px", color: "#FF6B6B", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", width: "28px" },
  discoverCard: { display: "flex", alignItems: "center", gap: "12px", padding: "16px", cursor: "pointer", transition: "all 0.3s", borderBottom: "1px solid rgba(255,255,255,0.05)" },
  connectBtn: { background: "linear-gradient(135deg, #7B68EE, #00D4FF)", border: "none", padding: "6px 12px", borderRadius: "20px", color: "white", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px", fontSize: "12px" },
  chatPanel: { background: "rgba(15,15,25,0.5)", borderRadius: "20px", display: "flex", flexDirection: "column", overflow: "hidden" },
  chatHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px", borderBottom: "1px solid rgba(255,255,255,0.1)" },
  chatHeaderInfo: { display: "flex", gap: "12px", alignItems: "center" },
  chatAvatar: { width: "50px", height: "50px", borderRadius: "50%", background: "linear-gradient(135deg, #7B68EE, #00D4FF)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", fontSize: "20px" },
  chatName: { display: "flex", alignItems: "center", gap: "6px", fontWeight: 600, fontSize: "18px" },
  chatRole: { fontSize: "12px", color: "rgba(255,255,255,0.6)" },
  chatLocation: { fontSize: "11px", color: "rgba(255,255,255,0.4)", display: "flex", alignItems: "center", gap: "4px", marginTop: "4px" },
  chatActions: { display: "flex", gap: "12px" },
  chatActionBtn: { background: "rgba(255,255,255,0.05)", border: "none", width: "36px", height: "36px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "white" },
  profileDetails: { padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", cursor: "pointer" },
  profileSummary: { display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#7B68EE" },
  profileContent: { marginTop: "12px", fontSize: "13px", color: "rgba(255,255,255,0.7)", lineHeight: "1.6" },
  trustScore: { marginTop: "12px", display: "flex", alignItems: "center", gap: "6px", color: "#00E5A0" },
  messagesArea: { flex: 1, padding: "20px", overflowY: "auto", minHeight: "300px", maxHeight: "400px" },
  message: { display: "flex", marginBottom: "16px" },
  messageBubble: { maxWidth: "70%", padding: "10px 14px", borderRadius: "18px" },
  messageText: { fontSize: "14px", wordWrap: "break-word" },
  messageTime: { fontSize: "10px", color: "rgba(255,255,255,0.5)", marginTop: "4px", textAlign: "right" },
  noMessages: { textAlign: "center", padding: "40px", color: "rgba(255,255,255,0.3)" },
  messageInputArea: { display: "flex", gap: "12px", padding: "20px", borderTop: "1px solid rgba(255,255,255,0.1)" },
  messageInput: { flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "25px", padding: "12px 20px", color: "white", outline: "none" },
  sendBtn: { background: "linear-gradient(135deg, #7B68EE, #00D4FF)", border: "none", width: "44px", height: "44px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" },
  noSelection: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", color: "rgba(255,255,255,0.3)", gap: "12px" },
  statsSection: { marginTop: "48px" },
  sectionTitle: { fontSize: "24px", fontWeight: 600, marginBottom: "20px" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" },
  statCard: { display: "flex", alignItems: "center", gap: "16px", padding: "20px", background: "rgba(15,15,25,0.5)", borderRadius: "16px" },
  statValue: { fontSize: "28px", fontWeight: 700 },
  statLabel: { fontSize: "12px", color: "rgba(255,255,255,0.5)" },
};

export default Network;