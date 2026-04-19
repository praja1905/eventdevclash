import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  TrendingUp, Users, Building, Calendar, Target, 
  BarChart3, DollarSign, Clock, Eye, ArrowRight, 
  X, CheckCircle, Zap, Rocket, Crown, Award,
  Share2, Heart, MessageCircle, Star, Sparkles,
  Wallet, CreditCard, Smartphone, Globe, Mail,
  Filter, PieChart, Activity, Percent
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Social Icons as custom components (avoiding conflicts with lucide-react)
const LinkedInIcon = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "currentColor"} strokeWidth="2">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "currentColor"} strokeWidth="2">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);

const InstagramIcon = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "currentColor"} strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "currentColor"} strokeWidth="2">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const YoutubeIcon = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "currentColor"} strokeWidth="2">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

function Promotion() {
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [campaignStep, setCampaignStep] = useState(1);
  const [promotionType, setPromotionType] = useState(null);
  const [campaignData, setCampaignData] = useState({
    name: "",
    budget: 500,
    duration: 7,
    targetAudience: "tech",
    platforms: ["linkedin", "twitter"]
  });

  const promotionTypes = [
    {
      id: "profile",
      name: "Profile Promotion",
      icon: Users,
      description: "Boost your professional profile visibility",
      color: "#7B68EE",
      benefits: ["Increase profile views", "More connection requests", "Better job opportunities"],
      price: 99,
      reach: "5K-20K",
      roi: "3x"
    },
    {
      id: "company",
      name: "Company Promotion",
      icon: Building,
      description: "Promote your company to investors & partners",
      color: "#00D4FF",
      benefits: ["Attract investors", "Find business partners", "Increase brand awareness"],
      price: 299,
      reach: "20K-100K",
      roi: "5x"
    },
    {
      id: "event",
      name: "Event Promotion",
      icon: Calendar,
      description: "Get more attendees for your events",
      color: "#00E5A0",
      benefits: ["More ticket sales", "Targeted audience", "Event visibility"],
      price: 199,
      reach: "10K-50K",
      roi: "4x"
    }
  ];

  const audienceOptions = [
    { id: "tech", name: "Tech Professionals", icon: Users, reach: "50K+" },
    { id: "investors", name: "Investors & VCs", icon: TrendingUp, reach: "25K+" },
    { id: "startups", name: "Startup Founders", icon: Rocket, reach: "40K+" },
    { id: "enterprise", name: "Enterprise Leaders", icon: Crown, reach: "30K+" }
  ];

  const platformOptions = [
    { id: "linkedin", name: "LinkedIn", icon: LinkedInIcon, color: "#0077B5" },
    { id: "twitter", name: "Twitter/X", icon: TwitterIcon, color: "#1DA1F2" },
    { id: "instagram", name: "Instagram", icon: InstagramIcon, color: "#E4405F" },
    { id: "facebook", name: "Facebook", icon: FacebookIcon, color: "#1877F2" },
    { id: "youtube", name: "YouTube", icon: YoutubeIcon, color: "#FF0000" }
  ];

  const activeCampaigns = [
    {
      id: 1,
      type: "profile",
      name: "Professional Growth Campaign",
      status: "active",
      budget: 299,
      spent: 187,
      impressions: 15420,
      clicks: 892,
      conversions: 45,
      startDate: "2024-03-01",
      endDate: "2024-03-08"
    },
    {
      id: 2,
      type: "company",
      name: "Investor Outreach",
      status: "active",
      budget: 499,
      spent: 312,
      impressions: 28450,
      clicks: 1245,
      conversions: 28,
      startDate: "2024-03-05",
      endDate: "2024-03-15"
    }
  ];

  const handleStartCampaign = (type) => {
    setPromotionType(type);
    setCampaignStep(2);
    toast.info(`Starting ${type.name} promotion campaign...`, {
      position: "top-right",
      autoClose: 2000,
      theme: "dark",
    });
  };

  const handleLaunchCampaign = () => {
    const loadingToast = toast.loading("Creating your campaign...", {
      position: "top-right",
      theme: "dark",
    });
    
    setTimeout(() => {
      toast.update(loadingToast, {
        render: "✅ Campaign launched successfully! Your promotion is now live.",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
      setCampaignStep(1);
      setPromotionType(null);
      setSelectedCampaign(null);
    }, 2000);
  };

  const calculateEstimatedReach = () => {
    return campaignData.budget * 50;
  };

  const calculateEstimatedClicks = () => {
    return Math.floor(campaignData.budget * 2.5);
  };

  const calculateEstimatedConversions = () => {
    return Math.floor(campaignData.budget * 0.3);
  };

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
          <TrendingUp size={48} color="#00D4FF" />
        </div>
        <h1 style={styles.title}>Smart Promotion Engine</h1>
        <p style={styles.subtitle}>
          AI-powered targeted campaigns • Performance-driven visibility
        </p>
        <div style={styles.trustBanner}>
          <Zap size={16} color="#00D4FF" />
          <span>Reach the right audience with verified targeting</span>
          <Rocket size={16} color="#00D4FF" />
        </div>
      </motion.div>

      {/* Active Campaigns Dashboard */}
      {activeCampaigns.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={styles.dashboardSection}
        >
          <h2 style={styles.sectionTitle}>Active Campaigns</h2>
          <div style={styles.campaignsGrid}>
            {activeCampaigns.map((campaign) => (
              <div key={campaign.id} style={styles.campaignCard}>
                <div style={styles.campaignHeader}>
                  <div style={styles.campaignType}>
                    {campaign.type === "profile" ? <Users size={20} /> : campaign.type === "company" ? <Building size={20} /> : <Calendar size={20} />}
                    <span>{campaign.type.toUpperCase()}</span>
                  </div>
                  <span style={styles.campaignStatus}>
                    <div style={styles.statusDot} />
                    Active
                  </span>
                </div>
                <h3 style={styles.campaignName}>{campaign.name}</h3>
                <div style={styles.campaignStats}>
                  <div><Eye size={14} /> {campaign.impressions.toLocaleString()} views</div>
                  <div><MouseIcon size={14} /> {campaign.clicks} clicks</div>
                  <div><Target size={14} /> {campaign.conversions} conversions</div>
                </div>
                <div style={styles.campaignProgress}>
                  <div style={styles.progressBar}>
                    <div style={{ ...styles.progressFill, width: `${(campaign.spent / campaign.budget) * 100}%` }} />
                  </div>
                  <span>${campaign.spent} / ${campaign.budget} spent</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Promotion Types Grid */}
      {campaignStep === 1 && !selectedCampaign && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={styles.typesSection}
        >
          <h2 style={styles.sectionTitle}>Choose Promotion Type</h2>
          <div style={styles.typesGrid}>
            {promotionTypes.map((type, i) => (
              <motion.div
                key={type.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                style={styles.typeCard}
              >
                <div style={{ ...styles.typeIcon, background: `${type.color}20` }}>
                  <type.icon size={32} color={type.color} />
                </div>
                <h3>{type.name}</h3>
                <p>{type.description}</p>
                <div style={styles.benefitsList}>
                  {type.benefits.map((benefit, idx) => (
                    <div key={idx}><CheckCircle size={12} color={type.color} /> {benefit}</div>
                  ))}
                </div>
                <div style={styles.typeFooter}>
                  <div>
                    <span style={styles.price}>${type.price}</span>
                    <span style={styles.priceLabel}>/campaign</span>
                  </div>
                  <div style={styles.typeMetrics}>
                    <span>📊 {type.reach} reach</span>
                    <span>📈 {type.roi} ROI</span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  style={{ ...styles.startBtn, background: `linear-gradient(135deg, ${type.color}, ${type.color}CC)` }}
                  onClick={() => handleStartCampaign(type)}
                >
                  Start Campaign <ArrowRight size={16} />
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Campaign Creation Modal */}
      <AnimatePresence>
        {promotionType && campaignStep === 2 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={styles.modalOverlay}
            onClick={() => {
              setPromotionType(null);
              setCampaignStep(1);
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              style={styles.modal}
              onClick={(e) => e.stopPropagation()}
            >
              <button style={styles.modalClose} onClick={() => {
                setPromotionType(null);
                setCampaignStep(1);
              }}>
                <X size={20} />
              </button>

              <div style={styles.modalHeader}>
                <div style={{ ...styles.modalIcon, background: `${promotionType.color}20` }}>
                  <promotionType.icon size={32} color={promotionType.color} />
                </div>
                <div>
                  <h2>Create {promotionType.name} Campaign</h2>
                  <p>Reach your target audience effectively</p>
                </div>
              </div>

              <div style={styles.formSection}>
                <label>Campaign Name</label>
                <input
                  type="text"
                  placeholder="e.g., Summer Growth Campaign"
                  style={styles.input}
                  value={campaignData.name}
                  onChange={(e) => setCampaignData({...campaignData, name: e.target.value})}
                />
              </div>

              <div style={styles.formRow}>
                <div style={styles.formGroup}>
                  <label>Budget ($)</label>
                  <div style={styles.budgetInput}>
                    <DollarSign size={18} color="#7B68EE" />
                    <input
                      type="number"
                      value={campaignData.budget}
                      onChange={(e) => setCampaignData({...campaignData, budget: Number(e.target.value)})}
                      min={50}
                      max={5000}
                      step={50}
                    />
                  </div>
                </div>
                <div style={styles.formGroup}>
                  <label>Duration (days)</label>
                  <div style={styles.budgetInput}>
                    <Clock size={18} color="#7B68EE" />
                    <input
                      type="number"
                      value={campaignData.duration}
                      onChange={(e) => setCampaignData({...campaignData, duration: Number(e.target.value)})}
                      min={1}
                      max={30}
                    />
                  </div>
                </div>
              </div>

              <div style={styles.formSection}>
                <label>Target Audience</label>
                <div style={styles.audienceGrid}>
                  {audienceOptions.map((audience) => (
                    <div
                      key={audience.id}
                      style={{
                        ...styles.audienceCard,
                        border: campaignData.targetAudience === audience.id ? "2px solid #7B68EE" : "1px solid rgba(255,255,255,0.1)"
                      }}
                      onClick={() => setCampaignData({...campaignData, targetAudience: audience.id})}
                    >
                      <audience.icon size={24} color="#7B68EE" />
                      <div>
                        <div style={styles.audienceName}>{audience.name}</div>
                        <div style={styles.audienceReach}>{audience.reach} reach</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={styles.formSection}>
                <label>Platforms</label>
                <div style={styles.platformGrid}>
                  {platformOptions.map((platform) => (
                    <div
                      key={platform.id}
                      style={{
                        ...styles.platformCard,
                        background: campaignData.platforms.includes(platform.id) ? `${platform.color}20` : "rgba(255,255,255,0.05)",
                        border: campaignData.platforms.includes(platform.id) ? `1px solid ${platform.color}` : "1px solid rgba(255,255,255,0.1)"
                      }}
                      onClick={() => {
                        if (campaignData.platforms.includes(platform.id)) {
                          setCampaignData({...campaignData, platforms: campaignData.platforms.filter(p => p !== platform.id)});
                        } else {
                          setCampaignData({...campaignData, platforms: [...campaignData.platforms, platform.id]});
                        }
                      }}
                    >
                      <platform.icon size={20} color={platform.color} />
                      <span>{platform.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={styles.estimatedSection}>
                <h4>Estimated Performance</h4>
                <div style={styles.estimatedGrid}>
                  <div style={styles.estimatedCard}>
                    <Eye size={20} color="#00D4FF" />
                    <div>
                      <div>Estimated Reach</div>
                      <strong>{calculateEstimatedReach().toLocaleString()}+</strong>
                    </div>
                  </div>
                  <div style={styles.estimatedCard}>
                    <MouseIcon size={20} color="#00E5A0" />
                    <div>
                      <div>Expected Clicks</div>
                      <strong>{calculateEstimatedClicks().toLocaleString()}+</strong>
                    </div>
                  </div>
                  <div style={styles.estimatedCard}>
                    <Target size={20} color="#FFB347" />
                    <div>
                      <div>Expected Conversions</div>
                      <strong>{calculateEstimatedConversions()}+</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div style={styles.totalSection}>
                <div>
                  <span>Total Campaign Cost</span>
                  <strong>${campaignData.budget}</strong>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  style={styles.launchBtn}
                  onClick={handleLaunchCampaign}
                >
                  <Rocket size={18} /> Launch Campaign
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Performance Analytics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        style={styles.analyticsSection}
      >
        <h2 style={styles.sectionTitle}>Performance Analytics</h2>
        <div style={styles.analyticsGrid}>
          <div style={styles.analyticsCard}>
            <div style={styles.analyticsIcon}><PieChart size={24} color="#7B68EE" /></div>
            <div>
              <div style={styles.analyticsLabel}>Total Impressions</div>
              <div style={styles.analyticsValue}>128.4K</div>
              <div style={styles.analyticsTrend}>↑ 23% from last month</div>
            </div>
          </div>
          <div style={styles.analyticsCard}>
            <div style={styles.analyticsIcon}><Activity size={24} color="#00D4FF" /></div>
            <div>
              <div style={styles.analyticsLabel}>Click-through Rate</div>
              <div style={styles.analyticsValue}>4.8%</div>
              <div style={styles.analyticsTrend}>↑ 0.5% from last month</div>
            </div>
          </div>
          <div style={styles.analyticsCard}>
            <div style={styles.analyticsIcon}><Percent size={24} color="#00E5A0" /></div>
            <div>
              <div style={styles.analyticsLabel}>Conversion Rate</div>
              <div style={styles.analyticsValue}>12.3%</div>
              <div style={styles.analyticsTrend}>↑ 2.1% from last month</div>
            </div>
          </div>
          <div style={styles.analyticsCard}>
            <div style={styles.analyticsIcon}><DollarSign size={24} color="#FFB347" /></div>
            <div>
              <div style={styles.analyticsLabel}>ROI</div>
              <div style={styles.analyticsValue}>324%</div>
              <div style={styles.analyticsTrend}>↑ 45% from last month</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Mouse Icon component
const MouseIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="5" y="2" width="14" height="20" rx="7" />
    <line x1="12" y1="6" x2="12" y2="12" />
  </svg>
);

const styles = {
  container: {
    minHeight: "100vh",
    background: "radial-gradient(ellipse at 20% 30%, #0a0a2a, #050510)",
    padding: "60px 5%",
  },
  header: { textAlign: "center", marginBottom: "48px" },
  headerIcon: { display: "inline-block", marginBottom: "20px" },
  title: { fontSize: "48px", fontWeight: 700, marginBottom: "16px", background: "linear-gradient(135deg, #fff, #7B68EE, #00D4FF)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" },
  subtitle: { fontSize: "18px", color: "rgba(255,255,255,0.6)", marginBottom: "20px" },
  trustBanner: { display: "inline-flex", alignItems: "center", gap: "12px", background: "rgba(0,212,255,0.1)", padding: "10px 24px", borderRadius: "100px", fontSize: "14px" },
  sectionTitle: { fontSize: "28px", fontWeight: 600, marginBottom: "24px" },
  dashboardSection: { marginBottom: "48px" },
  campaignsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "20px" },
  campaignCard: { background: "rgba(15,15,25,0.7)", backdropFilter: "blur(20px)", borderRadius: "20px", padding: "20px", border: "1px solid rgba(255,255,255,0.08)" },
  campaignHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" },
  campaignType: { display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#7B68EE" },
  campaignStatus: { display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#00E5A0" },
  statusDot: { width: "8px", height: "8px", borderRadius: "50%", background: "#00E5A0" },
  campaignName: { fontSize: "18px", fontWeight: 600, marginBottom: "12px" },
  campaignStats: { display: "flex", gap: "16px", fontSize: "12px", color: "rgba(255,255,255,0.6)", marginBottom: "16px" },
  campaignProgress: { marginTop: "12px" },
  progressBar: { height: "6px", background: "rgba(255,255,255,0.1)", borderRadius: "3px", marginBottom: "8px" },
  progressFill: { height: "100%", borderRadius: "3px", background: "linear-gradient(90deg, #7B68EE, #00D4FF)" },
  typesSection: { marginBottom: "48px" },
  typesGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "30px" },
  typeCard: { background: "rgba(15,15,25,0.7)", backdropFilter: "blur(20px)", borderRadius: "24px", padding: "28px", border: "1px solid rgba(255,255,255,0.08)" },
  typeIcon: { width: "64px", height: "64px", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" },
  benefitsList: { margin: "16px 0", display: "flex", flexDirection: "column", gap: "6px", fontSize: "12px" },
  typeFooter: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px", marginBottom: "20px" },
  price: { fontSize: "24px", fontWeight: 700 },
  priceLabel: { fontSize: "12px", color: "rgba(255,255,255,0.5)" },
  typeMetrics: { display: "flex", gap: "8px", fontSize: "11px", color: "rgba(255,255,255,0.5)" },
  startBtn: { width: "100%", padding: "12px", border: "none", borderRadius: "12px", color: "white", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" },
  modalOverlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.9)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 },
  modal: { background: "linear-gradient(135deg, #0f0f1f, #0a0a15)", borderRadius: "32px", maxWidth: "700px", width: "90%", maxHeight: "85vh", overflowY: "auto", padding: "32px", position: "relative", border: "1px solid rgba(255,255,255,0.1)" },
  modalClose: { position: "absolute", top: "20px", right: "20px", background: "rgba(255,255,255,0.05)", border: "none", borderRadius: "50%", width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "white" },
  modalHeader: { display: "flex", gap: "16px", marginBottom: "24px" },
  modalIcon: { width: "60px", height: "60px", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center" },
  formSection: { marginBottom: "20px" },
  formRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" },
  formGroup: { flex: 1 },
  input: { width: "100%", padding: "12px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white", fontSize: "14px" },
  budgetInput: { display: "flex", alignItems: "center", gap: "8px", background: "rgba(255,255,255,0.05)", borderRadius: "12px", padding: "8px 12px", marginTop: "8px" },
  audienceGrid: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px", marginTop: "12px" },
  audienceCard: { display: "flex", alignItems: "center", gap: "12px", padding: "12px", background: "rgba(255,255,255,0.03)", borderRadius: "12px", cursor: "pointer" },
  audienceName: { fontSize: "14px", fontWeight: 500 },
  audienceReach: { fontSize: "11px", color: "rgba(255,255,255,0.5)" },
  platformGrid: { display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "12px" },
  platformCard: { display: "flex", alignItems: "center", gap: "8px", padding: "10px 16px", borderRadius: "50px", cursor: "pointer", fontSize: "13px" },
  estimatedSection: { background: "rgba(0,212,255,0.05)", borderRadius: "16px", padding: "20px", margin: "20px 0" },
  estimatedGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginTop: "12px" },
  estimatedCard: { display: "flex", alignItems: "center", gap: "12px", padding: "12px", background: "rgba(255,255,255,0.03)", borderRadius: "12px" },
  totalSection: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 0", borderTop: "1px solid rgba(255,255,255,0.1)", marginTop: "20px" },
  launchBtn: { padding: "12px 24px", background: "linear-gradient(135deg, #00E5A0, #00B894)", border: "none", borderRadius: "12px", color: "white", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" },
  analyticsSection: { marginTop: "48px" },
  analyticsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" },
  analyticsCard: { display: "flex", alignItems: "center", gap: "16px", padding: "20px", background: "rgba(15,15,25,0.7)", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.08)" },
  analyticsIcon: { width: "50px", height: "50px", background: "rgba(123,104,238,0.15)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" },
  analyticsLabel: { fontSize: "12px", color: "rgba(255,255,255,0.5)" },
  analyticsValue: { fontSize: "24px", fontWeight: 700 },
  analyticsTrend: { fontSize: "11px", color: "#00E5A0" },
};

export default Promotion;