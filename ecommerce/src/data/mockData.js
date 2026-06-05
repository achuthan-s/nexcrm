// ─── Customers ───────────────────────────────────────────────────────────────

const segments = ["VIP", "Regular", "At-Risk", "New"];
const cities = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Pune", "Kolkata", "Ahmedabad", "Jaipur", "Surat"];
const tags = ["loyal", "high-value", "dormant", "new-user", "weekend-buyer", "app-only", "discount-seeker", "referral", "influencer", "bulk-buyer"];

const indianNames = [
  "Arjun Mehta", "Priya Sharma", "Rahul Gupta", "Sneha Patel", "Vikram Singh",
  "Ananya Reddy", "Rohan Joshi", "Kavya Nair", "Aditya Kumar", "Meera Iyer",
  "Siddharth Rao", "Pooja Verma", "Abhishek Das", "Divya Kapoor", "Nikhil Agarwal",
  "Shreya Mishra", "Karan Bajaj", "Riya Pillai", "Harsh Saxena", "Simran Bose",
  "Amit Thakur", "Neha Chaudhary", "Yash Pandey", "Aarti Shah", "Deepak Malhotra",
  "Tanvi Desai", "Suresh Nambiar", "Pallavi Sinha", "Rajesh Krishnan", "Nisha Tiwari",
  "Vivek Choudhary", "Ankita Jain", "Manish Dubey", "Swati Chatterjee", "Gaurav Srivastava",
  "Ishaan Bhatt", "Priyanka Menon", "Akash Bansal", "Ritika Mukherjee", "Arun Natarajan",
  "Sonal Aggarwal", "Kunal Puri", "Bhavna Khanna", "Tarun Walia", "Komal Gill",
  "Devika Rajan", "Mohit Sikka", "Shweta Tyagi", "Kartik Oberoi", "Lavanya Sundaram",
  "Neeraj Goel", "Chandrika Varma", "Piyush Rangi", "Anjali Hegde", "Varun Bhatnagar",
  "Trisha Sengupta", "Ashutosh Pawar", "Madhuri Kulkarni", "Sanjay Lal", "Ruchika Dutta",
  "Farhan Ahmed", "Sunita Prasad", "Raghav Mathur", "Alpana Chandra", "Jay Solanki",
  "Manohar Iyengar", "Shruti Bhosle", "Parth Vyas", "Lalitha Subramanian", "Nitin Rawat",
  "Asha Goswami", "Rajat Garg", "Smriti Holkar", "Dhruv Rautela", "Bindiya Saraf",
  "Chetan Birla", "Prachi Naik", "Samir Lamba", "Kajal Deshpande", "Girish Tandon",
  "Reena Sood", "Tushar More", "Varsha Apte", "Praveen Kalra", "Jasmin Sheikh",
  "Hemant Bhandari", "Sudha Pillai", "Rajan Patel", "Anita Soni", "Dilip Roy",
  "Neelam Mittal", "Manoj Kumar", "Sushma Dixit", "Vikramaditya Khosla", "Geeta Rao",
  "Pranav Sethi", "Usha Mohan", "Saurabh Tripathi", "Rekha Ghosh", "Vikas Pande",
];

