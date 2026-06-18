// ============================================================================
// GetItFree Affiliate Configuration
// ============================================================================
// Fill in YOUR affiliate IDs below. Sign up at each platform first.
// Instructions: see AFFILIATE-SETUP.md in the repo root.
// ============================================================================

const AFFILIATE = {
  // Amazon Associates (covers most products)
  // Sign up: https://affiliate-program.amazon.com/
  // You'll get a tracking ID like "yourname-20"
  amazon: {
    enabled: false,
    tag: "YOUR_AMAZON_TAG-20", // Replace with your Amazon Associates tag
  },

  // Impact Radius (many SaaS/software companies)
  // Sign up: https://impact.com/
  impact: {
    enabled: false,
    campaignId: "YOUR_CAMPAIGN_ID",
  },

  // ShareASale (hosting, VPNs, software)
  // Sign up: https://www.shareasale.com/
  shareasale: {
    enabled: false,
    merchantId: "YOUR_MERCHANT_ID",
  },

  // Direct referral programs (no signup needed for some)
  // These services pay you directly for referrals
  referrals: {
    enabled: true, // Direct referral links work without an affiliate network
    programs: {
      digitalocean:  {
        name: "DigitalOcean",
        url:  "https://m.do.co/c/YOUR_REFERRAL_CODE",
        payout: "$25 per signup",
      },
      linode: {
        name: "Linode",
        url:  "https://www.linode.com/lp/referrals/?r=YOUR_CODE",
        payout: "$100 per signup",
      },
      vultr: {
        name: "Vultr",
        url:  "https://www.vultr.com/?ref=YOUR_CODE",
        payout: "$100 per signup",
      },
      namecheap: {
        name: "Namecheap",
        url:  "https://www.namecheap.com/?aff=YOUR_ID",
        payout: "Commission on sales",
      },
      protonvpn: {
        name: "ProtonVPN",
        url:  "https://go.getproton.me/YOUR_AFFILIATE_ID",
        payout: "Commission per signup",
      },
    },
  },

  // Commission rates used for earnings estimates
  // These are typical industry averages for content sites
  commissionRates: {
    "vpn":          0.30, // VPN affiliate: ~$10-30 per signup, ~30% avg
    "hosting":      0.25, // Hosting affiliate: $50-150 per signup
    "ai":           0.15, // AI/SaaS tools: 15-30% recurring
    "design":       0.20, // Design tools: 20% avg commission
    "streaming":    0.05, // Streaming: lower margins
    "learning":     0.10, // Online courses: 10-20%
    "storage":      0.20, // Cloud storage: 20% recurring
    "business":     0.20, // Business SaaS: 20% avg
    "security":     0.30, // Security/VPN: high commissions
  },
};

// ============================================================================
// Affiliate link builder
// Wraps a URL with affiliate tracking parameters
// ============================================================================
function buildAffiliateLink(baseUrl, category, merchant) {
  const url = new URL(baseUrl);

  // Amazon Associates
  if (merchant === "amazon" && AFFILIATE.amazon.enabled) {
    url.searchParams.set("tag", AFFILIATE.amazon.tag);
  }

  // Impact Radius
  if (merchant === "impact" && AFFILIATE.impact.enabled) {
    url.searchParams.set("irclickid", AFFILIATE.impact.campaignId);
  }

  // Add UTM for self-tracking
  url.searchParams.set("utm_source", "getitfree");
  url.searchParams.set("utm_medium", "affiliate");
  url.searchParams.set("utm_campaign", category);

  return url.toString();
}

// Get commission rate for a category
function getCommissionRate(category) {
  return AFFILIATE.commissionRates[category] || 0.10;
}

if (typeof module !== "undefined") module.exports = { AFFILIATE, buildAffiliateLink, getCommissionRate };
