# GetItFree Affiliate Setup Guide

Your dashboard now tracks REAL clicks and views from your content site (no fake numbers). To start earning actual money, you need affiliate accounts. Here's how.

## Step 1: Sign Up for Affiliate Programs

### Amazon Associates (Best for Beginners)
1. Go to https://affiliate-program.amazon.com/
2. Sign up with your website URL
3. Get your tracking ID (looks like `yourname-20`)
4. Paste it in `js/affiliate-config.js` under `amazon.tag`
5. Set `amazon.enabled = true`

### Impact Radius (SaaS & Software)
1. Go to https://impact.com/
2. Apply as a publisher
3. Search for brands (many VPN, hosting, SaaS companies use Impact)
4. Get your campaign IDs
5. Configure in `affiliate-config.js`

### ShareASale (Hosting, VPNs, Tools)
1. Go to https://www.shareasale.com/
2. Sign up as an affiliate
3. Browse merchants in tech/hosting/software categories
4. Generate affiliate links for each product
5. Add your merchant IDs to `affiliate-config.js`

### Direct Referral Programs (No Network Needed)
Many services let you refer users directly and get paid:

| Service | Payout | Sign Up |
|---------|--------|---------|
| DigitalOcean | $25 per signup | https://www.digitalocean.com/referral-program |
| Linode | $100 per signup | https://www.linode.com/referrals |
| Vultr | $100 per signup | https://www.vultr.com/referral |
| Namecheap | Commission | https://www.namecheap.com/affiliates |
| ProtonVPN | Commission | https://protonvpn.com/affiliates |

## Step 2: Configure Your Affiliate IDs

Edit `js/affiliate-config.js`:
```javascript
amazon: {
  enabled: true,                          // Change to true
  tag: "getitfreeguide-20",              // Your real Amazon tag
},
referrals: {
  enabled: true,
  programs: {
    digitalocean: {
      name: "DigitalOcean",
      url: "https://m.do.co/c/YOUR_CODE",  // Your real referral code
      payout: "$25 per signup",
    },
    // ... add your other referral links
  },
},
```

## Step 3: Replace Article Links with Affiliate Links

For each article in `articles/`, update the `<a href="...">` links to point to your affiliate URLs instead of direct URLs.

Example (before):
```html
<a href="https://protonvpn.com/free-vpn">ProtonVPN Free</a>
```

Example (after, with Amazon Associates):
```html
<a href="https://www.amazon.com/dp/B0EXAMPLE?tag=getitfreeguide-20">ProtonVPN</a>
```

Or use the `buildAffiliateLink()` helper from `affiliate-config.js`:
```html
<a href="#" onclick="window.open(buildAffiliateLink('https://protonvpn.com/free-vpn', 'vpn', 'amazon')); return false;">ProtonVPN Free</a>
```

## Step 4: Deploy & Test

1. Deploy the content site and dashboard
2. Visit a few articles - you should see view counts appear on the dashboard
3. Click an affiliate link - the dashboard should increment the click counter
4. Check your affiliate network dashboard to verify clicks are being tracked

## How the Tracking Works

- **Page views**: Logged automatically when a visitor opens an article
- **Affiliate clicks**: Logged when a visitor clicks any outbound link from an article
- **Earnings estimates**: Calculated based on real click counts × estimated commission per click
- **Data storage**: All tracking data is stored in your browser's localStorage under key `getitfree_dashboard`

## Important Notes

- Earnings shown on the dashboard are **estimates** based on click counts. Your actual revenue is in your affiliate network dashboards (Amazon Associates, ShareASale, etc.).
- Different affiliate programs pay at different times (30-60 day delay is common).
- Build content and traffic first. 1,000+ daily visitors × 2% click rate × $5 avg commission = $100/day.
- Some links in the articles point to free services that don't have affiliate programs. Focus on building trust first, then promote paid products with affiliate links.