function rnd(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generatePurchaseHistory(count) {
  const items = ["Silk Saree", "Gold Necklace", "Kurta Set", "Diamond Ring", "Designer Handbag",
    "Ethnic Wear", "Lehenga", "Watch", "Shawl", "Bangles Set", "Perfume", "Footwear"];
  const history = [];
  for (let i = 0; i < count; i++) {
    const d = new Date(2025, rnd(0, 11), rnd(1, 28));
    history.push({
      date: d.toISOString().split("T")[0],
      item: pickRandom(items),
      amount: rnd(500, 25000),
      status: pickRandom(["Delivered", "Delivered", "Delivered", "Returned", "Processing"]),
    });
  }
  return history.sort((a, b) => b.date.localeCompare(a.date));
}

export const customers = indianNames.map((name, i) => {
  const segment = segments[rnd(0, 3)];
  const ltv = segment === "VIP" ? rnd(50000, 300000) : segment === "Regular" ? rnd(10000, 50000) : rnd(1000, 15000);
  return {
    id: `CUS-${String(i + 1).padStart(4, "0")}`,
    name,
    email: name.toLowerCase().replace(" ", ".") + `@gmail.com`,
    city: pickRandom(cities),
    segment,
    lastPurchase: new Date(2025, rnd(0, 11), rnd(1, 28)).toISOString().split("T")[0],
    lifetimeValue: ltv,
    engagementScore: segment === "VIP" ? rnd(72, 98) : segment === "New" ? rnd(20, 50) : segment === "At-Risk" ? rnd(5, 35) : rnd(40, 75),
    tags: Array.from(new Set([pickRandom(tags), pickRandom(tags), pickRandom(tags)])).slice(0, 3),
    purchaseHistory: generatePurchaseHistory(rnd(2, 8)),
    phone: `+91 ${rnd(70000, 99999)} ${rnd(10000, 99999)}`,
    joinedDate: new Date(2023 + rnd(0, 1), rnd(0, 11), rnd(1, 28)).toISOString().split("T")[0],
  };
});

// ─── Campaigns ───────────────────────────────────────────────────────────────

export const campaigns = [
  {
    id: "CAM-001",
    name: "Diwali Mega Sale 2025",
    status: "Completed",
    channel: "WhatsApp",
    segment: "VIP",
    sent: 18420,
    opened: 12847,
    clicked: 6234,
    converted: 2891,
    date: "2025-10-28",
    revenue: 4820000,
    message: "Exclusive Diwali offers just for you! Shop now and save up to 60% on premium collections.",
  },
  {
    id: "CAM-002",
    name: "New Year Luxury Drop",
    status: "Completed",
    channel: "Email",
    segment: "VIP",
    sent: 5200,
    opened: 2860,
    clicked: 1430,
    converted: 624,
    date: "2025-12-30",
    revenue: 1560000,
    message: "Ring in 2026 with our exclusive luxury collection. Members-only early access.",
  },
  {
    id: "CAM-003",
    name: "Summer Clearance",
    status: "Completed",
    channel: "SMS",
    segment: "Regular",
    sent: 32100,
    opened: 9630,
    clicked: 3212,
    converted: 891,
    date: "2025-05-15",
    revenue: 890000,
    message: "Summer clearance! Flat 50% off on selected items. Limited stock.",
  },
  {
    id: "CAM-004",
    name: "Karwa Chauth Special",
    status: "Active",
    channel: "Instagram",
    segment: "Regular",
    sent: 24500,
    opened: 15300,
    clicked: 8920,
    converted: 3241,
    date: "2025-10-20",
    revenue: 2100000,
    message: "Celebrate love with our Karwa Chauth collection. Gift sets starting ₹2999.",
  },
  {
    id: "CAM-005",
    name: "Win-Back At-Risk Customers",
    status: "Active",
    channel: "WhatsApp",
    segment: "At-Risk",
    sent: 8900,
    opened: 3560,
    clicked: 1245,
    converted: 412,
    date: "2025-11-01",
    revenue: 412000,
    message: "We miss you! Come back and discover what's new. Special discount inside.",
  },
  {
    id: "CAM-006",
    name: "Welcome Series — New Users",
    status: "Active",
    channel: "Email",
    segment: "New",
    sent: 6700,
    opened: 5360,
    clicked: 3342,
    converted: 1891,
    date: "2025-11-10",
    revenue: 945000,
    message: "Welcome to NexBrand! Your exclusive new member discount awaits.",
  },
  {
    id: "CAM-007",
    name: "Republic Day Flash Sale",
    status: "Scheduled",
    channel: "SMS",
    segment: "All",
    sent: 0,
    opened: 0,
    clicked: 0,
    converted: 0,
    date: "2026-01-26",
    revenue: 0,
    message: "Republic Day Sale is here! Massive deals on premium Indian wear.",
  },
  {
    id: "CAM-008",
    name: "VIP Exclusive Preview",
    status: "Scheduled",
    channel: "WhatsApp",
    segment: "VIP",
    sent: 0,
    opened: 0,
    clicked: 0,
    converted: 0,
    date: "2026-02-14",
    revenue: 0,
    message: "You're invited! Exclusive preview of our Valentine's collection before it goes live.",
  },
  {
    id: "CAM-009",
    name: "Holi Colour Collection",
    status: "Scheduled",
    channel: "Instagram",
    segment: "Regular",
    sent: 0,
    opened: 0,
    clicked: 0,
    converted: 0,
    date: "2026-03-20",
    revenue: 0,
    message: "Play with colours in style! Shop our vibrant Holi collection.",
  },
  {
    id: "CAM-010",
    name: "App Re-Engagement Push",
    status: "Completed",
    channel: "SMS",
    segment: "At-Risk",
    sent: 11200,
    opened: 3136,
    clicked: 1568,
    converted: 448,
    date: "2025-09-10",
    revenue: 330000,
    message: "Update your app now for an exclusive ₹500 off on your next purchase!",
  },
];

// ─── Revenue Trend ────────────────────────────────────────────────────────────

export const revenueTrend = [
  { month: "Jun", revenue: 3240000, orders: 1821 },
  { month: "Jul", revenue: 3890000, orders: 2143 },
  { month: "Aug", revenue: 4120000, orders: 2287 },
  { month: "Sep", revenue: 3780000, orders: 2012 },
  { month: "Oct", revenue: 5640000, orders: 3124 },
  { month: "Nov", revenue: 4820000, orders: 2689 },
];

// ─── Segment Distribution ─────────────────────────────────────────────────────

export const segmentData = [
  { name: "Regular", value: 45, color: "#3B82F6", pulse: "#60A5FA" },
  { name: "At-Risk", value: 22, color: "#EF4444", pulse: "#F87171" },
  { name: "VIP", value: 18, color: "#F59E0B", pulse: "#FCD34D" },
  { name: "New", value: 15, color: "#10B981", pulse: "#34D399" },
];

// ─── Activity Feed ────────────────────────────────────────────────────────────

export const activityEvents = [
  { id: 1, type: "purchase", text: "Arjun Mehta purchased Silk Saree for ₹8,499", time: "2m ago", icon: "shopping" },
  { id: 2, type: "new", text: "Priya Sharma joined as a new customer", time: "5m ago", icon: "user" },
  { id: 3, type: "campaign", text: "Campaign 'Diwali Mega Sale' reached 10K opens", time: "8m ago", icon: "megaphone" },
  { id: 4, type: "purchase", text: "Vikram Singh purchased Diamond Ring for ₹42,000", time: "12m ago", icon: "shopping" },
  { id: 5, type: "vip", text: "Kavya Nair upgraded to VIP segment", time: "18m ago", icon: "star" },
  { id: 6, type: "alert", text: "At-Risk segment grew by 3.2% this week", time: "25m ago", icon: "alert" },
  { id: 7, type: "purchase", text: "Meera Iyer purchased Lehenga for ₹15,999", time: "31m ago", icon: "shopping" },
  { id: 8, type: "campaign", text: "Campaign 'Win-Back' converted 412 customers", time: "45m ago", icon: "megaphone" },
  { id: 9, type: "new", text: "Harsh Saxena signed up via referral", time: "52m ago", icon: "user" },
  { id: 10, type: "purchase", text: "Aditya Kumar purchased Designer Watch for ₹28,500", time: "1h ago", icon: "shopping" },
  { id: 11, type: "vip", text: "Siddharth Rao hit ₹1L lifetime value milestone", time: "1h ago", icon: "star" },
  { id: 12, type: "alert", text: "Revenue crossed ₹50L this month", time: "2h ago", icon: "alert" },
  { id: 13, type: "purchase", text: "Riya Pillai purchased Gold Necklace for ₹35,000", time: "2h ago", icon: "shopping" },
  { id: 14, type: "campaign", text: "Welcome Series achieved 80% open rate", time: "3h ago", icon: "megaphone" },
  { id: 15, type: "new", text: "Simran Bose joined from Instagram Ad", time: "3h ago", icon: "user" },
];

// ─── AI Insights ──────────────────────────────────────────────────────────────

export const aiInsights = [
  "VIP customers are 3× more likely to purchase on weekends — consider scheduling weekend flash sales",
  "Customers in Mumbai & Delhi generate 42% of total revenue despite being 28% of the base",
  "At-Risk segment shows 71% re-engagement when offered a personalised discount above ₹500",
  "Campaign open rates peak at 11 AM and 8 PM IST — optimal windows for time-sensitive sends",
  "Customers with 3+ purchases in their first month have 89% higher 12-month retention",
  "WhatsApp campaigns generate 2.4× higher conversions than email for the Regular segment",
  "Lehenga & Saree categories drive 38% of VIP revenue — prioritise stock for this segment",
  "New customers who engage within 24h of joining have 67% higher 30-day LTV",
];

// ─── Notifications ────────────────────────────────────────────────────────────

export const notifications = [
  { id: 1, type: "campaign", title: "Diwali Sale hit 10K opens", body: "Campaign 'Diwali Mega Sale 2025' surpassed 10,000 unique opens.", time: "2m ago", read: false },
  { id: 2, type: "revenue", title: "Monthly revenue milestone", body: "November revenue crossed ₹48.2L — up 18% from October.", time: "15m ago", read: false },
  { id: 3, type: "vip", title: "New VIP upgrade", body: "Kavya Nair and 3 others have been automatically upgraded to VIP.", time: "1h ago", read: false },
  { id: 4, type: "alert", title: "At-Risk segment spike", body: "At-Risk segment grew by 3.2% this week. Consider a win-back campaign.", time: "2h ago", read: false },
  { id: 5, type: "campaign", title: "Welcome Series performing well", body: "80% open rate achieved — above industry average of 42%.", time: "3h ago", read: true },
  { id: 6, type: "new", title: "Customer signup surge", body: "147 new customers joined in the last 24 hours.", time: "5h ago", read: true },
  { id: 7, type: "campaign", title: "Campaign 'Win-Back' completed", body: "412 at-risk customers were successfully re-engaged.", time: "1d ago", read: true },
  { id: 8, type: "revenue", title: "Weekend revenue report", body: "This weekend drove ₹6.8L in sales — highest in Q4.", time: "2d ago", read: true },
  { id: 9, type: "alert", title: "Low stock alert", body: "Gold Necklace inventory below threshold — 12 units remaining.", time: "2d ago", read: true },
  { id: 10, type: "vip", title: "VIP engagement dip", body: "VIP segment engagement score dropped 4 pts — review touchpoints.", time: "3d ago", read: true },
];

// ─── Analytics ────────────────────────────────────────────────────────────────

export const revenueByChannel = [
  { channel: "WhatsApp", revenue: 19200000, campaigns: 4, color: "#10B981" },
  { channel: "Email", revenue: 12800000, campaigns: 3, color: "#3B82F6" },
  { channel: "Instagram", revenue: 9400000, campaigns: 2, color: "#EC4899" },
  { channel: "SMS", revenue: 6800000, campaigns: 3, color: "#F59E0B" },
];

export const heatmapData = (() => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const hours = ["9AM","10AM","11AM","12PM","1PM","2PM","3PM","4PM"];
  const data = [];
  for (let d = 0; d < 7; d++) {
    for (let h = 0; h < 8; h++) {
      let base = Math.random();
      if (d >= 5) base *= 1.6;
      if (h === 2 || h === 7) base *= 1.8;
      data.push({ day: days[d], hour: hours[h], value: Math.min(1, base) });
    }
  }
  return data;
})();

