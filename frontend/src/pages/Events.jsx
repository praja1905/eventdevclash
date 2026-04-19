import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calendar, MapPin, DollarSign, Shield, Clock, Users, 
  Star, Award, AlertTriangle, CheckCircle, X, 
  FileText, CreditCard, RefreshCw, MessageCircle,
  Flag, Lock, Wallet, TrendingUp, Sparkles, Zap,
  Code, Briefcase, Users as UsersIcon, Music, 
  Coffee, Mountain, Wine, Mic, Camera, Gift,
  Trophy, Heart, Share2, Bookmark, Eye, ThumbsUp
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Events() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookingStep, setBookingStep] = useState(1);
  const [tickets, setTickets] = useState(1);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");

  // Categories with icons
  const categories = [
    { id: "all", name: "All Events", icon: Sparkles, color: "#7B68EE" },
    { id: "hackathon", name: "Hackathons", icon: Code, color: "#00D4FF" },
    { id: "seminar", name: "Seminars", icon: Mic, color: "#00E5A0" },
    { id: "webinar", name: "Webinars", icon: Camera, color: "#FFB347" },
    { id: "workshop", name: "Workshops", icon: Briefcase, color: "#FF6B6B" },
    { id: "concert", name: "Concerts", icon: Music, color: "#f093fb" },
    { id: "social", name: "Social Meetups", icon: Coffee, color: "#4facfe" },
    { id: "trekking", name: "Trekking", icon: Mountain, color: "#43e97b" },
    { id: "networking", name: "Networking", icon: UsersIcon, color: "#fa709a" }
  ];

  // Events data - Rich and Detailed
  const events = [
    // Hackathons
    { 
      id: 1, 
      title: "Global AI Hackathon 2024", 
      date: "Dec 15-17, 2024", 
      time: "9:00 AM - 9:00 PM",
      location: "Bangalore, India", 
      price: 49, 
      originalPrice: 199,
      organizer: "TechStars India", 
      organizerVerified: true,
      organizerLogo: "TS",
      organizerEvents: 24,
      organizerFollowers: "12.5K",
      trustScore: 98, 
      attendees: 1234, 
      category: "hackathon",
      description: "48-hour coding marathon to build AI solutions for real-world problems. $100,000 in prizes!",
      longDescription: "Join 1000+ developers, designers, and product managers for the biggest AI hackathon in Asia. Work on challenges from Google, Microsoft, and OpenAI. Mentorship from industry experts. Food and accommodation included.",
      refundPolicy: "Full refund if cancelled 14+ days before. 50% refund 7-14 days. No refund within 7 days.",
      escrowProtected: true,
      organizerVerified: true,
      pastEvents: [
        { year: 2023, attendees: 850, winner: "NeuralMind", prizePool: "$50K" },
        { year: 2022, attendees: 620, winner: "DataWiz", prizePool: "$30K" }
      ],
      speakers: [
        { name: "Dr. Sarah Chen", role: "AI Lead at Google", image: "S" },
        { name: "Prof. Amit Sharma", role: "IIT Delhi", image: "A" }
      ],
      schedule: [
        { day: "Day 1", time: "9:00 AM", activity: "Inauguration & Problem Statement Release" },
        { day: "Day 1", time: "10:00 AM", activity: "Hacking Begins" },
        { day: "Day 2", time: "4:00 PM", activity: "Submission Deadline" },
        { day: "Day 2", time: "6:00 PM", activity: "Judging & Awards" }
      ],
      perks: ["Free Food", "Goodies", "Networking", "Mentorship", "Certificates"],
      rating: 4.9,
      totalRatings: 234
    },
    // Seminars
    { 
      id: 2, 
      title: "Future of Web3 & Blockchain", 
      date: "Jan 20, 2025", 
      time: "2:00 PM - 6:00 PM",
      location: "Mumbai, India", 
      price: 99, 
      originalPrice: 299,
      organizer: "Blockchain Council", 
      organizerVerified: true,
      organizerLogo: "BC",
      organizerEvents: 56,
      organizerFollowers: "45.2K",
      trustScore: 96, 
      attendees: 567, 
      category: "seminar",
      description: "Expert panel discussion on Web3, DeFi, and the future of decentralized internet.",
      longDescription: "Learn from industry leaders about the next generation of the internet. Topics include DeFi, NFTs, DAOs, and regulatory landscape. Networking session with investors included.",
      refundPolicy: "Full refund 7+ days before. 50% refund 3-7 days. No refund within 3 days.",
      escrowProtected: true,
      organizerVerified: true,
      pastEvents: [{ year: 2023, attendees: 420, topic: "Crypto Regulations" }],
      speakers: [
        { name: "Vitalik Buterin", role: "Ethereum Founder", image: "V" },
        { name: "Nitin Gaur", role: "IBM Blockchain", image: "N" }
      ],
      schedule: [
        { time: "2:00 PM", activity: "Registration" },
        { time: "2:30 PM", activity: "Keynote: Future of Web3" },
        { time: "4:00 PM", activity: "Panel Discussion" },
        { time: "5:00 PM", activity: "Networking & Cocktails" }
      ],
      perks: ["Networking", "Certificate", "Goodie Bag", "Refreshments"],
      rating: 4.7,
      totalRatings: 567
    },
    // Concerts
    { 
      id: 3, 
      title: "AR Rahman Live in Concert", 
      date: "Feb 5, 2025", 
      time: "7:00 PM - 11:00 PM",
      location: "Delhi, India", 
      price: 999, 
      originalPrice: 1999,
      organizer: "LiveNation India", 
      organizerVerified: true,
      organizerLogo: "LN",
      organizerEvents: 128,
      organizerFollowers: "890K",
      trustScore: 99, 
      attendees: 3456, 
      category: "concert",
      description: "Experience the magic of AR Rahman live on stage. 20+ hit songs, special effects, and more!",
      longDescription: "The Mozart of Madras returns to Delhi for one night only. Performances from Slumdog Millionaire, Roja, Bombay, and latest hits. Special guest appearance by Hariharan.",
      refundPolicy: "No refunds for this event.",
      escrowProtected: true,
      organizerVerified: true,
      pastEvents: [
        { year: 2023, venue: "Mumbai", attendees: 5000, rating: 4.9 },
        { year: 2023, venue: "Chennai", attendees: 4500, rating: 4.8 }
      ],
      speakers: [],
      schedule: [
        { time: "7:00 PM", activity: "Doors Open" },
        { time: "8:00 PM", activity: "Opening Act" },
        { time: "9:00 PM", activity: "AR Rahman Performance" }
      ],
      perks: ["VIP Lounge Access", "Meet & Greet", "Merchandise", "Parking"],
      rating: 4.9,
      totalRatings: 3456
    },
    // Trekking
    { 
      id: 4, 
      title: "Himalayan Trek - Valley of Flowers", 
      date: "Mar 10-17, 2025", 
      time: "7 Days",
      location: "Uttarakhand, India", 
      price: 14999, 
      originalPrice: 24999,
      organizer: "India Hikers", 
      organizerVerified: true,
      organizerLogo: "IH",
      organizerEvents: 34,
      organizerFollowers: "78K",
      trustScore: 97, 
      attendees: 234, 
      category: "trekking",
      description: "7-day trek through the beautiful Valley of Flowers. Camp under stars, witness rare flowers.",
      longDescription: "Experience the breathtaking beauty of the Himalayas. Trek through meadows, forests, and snow-capped peaks. Professional guides, camping equipment, and meals included.",
      refundPolicy: "Full refund 30+ days before. 50% refund 15-30 days. No refund within 15 days.",
      escrowProtected: true,
      organizerVerified: true,
      pastEvents: [
        { year: 2023, trek: "Hampta Pass", attendees: 120, success: "98%" },
        { year: 2022, trek: "Kedarkantha", attendees: 95, success: "100%" }
      ],
      speakers: [],
      schedule: [
        { day: "Day 1", activity: "Reach Base Camp, Orientation" },
        { day: "Day 2-6", activity: "Trekking & Camping" },
        { day: "Day 7", activity: "Return & Celebration" }
      ],
      perks: ["Professional Guide", "Camping Gear", "Meals", "First Aid", "Certificates"],
      rating: 4.8,
      totalRatings: 234
    },
    // Webinar
    { 
      id: 5, 
      title: "Mastering React & Next.js", 
      date: "Jan 5, 2025", 
      time: "10:00 AM - 1:00 PM",
      location: "Online (Zoom)", 
      price: 29, 
      originalPrice: 99,
      organizer: "Tech Tutorials", 
      organizerVerified: true,
      organizerLogo: "TT",
      organizerEvents: 89,
      organizerFollowers: "234K",
      trustScore: 95, 
      attendees: 5678, 
      category: "webinar",
      description: "Live webinar with industry experts. Learn advanced React patterns and Next.js 14.",
      longDescription: "Master modern React development. Topics include Server Components, Server Actions, and Performance Optimization. Q&A session included. Recording available for 30 days.",
      refundPolicy: "Full refund 3+ days before. No refund within 3 days.",
      escrowProtected: true,
      organizerVerified: true,
      pastEvents: [{ title: "TypeScript Masterclass", attendees: 3200, rating: 4.7 }],
      speakers: [{ name: "Lee Robinson", role: "Vercel", image: "L" }],
      schedule: [{ time: "10:00 AM", activity: "Session Starts" }],
      perks: ["Recording Access", "Certificate", "Slides", "Q&A"],
      rating: 4.8,
      totalRatings: 5678
    },
    // Social Meetup
    { 
      id: 6, 
      title: "Startup Founders Meetup", 
      date: "Jan 12, 2025", 
      time: "6:00 PM - 9:00 PM",
      location: "Bangalore, India", 
      price: 49, 
      originalPrice: 99,
      organizer: "Startup Grind", 
      organizerVerified: true,
      organizerLogo: "SG",
      organizerEvents: 45,
      organizerFollowers: "67K",
      trustScore: 94, 
      attendees: 345, 
      category: "social",
      description: "Connect with fellow founders, investors, and mentors. Pitch your idea, get feedback.",
      longDescription: "Monthly meetup for startup founders. Includes lightning talks, networking, and open mic. Drinks and snacks included.",
      refundPolicy: "Full refund 2+ days before. No refund within 2 days.",
      escrowProtected: true,
      organizerVerified: true,
      pastEvents: [{ month: "Nov 2024", attendees: 280, investors: 12 }],
      speakers: [{ name: "Rajesh Sawhney", role: "Founder, GSF", image: "R" }],
      schedule: [
        { time: "6:00 PM", activity: "Registration & Networking" },
        { time: "7:00 PM", activity: "Lightning Talks" },
        { time: "8:00 PM", activity: "Open Mic & Pitches" },
        { time: "8:30 PM", activity: "Networking" }
      ],
      perks: ["Drinks", "Snacks", "Networking", "Pitch Opportunity"],
      rating: 4.6,
      totalRatings: 345
    }
  ];

  // Filter events by category
  const filteredEvents = activeCategory === "all" 
    ? events 
    : events.filter(e => e.category === activeCategory);

  const handleBooking = () => setBookingStep(2);
  
  const confirmBooking = () => {
    setBookingConfirmed(true);
    toast.success(`🎉 Booking confirmed! $${selectedEvent.price * tickets} held in escrow. Your tickets are secured!`, {
      position: "top-right",
      autoClose: 4000,
      theme: "dark",
    });
    setTimeout(() => {
      setSelectedEvent(null);
      setBookingStep(1);
      setBookingConfirmed(false);
    }, 2500);
  };

  const reportFraud = () => {
    toast.warning("🚨 Fraud report submitted. Our trust & safety team will investigate within 24 hours.", {
      position: "top-right",
      autoClose: 4000,
      theme: "dark",
    });
  };

  return (
    <div style={styles.container}>
      <ToastContainer />
      
      {/* Hero Header */}
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} style={styles.hero}>
        <div style={styles.heroContent}>
          <Sparkles size={56} color="#00D4FF" />
          <h1 style={styles.heroTitle}>Discover Amazing Events</h1>
          <p style={styles.heroSubtitle}>Hackathons • Concerts • Treks • Webinars • Meetups</p>
          <div style={styles.trustStrip}>
            <Shield size={14} color="#00E5A0" />
            <span>100% Escrow Protection</span>
            <CheckCircle size={14} color="#00E5A0" />
            <span>Verified Organizers</span>
            <Lock size={14} color="#00E5A0" />
            <span>Secure Payments</span>
          </div>
        </div>
      </motion.div>

      {/* Categories */}
      <div style={styles.categoriesWrapper}>
        <div style={styles.categoriesContainer}>
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              whileHover={{ scale: 1.05 }}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                ...styles.categoryBtn,
                background: activeCategory === cat.id ? `linear-gradient(135deg, ${cat.color}, ${cat.color}CC)` : "rgba(255,255,255,0.05)",
                border: activeCategory === cat.id ? "none" : "1px solid rgba(255,255,255,0.1)"
              }}
            >
              <cat.icon size={18} color={activeCategory === cat.id ? "white" : cat.color} />
              <span>{cat.name}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Event Grid */}
      <div style={styles.grid}>
        {filteredEvents.map((event, i) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -5 }}
            style={styles.card}
          >
            {/* Badges */}
            <div style={styles.cardBadges}>
              {event.escrowProtected && <span style={styles.escrowBadge}><Lock size={10} /> Escrow</span>}
              {event.organizerVerified && <span style={styles.verifiedBadge}><CheckCircle size={10} /> Verified</span>}
              {event.originalPrice && (
                <span style={styles.discountBadge}>{Math.round((1 - event.price/event.originalPrice)*100)}% OFF</span>
              )}
            </div>

            {/* Event Image */}
            <div style={styles.cardImage}>
              {event.category === "hackathon" && <Code size={40} color="#00D4FF" />}
              {event.category === "concert" && <Music size={40} color="#f093fb" />}
              {event.category === "trekking" && <Mountain size={40} color="#43e97b" />}
              {event.category === "seminar" && <Mic size={40} color="#00E5A0" />}
              {event.category === "webinar" && <Camera size={40} color="#FFB347" />}
              {event.category === "social" && <Coffee size={40} color="#fa709a" />}
            </div>

            {/* Content */}
            <div style={styles.cardContent}>
              <h3 style={styles.cardTitle}>{event.title}</h3>
              <div style={styles.cardMeta}>
                <span><Calendar size={12} /> {event.date}</span>
                <span><MapPin size={12} /> {event.location}</span>
              </div>
              <div style={styles.cardStats}>
                <span><Users size={12} /> {event.attendees.toLocaleString()}</span>
                <span><Star size={12} color="#FFB347" /> {event.rating}</span>
                <span><Shield size={12} color="#00D4FF" /> {event.trustScore}</span>
              </div>
              <div style={styles.cardPrice}>
                <span style={styles.currentPrice}>${event.price}</span>
                {event.originalPrice && <span style={styles.originalPrice}>${event.originalPrice}</span>}
                <button style={styles.bookBtn} onClick={() => setSelectedEvent(event)}>Book Now</button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Event Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={styles.modalOverlay}
            onClick={() => !bookingConfirmed && setSelectedEvent(null)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} style={styles.modal}
              onClick={e => e.stopPropagation()}>
              
              <button style={styles.closeBtn} onClick={() => setSelectedEvent(null)}><X size={20} /></button>

              {!bookingConfirmed ? (
                <>
                  {/* Modal Header */}
                  <div style={styles.modalHeader}>
                    <h2>{selectedEvent.title}</h2>
                    <div style={styles.modalBadges}>
                      <span style={styles.modalEscrow}><Lock size={12} /> Escrow Protected</span>
                      <span style={styles.modalVerified}><CheckCircle size={12} /> Verified Organizer</span>
                    </div>
                  </div>

                  {bookingStep === 1 ? (
                    <>
                      {/* Organizer Info */}
                      <div style={styles.organizerCard}>
                        <div style={styles.organizerAvatar}>{selectedEvent.organizerLogo}</div>
                        <div>
                          <div style={styles.organizerName}>{selectedEvent.organizer}</div>
                          <div style={styles.organizerStats}>
                            <span>{selectedEvent.organizerEvents} events</span>
                            <span>{selectedEvent.organizerFollowers} followers</span>
                          </div>
                        </div>
                        <div style={styles.organizerTrust}>⭐ {selectedEvent.trustScore} Trust Score</div>
                      </div>

                      {/* Event Details Grid */}
                      <div style={styles.detailGrid}>
                        <div><Calendar size={16} /> {selectedEvent.date}</div>
                        <div><Clock size={16} /> {selectedEvent.time}</div>
                        <div><MapPin size={16} /> {selectedEvent.location}</div>
                        <div><Users size={16} /> {selectedEvent.attendees.toLocaleString()} attending</div>
                      </div>

                      {/* Description */}
                      <div style={styles.section}>
                        <h4>About this event</h4>
                        <p>{selectedEvent.longDescription || selectedEvent.description}</p>
                      </div>

                      {/* Past Events - Show organizer credibility */}
                      {selectedEvent.pastEvents && selectedEvent.pastEvents.length > 0 && (
                        <div style={styles.section}>
                          <h4>📊 Past Events by {selectedEvent.organizer}</h4>
                          <div style={styles.pastEventsGrid}>
                            {selectedEvent.pastEvents.map((past, idx) => (
                              <div key={idx} style={styles.pastEventCard}>
                                <Trophy size={20} color="#FFB347" />
                                <div>
                                  <div><strong>{past.year || past.month || past.venue}</strong></div>
                                  <div style={{ fontSize: "12px" }}>{past.attendees} attendees • {past.rating ? `⭐ ${past.rating}` : past.success ? `✅ ${past.success}` : `🏆 ${past.winner}`}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Speakers */}
                      {selectedEvent.speakers && selectedEvent.speakers.length > 0 && (
                        <div style={styles.section}>
                          <h4>🎤 Speakers</h4>
                          <div style={styles.speakersGrid}>
                            {selectedEvent.speakers.map((speaker, idx) => (
                              <div key={idx} style={styles.speakerCard}>
                                <div style={styles.speakerAvatar}>{speaker.image}</div>
                                <div>
                                  <div style={styles.speakerName}>{speaker.name}</div>
                                  <div style={styles.speakerRole}>{speaker.role}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Schedule */}
                      {selectedEvent.schedule && (
                        <div style={styles.section}>
                          <h4>📅 Schedule</h4>
                          <div style={styles.scheduleGrid}>
                            {selectedEvent.schedule.map((item, idx) => (
                              <div key={idx} style={styles.scheduleItem}>
                                <span style={styles.scheduleTime}>{item.time || item.day}</span>
                                <span>{item.activity}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Perks */}
                      <div style={styles.section}>
                        <h4>✨ What's Included</h4>
                        <div style={styles.perksGrid}>
                          {selectedEvent.perks.map((perk, idx) => (
                            <span key={idx} style={styles.perkTag}><CheckCircle size={12} color="#00E5A0" /> {perk}</span>
                          ))}
                        </div>
                      </div>

                      {/* Cancellation Policy */}
                      <div style={styles.policyBox}>
                        <FileText size={16} color="#FFB347" />
                        <div>
                          <strong>Cancellation Policy</strong>
                          <p style={styles.policyText}>{selectedEvent.refundPolicy}</p>
                        </div>
                      </div>

                      {/* Escrow Explanation */}
                      <div style={styles.escrowInfoBox}>
                        <Shield size={20} color="#00D4FF" />
                        <div>
                          <strong>🔒 What is Escrow Protection?</strong>
                          <p style={styles.escrowText}>Your payment is held securely by our platform until the event is completed. If the event is cancelled or fraudulent, you get 100% money back.</p>
                        </div>
                      </div>

                      {/* Ticket Selection */}
                      <div style={styles.ticketBox}>
                        <h4>Select Tickets</h4>
                        <div style={styles.ticketSelector}>
                          <button style={styles.ticketBtn} onClick={() => setTickets(Math.max(1, tickets - 1))}>-</button>
                          <span style={styles.ticketCount}>{tickets}</span>
                          <button style={styles.ticketBtn} onClick={() => setTickets(Math.min(10, tickets + 1))}>+</button>
                          <span style={styles.totalPrice}>Total: ${selectedEvent.price * tickets}</span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div style={styles.modalActions}>
                        <button style={styles.reportBtn} onClick={reportFraud}><Flag size={16} /> Report</button>
                        <button style={styles.proceedBtn} onClick={handleBooking}><CreditCard size={16} /> Proceed to Payment</button>
                      </div>
                    </>
                  ) : (
                    /* Payment Step */
                    <div style={styles.paymentSection}>
                      <h3>Complete Your Booking</h3>
                      
                      <div style={styles.orderSummary}>
                        <h4>Order Summary</h4>
                        <div style={styles.summaryRow}>
                          <span>{tickets} x ${selectedEvent.price}</span>
                          <span>${selectedEvent.price * tickets}</span>
                        </div>
                        <div style={styles.summaryRow}><span>Platform fee</span><span>$0</span></div>
                        <div style={styles.summaryTotal}><strong>Total</strong><strong>${selectedEvent.price * tickets}</strong></div>
                      </div>

                      <div style={styles.escrowNotice}>
                        <Lock size={20} color="#00D4FF" />
                        <div>
                          <strong>Payment held in escrow</strong>
                          <p>Money released to organizer only after event completion. Full refund if event cancelled.</p>
                        </div>
                      </div>

                      <div style={styles.modalActions}>
                        <button style={styles.backBtn} onClick={() => setBookingStep(1)}>Back</button>
                        <button style={styles.confirmBtn} onClick={confirmBooking}><CheckCircle size={16} /> Confirm & Pay</button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                /* Success State */
                <div style={styles.successBox}>
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}>
                    <CheckCircle size={80} color="#00E5A0" />
                  </motion.div>
                  <h2>Booking Confirmed! 🎉</h2>
                  <p>Your tickets are secured. Payment of <strong>${selectedEvent.price * tickets}</strong> is held in escrow.</p>
                  <div style={styles.ticketInfo}>
                    <Ticket size={24} color="#7B68EE" />
                    <span>E-tickets sent to your email</span>
                  </div>
                  <button style={styles.doneBtn} onClick={() => {
                    setSelectedEvent(null);
                    setBookingStep(1);
                    setBookingConfirmed(false);
                  }}>Done</button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "radial-gradient(ellipse at 20% 30%, #0a0a2a, #050510)",
    padding: "40px 5%",
  },
  hero: { textAlign: "center", marginBottom: "40px" },
  heroContent: { display: "inline-block" },
  heroTitle: { fontSize: "48px", fontWeight: 700, marginTop: "16px", background: "linear-gradient(135deg, #fff, #7B68EE, #00D4FF)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" },
  heroSubtitle: { fontSize: "18px", color: "rgba(255,255,255,0.6)", marginTop: "8px" },
  trustStrip: { display: "flex", justifyContent: "center", gap: "20px", marginTop: "20px", fontSize: "13px", color: "rgba(255,255,255,0.7)" },
  categoriesWrapper: { marginBottom: "40px", overflowX: "auto" },
  categoriesContainer: { display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" },
  categoryBtn: { display: "flex", alignItems: "center", gap: "8px", padding: "10px 20px", borderRadius: "50px", cursor: "pointer", fontSize: "14px", fontWeight: 500, transition: "all 0.3s" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "24px", maxWidth: "1400px", margin: "0 auto" },
  card: { background: "rgba(15,15,25,0.7)", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.08)", overflow: "hidden", position: "relative" },
  cardBadges: { position: "absolute", top: "12px", left: "12px", display: "flex", gap: "8px", zIndex: 2 },
  escrowBadge: { background: "rgba(0,212,255,0.2)", padding: "4px 10px", borderRadius: "50px", fontSize: "10px", color: "#00D4FF" },
  verifiedBadge: { background: "rgba(0,229,160,0.2)", padding: "4px 10px", borderRadius: "50px", fontSize: "10px", color: "#00E5A0" },
  discountBadge: { background: "rgba(250,112,154,0.2)", padding: "4px 10px", borderRadius: "50px", fontSize: "10px", color: "#fa709a" },
  cardImage: { height: "140px", background: "linear-gradient(135deg, rgba(123,104,238,0.15), rgba(0,212,255,0.15))", display: "flex", alignItems: "center", justifyContent: "center" },
  cardContent: { padding: "16px" },
  cardTitle: { fontSize: "18px", fontWeight: 600, marginBottom: "8px" },
  cardMeta: { display: "flex", gap: "12px", fontSize: "11px", color: "rgba(255,255,255,0.5)", marginBottom: "8px" },
  cardStats: { display: "flex", gap: "12px", fontSize: "11px", marginBottom: "12px" },
  cardPrice: { display: "flex", alignItems: "center", gap: "8px" },
  currentPrice: { fontSize: "22px", fontWeight: 700, color: "#00D4FF" },
  originalPrice: { fontSize: "14px", color: "rgba(255,255,255,0.4)", textDecoration: "line-through" },
  bookBtn: { marginLeft: "auto", background: "linear-gradient(135deg, #7B68EE, #00D4FF)", border: "none", padding: "6px 16px", borderRadius: "50px", color: "white", fontSize: "12px", cursor: "pointer" },
  modalOverlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.95)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, overflow: "auto", padding: "20px" },
  modal: { background: "#0f0f1a", borderRadius: "28px", maxWidth: "700px", width: "100%", maxHeight: "90vh", overflowY: "auto", padding: "28px", position: "relative", border: "1px solid rgba(255,255,255,0.1)" },
  closeBtn: { position: "absolute", top: "16px", right: "16px", background: "rgba(255,255,255,0.05)", border: "none", borderRadius: "50%", width: "36px", height: "36px", cursor: "pointer", color: "white" },
  modalHeader: { marginBottom: "20px", paddingRight: "30px" },
  modalBadges: { display: "flex", gap: "10px", marginTop: "10px" },
  modalEscrow: { background: "rgba(0,212,255,0.15)", padding: "4px 12px", borderRadius: "50px", fontSize: "11px" },
  modalVerified: { background: "rgba(0,229,160,0.15)", padding: "4px 12px", borderRadius: "50px", fontSize: "11px" },
  organizerCard: { display: "flex", alignItems: "center", gap: "12px", padding: "12px", background: "rgba(255,255,255,0.03)", borderRadius: "16px", marginBottom: "20px" },
  organizerAvatar: { width: "48px", height: "48px", borderRadius: "50%", background: "linear-gradient(135deg, #7B68EE, #00D4FF)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold" },
  organizerName: { fontWeight: 600 },
  organizerStats: { display: "flex", gap: "12px", fontSize: "11px", color: "rgba(255,255,255,0.5)" },
  organizerTrust: { marginLeft: "auto", fontSize: "12px", color: "#00E5A0" },
  detailGrid: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px", background: "rgba(255,255,255,0.03)", padding: "16px", borderRadius: "16px", marginBottom: "20px", fontSize: "13px" },
  section: { marginBottom: "20px" },
  pastEventsGrid: { display: "flex", flexDirection: "column", gap: "8px", marginTop: "8px" },
  pastEventCard: { display: "flex", alignItems: "center", gap: "12px", padding: "10px", background: "rgba(255,255,255,0.03)", borderRadius: "12px" },
  speakersGrid: { display: "flex", gap: "12px", marginTop: "8px", flexWrap: "wrap" },
  speakerCard: { display: "flex", alignItems: "center", gap: "10px", padding: "10px", background: "rgba(255,255,255,0.03)", borderRadius: "12px", flex: "1" },
  speakerAvatar: { width: "36px", height: "36px", borderRadius: "50%", background: "linear-gradient(135deg, #7B68EE, #00D4FF)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold" },
  speakerName: { fontSize: "13px", fontWeight: 500 },
  speakerRole: { fontSize: "10px", color: "rgba(255,255,255,0.5)" },
  scheduleGrid: { marginTop: "8px" },
  scheduleItem: { display: "flex", gap: "16px", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", fontSize: "13px" },
  scheduleTime: { width: "80px", fontWeight: 500, color: "#00D4FF" },
  perksGrid: { display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "8px" },
  perkTag: { display: "flex", alignItems: "center", gap: "4px", padding: "4px 12px", background: "rgba(0,229,160,0.1)", borderRadius: "50px", fontSize: "11px" },
  policyBox: { display: "flex", gap: "12px", padding: "12px", background: "rgba(255,180,71,0.08)", borderRadius: "12px", marginBottom: "20px", border: "1px solid rgba(255,180,71,0.15)" },
  policyText: { fontSize: "12px", color: "rgba(255,255,255,0.7)", marginTop: "4px" },
  escrowInfoBox: { display: "flex", gap: "12px", padding: "16px", background: "rgba(0,212,255,0.08)", borderRadius: "16px", marginBottom: "20px" },
  escrowText: { fontSize: "12px", color: "rgba(255,255,255,0.6)", marginTop: "4px" },
  ticketBox: { marginBottom: "20px" },
  ticketSelector: { display: "flex", alignItems: "center", gap: "16px", marginTop: "12px" },
  ticketBtn: { width: "36px", height: "36px", borderRadius: "50%", background: "rgba(255,255,255,0.1)", border: "none", color: "white", fontSize: "20px", cursor: "pointer" },
  ticketCount: { fontSize: "20px", fontWeight: 600 },
  totalPrice: { marginLeft: "auto", fontSize: "18px", fontWeight: 600, color: "#00D4FF" },
  modalActions: { display: "flex", gap: "12px", marginTop: "20px" },
  reportBtn: { flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", padding: "12px", cursor: "pointer", color: "white", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" },
  proceedBtn: { flex: 2, background: "linear-gradient(135deg, #7B68EE, #00D4FF)", border: "none", borderRadius: "12px", padding: "12px", color: "white", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" },
  backBtn: { flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", padding: "12px", cursor: "pointer", color: "white" },
  confirmBtn: { flex: 2, background: "linear-gradient(135deg, #00E5A0, #00B894)", border: "none", borderRadius: "12px", padding: "12px", color: "white", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" },
  paymentSection: {},
  orderSummary: { background: "rgba(255,255,255,0.03)", borderRadius: "16px", padding: "20px", marginBottom: "20px" },
  summaryRow: { display: "flex", justifyContent: "space-between", padding: "8px 0" },
  summaryTotal: { display: "flex", justifyContent: "space-between", padding: "12px 0", marginTop: "8px", borderTop: "1px solid rgba(255,255,255,0.1)" },
  escrowNotice: { display: "flex", gap: "12px", padding: "16px", background: "rgba(0,212,255,0.08)", borderRadius: "16px", marginBottom: "20px" },
  successBox: { textAlign: "center", padding: "40px" },
  ticketInfo: { display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginTop: "16px", padding: "12px", background: "rgba(123,104,238,0.15)", borderRadius: "12px" },
  doneBtn: { marginTop: "24px", padding: "12px 32px", background: "linear-gradient(135deg, #7B68EE, #00D4FF)", border: "none", borderRadius: "100px", color: "white", fontWeight: 600, cursor: "pointer" }
};

export default Events;