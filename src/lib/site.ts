export const CONTACT = {
  phone: "+91 99232 29632",
  tel: "tel:+919923229632",
  email: "cfiduciary@gmail.com",
  wa: "https://wa.me/919923229632",
  address: "Janaki Theater Compound, ParNaka, Vasai (W) - 401201",
  login: "https://fiduciarycapital.in/loginpage",
};

export type Kind = "products" | "services";
export type Entry = {
  slug: string;
  title: string;
  short: string;
  kind: Kind;
  chips?: string[];
};

export const PRODUCTS: Entry[] = [
  { slug: "mutual-funds", title: "Mutual Funds", kind: "products", short: "Equity, debt and hybrid funds through SIP, SWP and STP.", chips: ["SIP", "SWP", "STP"] },
  { slug: "insurance", title: "Insurance", kind: "products", short: "Life, health and general cover, compared across insurers.", chips: ["Life", "Health", "General"] },
  { slug: "pms-aif", title: "PMS / AIF", kind: "products", short: "Personalised portfolios and privately pooled alternative funds.", chips: ["PMS portfolios of typically 15–20 stocks", "AIF minimum ₹1 crore", "SEBI regulated"] },
  { slug: "direct-equity", title: "Direct Equity", kind: "products", short: "Research-backed, goal-based stock portfolios." },
  { slug: "fixed-deposit", title: "Fixed Deposit", kind: "products", short: "Company and bank FDs with tenures from 1 to 5 years.", chips: ["1 to 5 year tenures", "Primary or joint names"] },
  { slug: "bonds", title: "Bonds", kind: "products", short: "Government and corporate bonds for steady income." },
  { slug: "smallcase", title: "Smallcase", kind: "products", short: "Themed, research-backed stock portfolios with no lock-in." },
  { slug: "sif", title: "SIF", kind: "products", short: "Specialised Investment Funds, from ₹10 lakh.", chips: ["Minimum ₹10 lakh", "Long and short mandates", "SEBI regulated"] },
];

export const SERVICES: Entry[] = [
  { slug: "portfolio-guidance", title: "Portfolio Guidance", kind: "services", short: "Reviews, rebalancing and product suitability." },
  { slug: "goal-based-investment", title: "Goal-Based Investment", kind: "services", short: "Link every rupee to a goal and a timeline." },
  { slug: "tax-optimization", title: "Tax Optimization", kind: "services", short: "Plan taxes inside your wider financial plan." },
  { slug: "insurance-services", title: "Insurance Services", kind: "services", short: "The right cover, in the right amount, with claims support." },
  { slug: "digital-investment", title: "Digital Investment", kind: "services", short: "Invest and track online through FundzBazar.", chips: ["24x7 access", "Paperless onboarding"] },
  { slug: "investor-education", title: "Investor Education", kind: "services", short: "Workshops, webinars and monthly market insights." },
];

export const ALL: Entry[] = [...PRODUCTS, ...SERVICES];
export const href = (e: Entry) => `/${e.kind}/${e.slug}`;

export const FORMS: [string, string][] = [
  ["KYC Forms", "kycform"],
  ["Common Application Form", "applicationform"],
  ["FMP Application Form", "fmpapplicationform"],
  ["NFO Application Form", "nfoapplicationform"],
  ["FD Application Form", "fdapplicationform"],
  ["FATCA & Other Forms", "fatcaandotherform"],
  ["Income Tax Forms", "incometaxforms"],
].map(([n, s]) => [n, `https://www.prudentcorporate.com/${s}`]);

export const PAGES = [
  { group: "Go to", title: "Home", url: "/", key: "H" },
  { group: "Go to", title: "About us", url: "/about" },
  { group: "Go to", title: "Calculators", url: "/calculators", key: "C" },
  { group: "Go to", title: "Contact", url: "/contact", key: "R" },
];
