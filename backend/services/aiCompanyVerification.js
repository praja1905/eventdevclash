const dns = require("dns").promises;
const https = require("https");

// AI Scoring Weights
const WEIGHTS = {
  EMAIL_DOMAIN: 30,
  WEBSITE_MATCH: 20,
  LINKEDIN_PRESENCE: 15,
  BUSINESS_REGISTRY: 20,
  WEB_PRESENCE: 10,
  SOCIAL_MEDIA: 5
};

// Check email domain validity
async function checkEmailDomain(companyEmail, companyName) {
  try {
    const domain = companyEmail.split("@")[1];
    const companyDomain = companyName.toLowerCase().replace(/\s/g, "").replace(/[^a-z0-9]/g, "");
    
    // Check if domain contains company name
    const domainMatches = domain.toLowerCase().includes(companyDomain);
    
    // Try to get MX records (valid email domain)
    const mxRecords = await dns.resolveMx(domain).catch(() => []);
    const hasValidMX = mxRecords.length > 0;
    
    return {
      score: (domainMatches ? 20 : 0) + (hasValidMX ? 10 : 0),
      status: domainMatches && hasValidMX ? "verified" : "warning",
      message: domainMatches ? "Email domain matches company name" : "Email domain doesn't match company name",
      details: { domain, hasMX: hasValidMX }
    };
  } catch (error) {
    return {
      score: 0,
      status: "error",
      message: "Could not verify email domain",
      details: { error: error.message }
    };
  }
}

// Check website match
async function checkWebsiteMatch(website, companyName) {
  if (!website) {
    return {
      score: 0,
      status: "warning",
      message: "No website provided"
    };
  }
  
  try {
    const domain = website.replace(/^https?:\/\//, "").replace(/\/$/, "");
    const companySlug = companyName.toLowerCase().replace(/\s/g, "");
    const websiteMatches = domain.toLowerCase().includes(companySlug);
    
    // Try to fetch website title
    let websiteTitle = null;
    try {
      const response = await fetch(`https://${domain}`, { 
        method: "HEAD",
        timeout: 5000 
      });
      websiteTitle = response.headers.get("server") || "Unknown";
    } catch (e) {}
    
    return {
      score: websiteMatches ? 20 : 5,
      status: websiteMatches ? "verified" : "warning",
      message: websiteMatches ? "Website domain matches company" : "Website domain may not match company",
      details: { domain, title: websiteTitle }
    };
  } catch (error) {
    return {
      score: 5,
      status: "warning",
      message: "Could not verify website",
      details: { error: error.message }
    };
  }
}

// Check LinkedIn presence
async function checkLinkedInPresence(linkedinUrl, companyName) {
  if (!linkedinUrl) {
    return {
      score: 0,
      status: "warning",
      message: "No LinkedIn company page provided"
    };
  }
  
  // Check if URL is valid LinkedIn company page
  const isValidLinkedIn = linkedinUrl.includes("linkedin.com/company/");
  
  return {
    score: isValidLinkedIn ? 15 : 0,
    status: isValidLinkedIn ? "verified" : "error",
    message: isValidLinkedIn ? "Valid LinkedIn company page" : "Invalid LinkedIn URL format",
    details: { url: linkedinUrl }
  };
}

// Simulate business registry check
async function checkBusinessRegistry(registrationNumber, companyName) {
  if (!registrationNumber) {
    return {
      score: 0,
      status: "warning",
      message: "No registration number provided"
    };
  }
  
  // Simulate API call to business registry
  // In real implementation, this would call actual government API
  const isValidFormat = /^[A-Z0-9]{6,20}$/i.test(registrationNumber);
  const isPublicCompany = ["TESLA", "APPLE", "GOOGLE", "MICROSOFT"].some(
    name => companyName.toUpperCase().includes(name)
  );
  
  return {
    score: isValidFormat ? 20 : (isPublicCompany ? 15 : 5),
    status: isValidFormat ? "verified" : "warning",
    message: isValidFormat ? "Registration number format is valid" : "Registration number format may be invalid",
    details: { format: isValidFormat, isPublicCompany }
  };
}

// Check web presence (search engine simulation)
async function checkWebPresence(companyName) {
  // Simulate checking if company appears in search results
  const hasWebPresence = companyName.length > 3 && !companyName.includes("test");
  
  return {
    score: hasWebPresence ? 10 : 0,
    status: hasWebPresence ? "verified" : "warning",
    message: hasWebPresence ? "Company has web presence" : "Limited web presence detected",
    details: { hasPresence: hasWebPresence }
  };
}

// Main AI Verification Function
async function verifyCompanyOwnership(companyData) {
  const {
    companyName,
    registrationNumber,
    companyEmail,
    website,
    linkedinCompanyUrl
  } = companyData;
  
  console.log("🤖 AI Verification Engine Starting...");
  console.log(`Verifying: ${companyName}`);
  
  // Run all checks in parallel
  const [
    emailCheck,
    websiteCheck,
    linkedinCheck,
    registryCheck,
    webPresenceCheck
  ] = await Promise.all([
    checkEmailDomain(companyEmail, companyName),
    checkWebsiteMatch(website, companyName),
    checkLinkedInPresence(linkedinCompanyUrl, companyName),
    checkBusinessRegistry(registrationNumber, companyName),
    checkWebPresence(companyName)
  ]);
  
  // Compile AI factors
  const aiFactors = [
    { name: "Email Domain Verification", score: emailCheck.score, status: emailCheck.status, message: emailCheck.message },
    { name: "Website Domain Match", score: websiteCheck.score, status: websiteCheck.status, message: websiteCheck.message },
    { name: "LinkedIn Company Page", score: linkedinCheck.score, status: linkedinCheck.status, message: linkedinCheck.message },
    { name: "Business Registry Check", score: registryCheck.score, status: registryCheck.status, message: registryCheck.message },
    { name: "Web Presence Analysis", score: webPresenceCheck.score, status: webPresenceCheck.status, message: webPresenceCheck.message }
  ];
  
  // Calculate total AI trust score
  const totalScore = aiFactors.reduce((sum, f) => sum + f.score, 0);
  const maxPossibleScore = 100;
  const aiTrustScore = Math.min(100, Math.round((totalScore / maxPossibleScore) * 100));
  
  // Determine verification level
  let verificationStatus = "pending";
  let requiresManualReview = false;
  
  if (aiTrustScore >= 80) {
    verificationStatus = "email_pending";
    requiresManualReview = false;
  } else if (aiTrustScore >= 60) {
    verificationStatus = "email_pending";
    requiresManualReview = false;
  } else if (aiTrustScore >= 40) {
    verificationStatus = "in_review";
    requiresManualReview = true;
  } else {
    verificationStatus = "in_review";
    requiresManualReview = true;
  }
  
  // Generate risk assessment summary
  const riskAssessment = {
    overall: aiTrustScore >= 70 ? "Low Risk" : aiTrustScore >= 40 ? "Medium Risk" : "High Risk",
    recommendation: aiTrustScore >= 70 ? "Auto-approve after email verification" : 
                    aiTrustScore >= 40 ? "Manual review recommended" : 
                    "Requires manual verification with additional documents",
    confidence: aiTrustScore
  };
  
  return {
    aiTrustScore,
    aiFactors,
    verificationStatus,
    requiresManualReview,
    riskAssessment,
    summary: {
      totalChecks: aiFactors.length,
      passedChecks: aiFactors.filter(f => f.status === "verified").length,
      warnings: aiFactors.filter(f => f.status === "warning").length
    }
  };
}

module.exports = { verifyCompanyOwnership };