export const segmentPerformance = [
  { segment: "VIP", customers: 2312, avgOrderValue: 18400, repeatRate: "84%", revenue: 42500000, color: "#F59E0B" },
  { segment: "Regular", customers: 5781, avgOrderValue: 4200, repeatRate: "61%", revenue: 24300000, color: "#3B82F6" },
  { segment: "At-Risk", customers: 2826, avgOrderValue: 1800, repeatRate: "12%", revenue: 5100000, color: "#EF4444" },
  { segment: "New", customers: 1928, avgOrderValue: 2100, repeatRate: "28%", revenue: 4050000, color: "#10B981" },
];

export const cohortData = [
  { month: "Aug", cohortA: 100, cohortB: 72, cohortC: 58, cohortD: 43 },
  { month: "Sep", cohortA: 84, cohortB: 68, cohortC: 51, cohortD: 38 },
  { month: "Oct", cohortA: 79, cohortB: 61, cohortC: 47, cohortD: 31 },
  { month: "Nov", cohortA: 74, cohortB: 57, cohortC: 42, cohortD: 27 },
  { month: "Dec", cohortA: 71, cohortB: 54, cohortC: 39, cohortD: 24 },
];

// ─── New design system data ───────────────────────────────────────────────────

export const topCustomers = [
  { rank: 1, name: "Vikram Singh", city: "Mumbai", lifetimeValue: 285000, segment: "VIP" },
  { rank: 2, name: "Kavya Nair", city: "Bangalore", lifetimeValue: 248000, segment: "VIP" },
  { rank: 3, name: "Priya Sharma", city: "Delhi", lifetimeValue: 221000, segment: "VIP" },
  { rank: 4, name: "Arjun Mehta", city: "Mumbai", lifetimeValue: 198000, segment: "VIP" },
  { rank: 5, name: "Rohan Joshi", city: "Hyderabad", lifetimeValue: 192000, segment: "VIP" },
];

