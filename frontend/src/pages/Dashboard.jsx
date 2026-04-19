import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Shield, User, Star, Calendar, Users, CheckCircle, AlertCircle,
  Search, MessageCircle, UserPlus, Check, X, Clock,
  MapPin, Briefcase, Award, TrendingUp, Bell, Mail,
  Heart, Share2, Activity, Globe
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Dashboard() {
  const [activeTab, setActiveTab] = useState("feed");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("all");
  const [connectionRequests, setConnectionRequests] = useState([
    { id: 1, name: "Dr. Sarah Chen", role: "AI Research Lead", company: "Google AI", location: "Mountain View, CA", country: "usa", avatar: "S", mutual: 8, timestamp: "2 min ago" },
    { id: 2, name: "Michael Rodriguez", role: "VP of Engineering", company: "Microsoft", location: "Seattle, WA", country: "usa", avatar: "M", mutual: 5, timestamp: "15 min ago" },
    { id: 3, name: "Priya Kapoor", role: "Founder & CEO", company: "TechStart AI", location: "Bangalore, India", country: "india", avatar: "P", mutual: 12, timestamp: "1 hour ago" }
  ]);

  const [contacts, setContacts] = useState([
    { id: 1, name: "Elon Musk", role: "CEO", company: "Tesla/SpaceX", location: "Austin, TX", country: "usa", avatar: "E", connected: true, trustScore: 98 },
    { id: 2, name: "Sundar Pichai", role: "CEO", company: "Google", location: "Mountain View, CA", country: "usa", avatar: "S", connected: true, trustScore: 97 },
    { id: 3, name: "Satya Nadella", role: "CEO", company: "Microsoft", location: "Redmond, WA", country: "usa", avatar: "N", connected: true, trustScore: 99 },
    { id: 4, name: "Mukesh Ambani", role: "Chairman", company: "Reliance Industries", location: "Mumbai, India", country: "india", avatar: "M", connected: true, trustScore: 96 },
    { id: 5, name: "Ratan Tata", role: "Chairman Emeritus", company: "Tata Group", location: "Mumbai, India", country: "india", avatar: "R", connected: true, trustScore: 100 }
  ]);

  const [feedPosts, setFeedPosts] = useState([
    { id: 1, author: "Elon Musk", avatar: "E", role: "CEO at Tesla", content: "Starship preparing for next orbital test flight. Exciting times ahead! 🚀", likes: 15234, comments: 892, shares: 2341, time: "2 hours ago" },
    { id: 2, author: "Sundar Pichai", avatar: "S", role: "CEO at Google", content: "Announcing Gemini - our most capable AI model yet. The future of AI is here.", likes: 8923, comments: 456, shares: 1234, time: "5 hours ago" },
    { id: 3, author: "Priya Kapoor", avatar: "P", role: "Founder at TechStart AI", content: "Just closed our Series A funding! Grateful to our investors and team. 🎉", likes: 234, comments: 45, shares: 67, time: "1 day ago" }
  ]);

  const [allProfessionals, setAllProfessionals] = useState([
    { id: 6, name: "Jeff Bezos", role: "Founder", company: "Amazon", location: "Seattle, WA", country: "usa", avatar: "J", trustScore: 98 },
    { id: 7, name: "Mark Zuckerberg", role: "CEO", company: "Meta", location: "Menlo Park, CA", country: "usa", avatar: "M", trustScore: 95 },
    { id: 8, name: "Narendra Modi", role: "Prime Minister", company: "Government of India", location: "New Delhi, India", country: "india", avatar: "N", trustScore: 94 },
    { id: 9, name: "Tim Cook", role: "CEO", company: "Apple", location: "Cupertino, CA", country: "usa", avatar: "T", trustScore: 97 },
    { id: 10, name: "Sam Altman", role: "CEO", company: "OpenAI", location: "San Francisco, CA", country: "usa", avatar: "S", trustScore: 96 },
    { id: 11, name: "Kumar Mangalam Birla", role: "Chairman", company: "Aditya Birla Group", location: "Mumbai, India", country: "india", avatar: "K", trustScore: 93 },
    { id: 12, name: "N. R. Narayana Murthy", role: "Founder", company: "Infosys", location: "Bangalore, India", country: "india", avatar: "N", trustScore: 99 }
  ]);

  const countries = [
    { code: "all", name: "All Countries", flag: "🌍" },
    { code: "usa", name: "United States", flag: "🇺🇸" },
    { code: "india", name: "India", flag: "🇮🇳" }
  ];

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isVerified = user.verificationStatus === "verified";

  const handleSendRequest = (professional) => {
    setAllProfessionals(prev => prev.filter(p => p.id !== professional.id));
    setConnectionRequests(prev => [...prev, {
      id: professional.id,
      name: professional.name,
      role: professional.role,
      company: professional.company,
      location: professional.location,
      country: professional.country,
      avatar: professional.avatar,
      mutual: Math.floor(Math.random() * 15) + 1,
      timestamp: "Just now"
    }]);
    toast.success(`Connection request sent to ${professional.name}!`);
  };

  const handleAcceptRequest = (request) => {
    setConnectionRequests(prev => prev.filter(r => r.id !== request.id));
    setContacts(prev => [...prev, {
      id: request.id,
      name: request.name,
      role: request.role,
      company: request.company,
      location: request.location,
      country: request.country,
      avatar: request.avatar,
      connected: true,
      trustScore: Math.floor(Math.random() * 20) + 80
    }]);
    toast.success(`You are now connected with ${request.name}! 🎉`);
  };

  const handleDeclineRequest = (request) => {
    setConnectionRequests(prev => prev.filter(r => r.id !== request.id));
    toast.info(`Connection request from ${request.name} declined`);
  };

  const handleLikePost = (postId) => {
    setFeedPosts(prev => prev.map(post => 
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    ));
    toast.success("Post liked!");
  };

  const filteredProfessionals = allProfessionals.filter(prof => {
    const matchesSearch = prof.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prof.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prof.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCountry = selectedCountry === "all" || prof.country === selectedCountry;
    return matchesSearch && matchesCountry;
  });

  return (
    <div style={styles.container}>
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
      
      <div style={styles.dashboardLayout}>
        {/* Left Sidebar */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} style={styles.sidebar}>
          <div style={styles.profileCard}>
            <div style={styles.profileAvatar}>{user.name?.charAt(0) || "U"}</div>
            <h3 style={styles.profileName}>{user.name || "User"}</h3>
            <p style={styles.profileRole}>Verified Professional</p>
            <div style={styles.profileStats}>
              <div><strong>{contacts.length}</strong> Connections</div>
              <div><strong>{connectionRequests.length}</strong> Requests</div>
            </div>
            <div style={styles.verificationBadge}>
              {isVerified ? <><CheckCircle size={14} color="#43e97b" /> Verified</> : <><AlertCircle size={14} color="#fa709a" /> Not Verified</>}
            </div>
            <button style={styles.editProfileBtn}>Edit Profile</button>
          </div>
          <div style={styles.statsMini}>
            <div><TrendingUp size={18} color="#00D4FF" /> Views: 1,234</div>
            <div><Users size={18} color="#00E5A0" /> Reach: 45.2K</div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div style={styles.mainContent}>
          <div style={styles.header}>
            <h1 style={styles.title}>Dashboard</h1>
            <p style={styles.subtitle}>Welcome back, {user.name || "Professional"}!</p>
          </div>

          <div style={styles.statsGrid}>
            <div style={styles.statCard}><User size={28} color="#667eea" /><div><div>Status</div><strong>{isVerified ? "Verified ✅" : "Pending ⚠️"}</strong></div></div>
            <div style={styles.statCard}><Users size={28} color="#00D4FF" /><div><div>Connections</div><strong>{contacts.length}</strong></div></div>
            <div style={styles.statCard}><Star size={28} color="#f093fb" /><div><div>Trust Score</div><strong>{isVerified ? "85" : "50"}</strong></div></div>
            <div style={styles.statCard}><Activity size={28} color="#00E5A0" /><div><div>Reach</div><strong>45.2K</strong></div></div>
          </div>

          <div style={styles.tabs}>
            <button style={{ ...styles.tab, borderBottom: activeTab === "feed" ? "2px solid #667eea" : "none" }} onClick={() => setActiveTab("feed")}>📱 Feed</button>
            <button style={{ ...styles.tab, borderBottom: activeTab === "connections" ? "2px solid #667eea" : "none" }} onClick={() => setActiveTab("connections")}>👥 Connections ({contacts.length})</button>
            <button style={{ ...styles.tab, borderBottom: activeTab === "requests" ? "2px solid #667eea" : "none" }} onClick={() => setActiveTab("requests")}>📨 Requests ({connectionRequests.length})</button>
            <button style={{ ...styles.tab, borderBottom: activeTab === "discover" ? "2px solid #667eea" : "none" }} onClick={() => setActiveTab("discover")}>🔍 Discover</button>
          </div>

          {/* Feed Tab */}
          {activeTab === "feed" && (
            <div style={styles.feedContainer}>
              {feedPosts.map((post) => (
                <div key={post.id} style={styles.postCard}>
                  <div style={styles.postHeader}>
                    <div style={styles.postAvatar}>{post.avatar}</div>
                    <div><div style={styles.postAuthor}>{post.author}</div><div style={styles.postMeta}>{post.role} • {post.time}</div></div>
                  </div>
                  <p style={styles.postContent}>{post.content}</p>
                  <div style={styles.postActions}>
                    <button onClick={() => handleLikePost(post.id)}><Heart size={18} /> {post.likes.toLocaleString()}</button>
                    <button><MessageCircle size={18} /> {post.comments}</button>
                    <button><Share2 size={18} /> {post.shares}</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Connections Tab */}
          {activeTab === "connections" && (
            <div style={styles.connectionsGrid}>
              {contacts.map((contact) => (
                <div key={contact.id} style={styles.connectionCard}>
                  <div style={styles.connectionAvatar}>{contact.avatar}</div>
                  <div><div style={styles.connectionName}>{contact.name}</div><div style={styles.connectionRole}>{contact.role} at {contact.company}</div><div><MapPin size={12} /> {contact.location}</div></div>
                  <div style={styles.connectionActions}>
                    <button style={styles.messageBtn}><MessageCircle size={16} /></button>
                    <button style={styles.trustBadge}>⭐ {contact.trustScore}</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Requests Tab */}
          {activeTab === "requests" && (
            <div style={styles.requestsContainer}>
              {connectionRequests.map((request) => (
                <div key={request.id} style={styles.requestCard}>
                  <div style={styles.requestAvatar}>{request.avatar}</div>
                  <div><div style={styles.requestName}>{request.name}</div><div style={styles.requestRole}>{request.role} at {request.company}</div><div style={styles.requestMutual}><Users size={12} /> {request.mutual} mutual</div></div>
                  <div style={styles.requestActions}>
                    <button style={styles.acceptBtn} onClick={() => handleAcceptRequest(request)}><Check size={16} /> Accept</button>
                    <button style={styles.declineBtn} onClick={() => handleDeclineRequest(request)}><X size={16} /></button>
                  </div>
                </div>
              ))}
              {connectionRequests.length === 0 && <div style={styles.emptyState}>No pending requests ✨</div>}
            </div>
          )}

          {/* Discover Tab */}
          {activeTab === "discover" && (
            <div>
              <div style={styles.searchSection}>
                <div style={styles.searchBar}><Search size={18} /><input type="text" placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} /></div>
                <select style={styles.countryFilter} value={selectedCountry} onChange={(e) => setSelectedCountry(e.target.value)}>
                  {countries.map(c => <option key={c.code} value={c.code}>{c.flag} {c.name}</option>)}
                </select>
              </div>
              <div style={styles.discoverGrid}>
                {filteredProfessionals.map((prof) => (
                  <div key={prof.id} style={styles.discoverCard}>
                    <div style={styles.discoverAvatar}>{prof.avatar}</div>
                    <div><div style={styles.discoverName}>{prof.name}</div><div style={styles.discoverRole}>{prof.role} at {prof.company}</div><div><MapPin size={12} /> {prof.location}</div></div>
                    <button style={styles.connectDiscoverBtn} onClick={() => handleSendRequest(prof)}><UserPlus size={16} /> Connect</button>
                  </div>
                ))}
                {filteredProfessionals.length === 0 && <div style={styles.emptyState}>No professionals found 🔍</div>}
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} style={styles.rightSidebar}>
          <div style={styles.notificationCard}>
            <h4><Bell size={16} /> Notifications</h4>
            <div style={styles.notificationItem}><div style={styles.notificationDot} /><div><strong>Connection accepted</strong><p>Sarah accepted your request</p><span>5 min ago</span></div></div>
            <div style={styles.notificationItem}><div style={styles.notificationDot} /><div><strong>New message</strong><p>Michael sent you a message</p><span>1 hour ago</span></div></div>
          </div>
          <div style={styles.activityCard}>
            <h4><Activity size={16} /> Recent Activity</h4>
            <div style={styles.activityItem}>👍 You liked Elon Musk's post</div>
            <div style={styles.activityItem}>🔗 You connected with Sundar Pichai</div>
            <div style={styles.activityItem}>💬 You commented on a post</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "radial-gradient(ellipse at 20% 30%, #0a0a2a, #050510)",
    padding: "30px 5%",
  },
  dashboardLayout: {
    display: "grid",
    gridTemplateColumns: "280px 1fr 300px",
    gap: "24px",
    maxWidth: "1600px",
    margin: "0 auto",
  },
  sidebar: { display: "flex", flexDirection: "column", gap: "20px" },
  profileCard: { background: "rgba(15,15,25,0.7)", borderRadius: "24px", padding: "24px", textAlign: "center", border: "1px solid rgba(255,255,255,0.08)" },
  profileAvatar: { width: "80px", height: "80px", borderRadius: "50%", background: "linear-gradient(135deg, #7B68EE, #00D4FF)", margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px", fontWeight: "bold" },
  profileName: { fontSize: "18px", fontWeight: 600, marginBottom: "4px" },
  profileRole: { fontSize: "13px", color: "rgba(255,255,255,0.5)", marginBottom: "16px" },
  profileStats: { display: "flex", justifyContent: "space-around", padding: "12px 0", borderTop: "1px solid rgba(255,255,255,0.1)", borderBottom: "1px solid rgba(255,255,255,0.1)", marginBottom: "16px" },
  verificationBadge: { fontSize: "12px", padding: "8px", borderRadius: "20px", background: "rgba(102,126,234,0.15)", marginBottom: "16px" },
  editProfileBtn: { width: "100%", padding: "10px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "50px", color: "white", cursor: "pointer" },
  statsMini: { background: "rgba(15,15,25,0.7)", borderRadius: "20px", padding: "16px", display: "flex", justifyContent: "space-between" },
  mainContent: { flex: 1 },
  header: { marginBottom: "24px" },
  title: { fontSize: "32px", fontWeight: 700, marginBottom: "4px" },
  subtitle: { color: "rgba(255,255,255,0.6)" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" },
  statCard: { display: "flex", alignItems: "center", gap: "12px", padding: "16px", background: "rgba(15,15,25,0.7)", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.08)" },
  tabs: { display: "flex", gap: "24px", marginBottom: "24px", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "12px" },
  tab: { background: "none", border: "none", color: "rgba(255,255,255,0.6)", padding: "8px 0", cursor: "pointer", fontSize: "14px" },
  feedContainer: { display: "flex", flexDirection: "column", gap: "20px" },
  postCard: { background: "rgba(15,15,25,0.7)", borderRadius: "20px", padding: "20px", border: "1px solid rgba(255,255,255,0.08)" },
  postHeader: { display: "flex", gap: "12px", marginBottom: "12px" },
  postAvatar: { width: "48px", height: "48px", borderRadius: "50%", background: "linear-gradient(135deg, #7B68EE, #00D4FF)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" },
  postAuthor: { fontWeight: 600, marginBottom: "2px" },
  postMeta: { fontSize: "12px", color: "rgba(255,255,255,0.5)" },
  postContent: { marginBottom: "16px", lineHeight: "1.5" },
  postActions: { display: "flex", gap: "24px", paddingTop: "12px", borderTop: "1px solid rgba(255,255,255,0.08)" },
  connectionsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" },
  connectionCard: { display: "flex", alignItems: "center", gap: "12px", padding: "16px", background: "rgba(15,15,25,0.7)", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.08)" },
  connectionAvatar: { width: "48px", height: "48px", borderRadius: "50%", background: "linear-gradient(135deg, #7B68EE, #00D4FF)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" },
  connectionName: { fontWeight: 600, fontSize: "14px" },
  connectionRole: { fontSize: "11px", color: "rgba(255,255,255,0.5)" },
  connectionActions: { marginLeft: "auto", display: "flex", gap: "8px" },
  messageBtn: { background: "rgba(102,126,234,0.2)", border: "none", padding: "6px", borderRadius: "50%", cursor: "pointer", color: "white" },
  trustBadge: { background: "rgba(255,180,71,0.2)", border: "none", padding: "4px 8px", borderRadius: "20px", fontSize: "11px", color: "#FFB347" },
  requestsContainer: { display: "flex", flexDirection: "column", gap: "16px" },
  requestCard: { display: "flex", alignItems: "center", gap: "16px", padding: "20px", background: "rgba(15,15,25,0.7)", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.08)" },
  requestAvatar: { width: "56px", height: "56px", borderRadius: "50%", background: "linear-gradient(135deg, #7B68EE, #00D4FF)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" },
  requestName: { fontWeight: 600, fontSize: "16px" },
  requestRole: { fontSize: "13px", color: "rgba(255,255,255,0.5)" },
  requestMutual: { fontSize: "11px", color: "#00E5A0", marginTop: "4px", display: "flex", alignItems: "center", gap: "4px" },
  requestActions: { marginLeft: "auto", display: "flex", gap: "12px" },
  acceptBtn: { display: "flex", alignItems: "center", gap: "6px", padding: "8px 16px", background: "rgba(0,229,160,0.15)", border: "1px solid #00E5A0", borderRadius: "50px", color: "#00E5A0", cursor: "pointer" },
  declineBtn: { background: "rgba(255,107,107,0.15)", border: "1px solid #FF6B6B", borderRadius: "50%", width: "36px", cursor: "pointer", color: "#FF6B6B" },
  searchSection: { display: "flex", gap: "16px", marginBottom: "20px" },
  searchBar: { flex: 1, display: "flex", alignItems: "center", gap: "12px", background: "rgba(255,255,255,0.05)", borderRadius: "50px", padding: "12px 20px" },
  countryFilter: { padding: "12px 20px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "50px", color: "white" },
  discoverGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px" },
  discoverCard: { display: "flex", alignItems: "center", gap: "12px", padding: "16px", background: "rgba(15,15,25,0.7)", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.08)" },
  discoverAvatar: { width: "48px", height: "48px", borderRadius: "50%", background: "linear-gradient(135deg, #7B68EE, #00D4FF)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" },
  discoverName: { fontWeight: 600, fontSize: "14px" },
  discoverRole: { fontSize: "11px", color: "rgba(255,255,255,0.5)" },
  connectDiscoverBtn: { marginLeft: "auto", display: "flex", alignItems: "center", gap: "6px", padding: "6px 12px", background: "linear-gradient(135deg, #7B68EE, #00D4FF)", border: "none", borderRadius: "20px", color: "white", fontSize: "11px", cursor: "pointer" },
  rightSidebar: { display: "flex", flexDirection: "column", gap: "20px" },
  notificationCard: { background: "rgba(15,15,25,0.7)", borderRadius: "20px", padding: "20px", border: "1px solid rgba(255,255,255,0.08)" },
  notificationItem: { display: "flex", gap: "12px", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" },
  notificationDot: { width: "8px", height: "8px", borderRadius: "50%", background: "#00D4FF", marginTop: "6px" },
  activityCard: { background: "rgba(15,15,25,0.7)", borderRadius: "20px", padding: "20px", border: "1px solid rgba(255,255,255,0.08)" },
  activityItem: { padding: "10px 0", fontSize: "13px", borderBottom: "1px solid rgba(255,255,255,0.05)" },
  emptyState: { textAlign: "center", padding: "40px", color: "rgba(255,255,255,0.4)" },
};

export default Dashboard;