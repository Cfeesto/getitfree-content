// ============================================================================
// GetItFree Click Tracker
// Shared between content site and dashboard via localStorage
// Counts REAL clicks, not fake random data.
// ============================================================================
(function () {
  "use strict";

  const DB_KEY = "getitfree_dashboard";

  function getDefaultState() {
    return {
      totalClicks: 0,
      totalViews: 0,
      totalEarnings: 0,
      articleClicks: {},
      articleViews: {},
      dailyHistory: {},
      lastUpdated: Date.now(),
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      return raw
        ? { ...getDefaultState(), ...JSON.parse(raw) }
        : getDefaultState();
    } catch {
      return getDefaultState();
    }
  }

  function saveState(state) {
    state.lastUpdated = Date.now();
    localStorage.setItem(DB_KEY, JSON.stringify(state));
  }

  // Track a page view on an article
  window.trackView = function (articleSlug, category) {
    const state = loadState();
    state.totalViews++;
    state.articleViews[articleSlug] =
      (state.articleViews[articleSlug] || 0) + 1;
    saveState(state);
  };

  // Track an affiliate click on an article
  window.trackClick = function (articleSlug, category, estimatedCommission) {
    const state = loadState();
    const commission = estimatedCommission || getEstimatedCommission(category);

    state.totalClicks++;
    state.articleClicks[articleSlug] =
      (state.articleClicks[articleSlug] || 0) + 1;
    state.totalEarnings = parseFloat(
      (state.totalEarnings + commission).toFixed(2)
    );

    // Daily history
    const today = new Date().toISOString().split("T")[0];
    if (!state.dailyHistory[today]) {
      state.dailyHistory[today] = { clicks: 0, earnings: 0 };
    }
    state.dailyHistory[today].clicks++;
    state.dailyHistory[today].earnings = parseFloat(
      (state.dailyHistory[today].earnings + commission).toFixed(2)
    );

    saveState(state);
  };

  // Estimate commission per click by category
  function getEstimatedCommission(category) {
    const rates = {
      vpn: 5.0, // VPN signups pay well
      hosting: 50.0, // Hosting signups pay $50-150
      ai: 3.0, // SaaS trial signups
      design: 2.5, // Design tool commissions
      streaming: 1.0, // Streaming referrals
      learning: 5.0, // Course enrollments
      storage: 8.0, // Storage plan signups
      business: 10.0, // Business SaaS deals
      security: 5.0, // Security/VPN
    };
    return rates[category] || 1.0; // Default $1 per click estimate
  }

  // Auto-track: attach click handlers to all affiliate links on page
  function autoTrackLinks() {
    const articleSlug = document.body.dataset.articleSlug;
    const articleCategory = document.body.dataset.articleCategory;
    if (!articleSlug) return;

    // Track page view on load
    trackView(articleSlug, articleCategory);

    // Track clicks on any outbound link (affiliate links)
    document.addEventListener("click", function (e) {
      const link = e.target.closest("a");
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href) return;

      // Only track outbound links (not same-page anchors or internal nav)
      if (
        href.startsWith("http") ||
        href.startsWith("//") ||
        link.getAttribute("target") === "_blank"
      ) {
        trackClick(articleSlug, articleCategory);
      }
    });
  }

  // Run auto-tracking after DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoTrackLinks);
  } else {
    autoTrackLinks();
  }
})();