export const revenueTrendArea = [
  { month: "Jan", value: 32 },
  { month: "Feb", value: 28 },
  { month: "Mar", value: 41 },
  { month: "Apr", value: 38 },
  { month: "May", value: 45 },
  { month: "Jun", value: 48 },
];

export const campaignPerformance = [
  { month: "Jun", openRate: 28, clickRate: 12, conversion: 4 },
  { month: "Jul", openRate: 31, clickRate: 14, conversion: 5 },
  { month: "Aug", openRate: 29, clickRate: 11, conversion: 4 },
  { month: "Sep", openRate: 35, clickRate: 16, conversion: 6 },
  { month: "Oct", openRate: 42, clickRate: 19, conversion: 8 },
  { month: "Nov", openRate: 38, clickRate: 17, conversion: 7 },
];

// 7 days × 24 hours heatmap — deterministic values
export const heatmap24h = (() => {
  const days = ["MON","TUE","WED","THU","FRI","SAT","SUN"];
  const data = [];
  // Use a simple hash for deterministic pseudo-random values
  function hash(d, h) {
    let x = (d * 24 + h) * 2654435761;
    x = ((x ^ (x >>> 16)) >>> 0) & 0xFFFF;
    return x / 0xFFFF;
  }
  for (let d = 0; d < 7; d++) {
    for (let h = 0; h < 24; h++) {
      let v = hash(d, h) * 0.25;
      if (h >= 9 && h <= 18) v += 0.3;
      if (h >= 19 && h <= 21) v += 0.45;
      if (h >= 0 && h <= 6) v *= 0.3;
      if (d >= 5) v *= 1.35;
      if (h === 12 || h === 13) v += 0.15;
      data.push({ day: days[d], hour: h, value: Math.min(1, v) });
    }
  }
  return data;
})();

// Obsidian glass design notifications
export const glassNotifications = [
  { id: 1, type: "campaign", color: "#00F5FF", title: "DIWALI CAMPAIGN SENT", body: "Reached 14,200 customers across WhatsApp", time: "2m ago", read: false },
  { id: 2, type: "customer", color: "#00FF88", title: "NEW VIP CUSTOMER", body: "Priya Sharma upgraded to VIP segment", time: "5m ago", read: false },
  { id: 3, type: "alert", color: "#FF3366", title: "AT-RISK ALERT", body: "340 customers haven't purchased in 60 days", time: "12m ago", read: false },
  { id: 4, type: "revenue", color: "#FFB800", title: "REVENUE MILESTONE", body: "₹50L monthly target achieved — Q4 record", time: "1h ago", read: true },
  { id: 5, type: "campaign", color: "#00F5FF", title: "CAMPAIGN PEAK", body: "Weekend Flash hit 45% open rate", time: "2h ago", read: true },
  { id: 6, type: "segment", color: "#00FF88", title: "SEGMENT SHIFT", body: "120 customers upgraded to Regular tier", time: "3h ago", read: true },
  { id: 7, type: "drop", color: "#FF3366", title: "ENGAGEMENT DROP", body: "SMS CTR fell to 4% — review content", time: "5h ago", read: true },
  { id: 8, type: "customer", color: "#FFB800", title: "TOP SPENDER", body: "Rahul Mehta crossed ₹2L lifetime value", time: "8h ago", read: true },
  { id: 9, type: "campaign", color: "#00F5FF", title: "CAMPAIGN QUEUED", body: "VIP Re-engage set for tomorrow 10AM", time: "1d ago", read: true },
  { id: 10, type: "segment", color: "#00FF88", title: "WEEKLY GROWTH", body: "847 new customers onboarded this week", time: "1d ago", read: true },
];
