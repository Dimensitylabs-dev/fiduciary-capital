// All page copy lives here so the site can be updated without touching layout code.

export type IconName =
  | "compass" | "shield" | "receipt" | "smartphone" | "target" | "book"
  | "trending" | "umbrella" | "gem" | "building" | "landmark" | "scroll"
  | "layers" | "sparkles";

export type Section = { heading: string; body?: string; points?: { title?: string; text: string }[] };

export type Offering = {
  slug: string;
  title: string;
  short: string;
  headline: string;
  intro: string;
  icon: IconName;
  sections: Section[];
  closing: string;
  keywords: string[];
};

export const services: Offering[] = [
  {
    slug: "portfolio-guidance",
    title: "Portfolio Guidance",
    short: "Regular reviews and rebalancing as markets and goals change.",
    headline: "Portfolio review and investment guidance",
    intro:
      "Investing is not a one-time activity, it is an ongoing journey. As markets change, goals evolve and new opportunities arise, your portfolio must adapt too. Regular reviews and expert guidance keep your money working efficiently and your goals within reach.",
    icon: "compass",
    sections: [
      {
        heading: "Why portfolio review matters",
        body:
          "Even the best investment plan needs fine-tuning over time. Market conditions, fund performance or personal circumstances can shift, and what worked yesterday may not be right today. Through periodic reviews, we keep your portfolio aligned with your risk profile, financial goals and market dynamics.",
      },
      {
        heading: "What we do",
        points: [
          { title: "Comprehensive portfolio analysis", text: "We assess your existing investments across mutual funds and other products to evaluate diversification, performance and overlap." },
          { title: "Rebalancing for optimal allocation", text: "We realign your portfolio between equity, debt and other assets to maintain the right risk-return balance." },
          { title: "Performance monitoring", text: "Continuous tracking of fund performance keeps your money in schemes that deserve it." },
          { title: "Product suitability", text: "Not every product is right for everyone. We help you choose regulated, reliable options that fit your risk profile, time horizon, liquidity needs and tax situation." },
          { title: "Actionable insights", text: "Clear recommendations help you decide in time whether to hold, switch or rebalance." },
        ],
      },
    ],
    closing: "Stay aligned, stay ahead: keep your investments on track.",
    keywords: ["portfolio review", "mutual fund portfolio rebalancing", "investment guidance Vasai"],
  },
  {
    slug: "insurance-services",
    title: "Insurance Services",
    short: "The right cover, in the right proportion, for your family.",
    headline: "The right cover for your family, health and assets",
    intro:
      "Insurance policies safeguard different parts of your life, from your income and health to your property and business. The key is not just buying any policy, but buying the right one, at the right time and in the right proportion, aligned to your goals, income and responsibilities.",
    icon: "shield",
    sections: [
      {
        heading: "Types of insurance we guide you on",
        points: [
          { title: "Life insurance", text: "Protects your family's future so their education, lifestyle and dreams stay secure even in your absence." },
          { title: "Health insurance", text: "Covers hospitalisation, critical illness and medical expenses so healthcare costs do not eat into your savings." },
          { title: "General insurance", text: "Protects your home, vehicle, travel and business against loss, damage or liability." },
          { title: "Term and investment-linked plans", text: "We help you understand policies that offer protection and also support disciplined wealth creation." },
        ],
      },
      {
        heading: "What we do",
        points: [
          { title: "Assess your protection needs", text: "We look at your family structure, income and liabilities to work out the right cover amount." },
          { title: "Evaluate existing policies", text: "We review your current plans for gaps, overlaps or outdated features." },
          { title: "Recommend the right mix", text: "Life, health and general cover that fits your goals and lifestyle." },
          { title: "Affordability and adequacy", text: "We balance cover with cost so protection never strains your budget." },
          { title: "Renewals and claims", text: "Ongoing help with servicing, renewal tracking and smooth claim support." },
        ],
      },
    ],
    closing: "Protect today, prosper tomorrow.",
    keywords: ["insurance planning Vasai", "term insurance", "health insurance planning"],
  },
  {
    slug: "tax-optimization",
    title: "Tax Optimization",
    short: "Part of your financial plan, not a rush at the end of March.",
    headline: "Optimize taxes, maximize wealth",
    intro:
      "Tax planning means growing your wealth and protecting your health, life and assets while making full use of the provisions in our tax laws. It should never be done in isolation. Saving tax just to use up a section often leads to poor financial decisions, so we always link tax planning to your overall financial plan.",
    icon: "receipt",
    sections: [
      {
        heading: "Our approach",
        body:
          "There is a subtle difference between paying the minimum possible tax and saving the maximum possible tax, and we prioritise the former. We first calculate your tax liability, then look for ways to save tax while you work towards your goals, throughout the year and not just at year end.",
      },
      {
        heading: "Common tax-saving opportunities",
        points: [
          { text: "Creating long-term wealth through tax-efficient investments such as ELSS" },
          { text: "Taking adequate life insurance cover" },
          { text: "Health insurance cover and preventive health check-ups" },
          { text: "Home loans for buying property" },
          { text: "Education loans for yourself or your children" },
          { text: "Donations to charitable causes" },
        ],
      },
    ],
    closing: "Smart tax planning is not just about saving money. It is about unlocking long-term benefits and peace of mind.",
    keywords: ["tax saving investments", "ELSS", "tax planning Vasai"],
  },
  {
    slug: "digital-investment",
    title: "Digital Investment",
    short: "Invest and track from your phone, with a person one call away.",
    headline: "The world has gone digital, and so has investing",
    intro:
      "Gone are the days of long forms, paperwork and waiting for confirmations. Today you can explore, invest and track your entire portfolio anytime, anywhere, in a few clicks. We bring you the power of digital investing through FundzBazar, a one-stop online platform built to make investing effortless, transparent and convenient.",
    icon: "smartphone",
    sections: [
      {
        heading: "Why go digital",
        points: [
          { title: "Invest anytime, anywhere", text: "Access your investment account 24x7, from home, office or while travelling." },
          { title: "Paperless and hassle-free", text: "No physical forms and no delays. Everything happens online, securely and instantly." },
          { title: "Track effortlessly", text: "View portfolio performance, transactions and fund details in real time." },
          { title: "Quick execution", text: "Invest, switch or redeem instantly. Your money moves when you do." },
          { title: "Safe and secure", text: "Advanced encryption keeps your data and transactions protected." },
        ],
      },
      {
        heading: "How we add value",
        points: [
          { text: "Set up your account and get started instantly" },
          { text: "Plan and execute goal-based investments online" },
          { text: "Periodic portfolio reviews and expert recommendations" },
          { text: "Personal support whenever you need a human answer" },
        ],
      },
    ],
    closing: "The convenience of digital, with the confidence of a person you know.",
    keywords: ["online mutual fund investment", "SIP online", "digital investing"],
  },
  {
    slug: "goal-based-investment",
    title: "Goal-Based Investment",
    short: "A home, your child's education, a calm retirement.",
    headline: "Invest with purpose, achieve with confidence",
    intro:
      "Every financial journey begins with a dream: a new home, your child's education, a comfortable retirement or a luxurious vacation. Dreams do not come true by chance. They need a clear plan, the right investments and time. Instead of chasing returns, we link every rupee you invest to a goal that matters to you.",
    icon: "target",
    sections: [
      {
        heading: "Why it matters",
        points: [
          { title: "Purpose-driven investing", text: "Every investment has a clear reason and timeline." },
          { title: "Realistic and measurable", text: "You know how much you need, by when, and how to get there." },
          { title: "Disciplined and consistent", text: "SIPs keep you committed and focused." },
          { title: "Smarter risk management", text: "Each goal gets its own asset allocation, balancing growth and safety." },
          { title: "Peace of mind", text: "You always know where you stand and how close you are." },
        ],
      },
      {
        heading: "How we help you get there",
        points: [
          { title: "Understand your dreams", text: "We start with your aspirations, not just numbers." },
          { title: "Define financial goals", text: "We turn them into specific, time-bound, achievable targets." },
          { title: "Assess your risk profile", text: "A plan designed around your comfort with risk." },
          { title: "Custom investment roadmap", text: "A goal-linked portfolio of mutual funds and other instruments." },
          { title: "Track and review", text: "Regular reviews keep you on course even when life or markets change." },
        ],
      },
    ],
    closing: "Invest with purpose, achieve with confidence.",
    keywords: ["goal based investing", "child education planning", "retirement planning"],
  },
  {
    slug: "investor-education",
    title: "Investor Education",
    short: "Workshops, webinars and plain-language insights.",
    headline: "Empowering investors through knowledge",
    intro:
      "Our mission is not just to help clients invest, but to help them understand their investments. Financial markets can seem complex and intimidating. Through continuous education, regular interaction and easy-to-understand insights, we simplify finance so you can invest wisely and confidently.",
    icon: "book",
    sections: [
      {
        heading: "What we help you understand",
        points: [
          { text: "Investment products such as mutual funds, bonds, PMS, AIFs and insurance" },
          { text: "Concepts like risk, diversification, compounding and asset allocation" },
          { text: "New market opportunities and regulatory updates that affect your money" },
          { text: "Disciplined habits: SIPs, long-term planning and regular reviews" },
        ],
      },
      {
        heading: "How we educate and engage",
        points: [
          { title: "Investor awareness programmes", text: "Workshops and seminars for individuals, families and groups." },
          { title: "Training sessions and webinars", text: "Online and offline sessions on market trends, tax, retirement and goal planning." },
          { title: "Monthly market insights", text: "Easy-to-read updates on fund launches, market movements and opportunities." },
          { title: "One-on-one sessions", text: "We explain product suitability, performance and long-term strategy for you personally." },
        ],
      },
    ],
    closing: "Knowledge builds confidence, and confidence builds better investors.",
    keywords: ["investor awareness programme", "financial literacy", "mutual fund education"],
  },
];

export const products: Offering[] = [
  {
    slug: "mutual-funds",
    title: "Mutual Funds",
    short: "Diversified, professionally managed portfolios for every goal, starting with small SIPs.",
    headline: "Your gateway to professional portfolio management",
    intro:
      "A mutual fund is one of the smartest and most affordable ways to grow wealth. It pools money from many investors into a diversified basket of stocks, bonds and other assets, managed by professional fund managers, so you get expert-driven portfolios without tracking markets every day.",
    icon: "trending",
    sections: [
      {
        heading: "How mutual funds grow your money",
        points: [
          { title: "Power of compounding", text: "The longer you stay invested, the more your returns earn returns of their own." },
          { title: "Rupee cost averaging", text: "SIPs buy more units when prices are low and fewer when they are high, smoothing out market ups and downs." },
          { title: "Diversification", text: "Your money is spread across companies, sectors and asset classes, reducing risk." },
          { title: "Professional management", text: "Skilled fund managers research, select and rebalance so your money keeps working." },
          { title: "Liquidity and flexibility", text: "Start small, invest as per your goals and redeem when you need to." },
        ],
      },
      {
        heading: "Ways to invest",
        points: [
          { title: "SIP: Systematic Investment Plan", text: "Invest a fixed amount at regular intervals. It builds a saving habit and averages your cost." },
          { title: "SWP: Systematic Withdrawal Plan", text: "Withdraw a fixed amount regularly while the rest stays invested. Ideal for retirees seeking steady cash flow." },
          { title: "STP: Systematic Transfer Plan", text: "Move money gradually from one scheme to another, for example from debt to equity, to manage entry risk." },
          { title: "Lump sum", text: "Invest a larger amount in one go when you have surplus funds and a suitable horizon." },
        ],
      },
    ],
    closing: "Start small, stay consistent, and let compounding do the heavy lifting.",
    keywords: ["mutual fund distributor Vasai", "SIP", "best mutual funds for long term"],
  },
  {
    slug: "insurance",
    title: "Insurance",
    short: "Life, health and general insurance: your shield for a secure future.",
    headline: "Insurance: your shield for a secure future",
    intro:
      "Life is full of uncertainties, but your financial security should not be one of them. Insurance protects you and your loved ones from illness, accidents or loss of life, so your dreams and responsibilities continue uninterrupted even when life takes unexpected turns.",
    icon: "umbrella",
    sections: [
      {
        heading: "Why insurance is important",
        points: [
          { title: "Financial security", text: "Protects your family's lifestyle and long-term goals." },
          { title: "Income protection", text: "Replaces income in the event of death, disability or illness." },
          { title: "Peace of mind", text: "Reduces financial stress during emergencies." },
          { title: "Wealth protection", text: "Stops large medical or accident expenses from derailing your savings." },
          { title: "Goal continuity", text: "Keeps education, home and retirement goals on track." },
        ],
      },
      {
        heading: "Types of insurance",
        points: [
          { title: "Life insurance", text: "Replaces lost income, pays off loans and secures your dependants' future." },
          { title: "Health insurance", text: "Covers hospitalisation, treatment and critical illness without touching your savings." },
          { title: "General insurance", text: "Protects your home, vehicle and business against damage, theft and unforeseen events." },
        ],
      },
    ],
    closing: "Compare, choose and buy life, health and general insurance with expert guidance.",
    keywords: ["life insurance", "health insurance", "insurance planning"],
  },
  {
    slug: "pms-aif",
    title: "PMS / AIF",
    short: "Personalised, high-conviction portfolios and alternative strategies for HNI investors.",
    headline: "Unlock wealth with personalised, high-growth investing",
    intro:
      "Portfolio Management Services (PMS) offer expert management of a separately held portfolio, built around your goals, risk appetite and time horizon. Alternative Investment Funds (AIFs) open doors to private equity, venture capital, real estate, infrastructure and hedge strategies, all under SEBI regulation.",
    icon: "gem",
    sections: [
      {
        heading: "What makes PMS unique",
        points: [
          { title: "Professional management", text: "Experienced fund managers following well-researched strategies." },
          { title: "Discretionary or non-discretionary", text: "Let the manager decide, or approve each investment yourself." },
          { title: "Concentrated portfolios", text: "Typically 15 to 20 high-conviction stocks for higher return potential." },
          { title: "Transparency", text: "Regular statements, performance updates and online portfolio access." },
        ],
      },
      {
        heading: "Understanding AIFs",
        body:
          "AIFs are privately pooled vehicles that invest in non-traditional assets. They suit investors seeking diversification and return potential beyond traditional asset classes, and are governed by the SEBI (Alternative Investment Funds) Regulations, 2012.",
      },
      {
        heading: "The three AIF categories",
        points: [
          { title: "Category I", text: "Invests in start-ups, small and medium enterprises, infrastructure and socially beneficial sectors." },
          { title: "Category II", text: "Includes private equity and debt funds that do not use leverage except for operational purposes." },
          { title: "Category III", text: "Uses complex or hedge strategies, which can include short-term trading." },
        ],
      },
    ],
    closing: "Sophisticated strategies, explained simply and matched carefully to your profile.",
    keywords: ["PMS distributor", "AIF investment", "HNI investment"],
  },
  {
    slug: "direct-equity",
    title: "Direct Equity",
    short: "Own a piece of India's best businesses with research-backed guidance.",
    headline: "Direct Equity: own your wealth, power your future",
    intro:
      "Direct equity means investing directly in shares of listed companies. You become a part-owner of the business, sharing in its profits, growth and risks, and you choose which companies to own, when to buy and when to sell.",
    icon: "building",
    sections: [
      {
        heading: "Why invest in direct equity",
        points: [
          { title: "High growth potential", text: "Equities can outperform traditional instruments over the long term." },
          { title: "Ownership advantage", text: "Benefit from capital appreciation and dividends." },
          { title: "Liquidity", text: "Listed shares can be bought and sold easily on the exchange." },
          { title: "Inflation-beating potential", text: "Over time equities can help your money keep its real value." },
        ],
      },
      {
        heading: "Risks to understand",
        points: [
          { title: "Market volatility", text: "Prices move with sentiment, the economy and company performance." },
          { title: "Company-specific risk", text: "Management or business challenges can hit a company's value." },
          { title: "Timing risk", text: "Entering or exiting at the wrong time affects returns. Long-term investing and diversification help." },
        ],
      },
    ],
    closing: "Invest in equities with confidence and clarity.",
    keywords: ["direct equity investment", "stock investing guidance"],
  },
  {
    slug: "fixed-deposit",
    title: "Fixed Deposit",
    short: "Predictable interest from trusted issuers, with flexible tenures and payouts.",
    headline: "A simple way to earn predictable interest",
    intro:
      "A Fixed Deposit lets you invest a lump sum for a fixed period at a predetermined interest rate. At maturity you receive your principal with predictable interest, whether you are saving for short-term needs or long-term security.",
    icon: "landmark",
    sections: [
      {
        heading: "Why choose a fixed deposit",
        points: [
          { title: "Stability", text: "Ideal for conservative investors who value capital protection." },
          { title: "Flexible tenure", text: "Choose deposit periods from one to five years." },
          { title: "Regular income", text: "Monthly, quarterly, half-yearly or annual interest payouts." },
          { title: "Tax-saving option", text: "Bank tax-saver FDs qualify for deductions under Section 80C." },
          { title: "Loan facility", text: "Borrow against your FD without breaking it." },
        ],
      },
      {
        heading: "How to invest",
        points: [
          { text: "Online or offline, whichever you prefer" },
          { text: "Choose the issuer and tenure" },
          { text: "Invest in single or joint names" },
          { text: "Maturity is credited to your registered bank account" },
        ],
      },
    ],
    closing: "Let your money grow steadily with predictable returns.",
    keywords: ["corporate fixed deposit", "FD rates", "fixed income"],
  },
  {
    slug: "bonds",
    title: "Bonds",
    short: "Steady income from government and corporate bonds.",
    headline: "Bonds: steady income, secure growth",
    intro:
      "A bond is a fixed-income investment where you lend money to a government, corporate or financial institution for a set period at a set interest rate. You receive regular interest and your principal back at maturity, which can add steady income and balance to a portfolio.",
    icon: "scroll",
    sections: [
      {
        heading: "Why invest in bonds",
        points: [
          { title: "Regular fixed income", text: "Interest at regular intervals for predictable cash flow." },
          { title: "Attractive rates", text: "Often higher than traditional savings options." },
          { title: "Tax advantages", text: "No TDS on interest from G-Secs, SDLs and Sovereign Gold Bonds." },
          { title: "Diversification", text: "Adds stability by balancing equity exposure." },
          { title: "Liquidity", text: "Most bonds are tradable on exchanges before maturity." },
        ],
      },
      {
        heading: "How it works",
        points: [
          { title: "Choose the type", text: "Government, corporate, tax-free or Sovereign Gold Bonds." },
          { title: "Check tenure and yield", text: "Understand maturity, coupon and yield." },
          { title: "Invest", text: "Through our platform or with our help." },
          { title: "Earn regular interest", text: "Receive payouts as scheduled and your principal at maturity." },
        ],
      },
    ],
    closing: "Simple, regular fixed-income investing.",
    keywords: ["bonds investment India", "government bonds", "sovereign gold bonds"],
  },
  {
    slug: "smallcase",
    title: "Smallcase",
    short: "Research-backed, themed baskets of stocks and ETFs you can own in one click.",
    headline: "Smallcase: invest smart in themed portfolios",
    intro:
      "A smallcase is a basket of stocks and ETFs built around a theme, idea or strategy, typically 2 to 50 carefully selected securities designed for a particular objective.",
    icon: "layers",
    sections: [
      {
        heading: "Why smallcase",
        points: [
          { title: "Diversified ideas", text: "Invest in themes like technology, infrastructure, consumption or sustainability instead of single stocks." },
          { title: "Easy tracking", text: "Every smallcase starts at an index value of 100, so total returns are easy to follow." },
          { title: "Full control", text: "Add or remove stocks anytime with the Manage option." },
          { title: "No lock-in", text: "Exit anytime, though long-term investing works best." },
          { title: "Risk labels", text: "Each smallcase carries a risk label to match your appetite." },
        ],
      },
    ],
    closing: "Invest in ideas you believe in, with professionally curated portfolios.",
    keywords: ["smallcase investing", "thematic investing"],
  },
  {
    slug: "sif",
    title: "SIF",
    short: "Specialized Investment Funds: AIF-style strategies within a SEBI mutual fund framework.",
    headline: "Specialized Investment Fund: the bridge to sophisticated investing",
    intro:
      "Specialized Investment Funds (SIFs) bridge the gap between mutual funds and high-ticket options like PMS and AIFs. They operate under a SEBI-regulated framework, combining mutual fund safeguards with flexible, strategy-focused investing.",
    icon: "sparkles",
    sections: [
      {
        heading: "What makes SIF unique",
        points: [
          { title: "Accessible entry point", text: "Minimum investment of ₹10 lakh." },
          { title: "Long and short mandates", text: "Capture upside in bull markets and better protect the downside in volatile ones." },
          { title: "Advanced derivative strategies", text: "Covered calls, collars and more, with limited short positions of up to 25% of the portfolio." },
        ],
      },
      {
        heading: "Why investors choose SIF",
        points: [
          { title: "AIF-style strategies", text: "Long-short equity and similar approaches, previously available mainly through AIFs." },
          { title: "Lower volatility potential", text: "Hedging can reduce swings in volatile and bearish periods." },
          { title: "Best of both worlds", text: "Regulatory comfort of mutual funds with strategic flexibility." },
        ],
      },
    ],
    closing: "A new, regulated way to access sophisticated strategies.",
    keywords: ["specialized investment fund", "SIF India", "long short fund"],
  },
];

export const process = [
  { step: "01", title: "Collect data", text: "Your risk profile, past investments, preferences and concerns are all considered." },
  { step: "02", title: "Build the portfolio", text: "Schemes are chosen from the data we collect, guided by sound asset allocation." },
  { step: "03", title: "Review regularly", text: "Review frequency and timing are set to suit your portfolio's structure and goals." },
];

export type Testimonial = { quote: string; name: string; detail: string; anonymous?: boolean; featured?: boolean };

// These quotes are samples. Replace them with real, consented client feedback, then set this to false.
// While it is true, every quote on the site carries a small "Sample" label.
export const testimonialsAreSamples = true;

export const testimonials: Testimonial[] = [
  { quote: "Aishwarya explained every fund in simple words before we invested. For the first time we actually understand our own portfolio.", name: "Priya & Rohan D.", detail: "Investing since 2021, Vasai", featured: true },
  { quote: "They planned our daughter's education fund step by step. The yearly reviews keep us confident we are on track.", name: "Sandeep K.", detail: "Parent, Virar", featured: true },
  { quote: "Very prompt service. Any question on WhatsApp gets a clear answer the same day.", name: "Verified investor", detail: "Retired teacher, Nalasopara", anonymous: true },
  { quote: "I started a small SIP during my first job. The discipline they helped me build has made all the difference.", name: "Neha S.", detail: "IT professional, Mumbai" },
  { quote: "They reviewed our insurance and found we were paying for overlapping policies. Honest advice, not sales.", name: "Ramesh & Anita P.", detail: "Business owners, Vasai", featured: true },
  { quote: "Retirement planning felt overwhelming. Now I have a clear SWP plan for a steady monthly income.", name: "Verified investor", detail: "Retired banker, Thane", anonymous: true },
  { quote: "The investor awareness session at our society was eye-opening. Several of our members started SIPs after it.", name: "Housing society committee", detail: "Vasai West" },
  { quote: "Professional, transparent and always available. Exactly what you want from someone handling your family's money.", name: "Vikram J.", detail: "Doctor, Palghar" },
];

export type Achievement = { mark: string; title: string; text: string };

export const achievements: Achievement[] = [
  { mark: "2020", title: "Founded in Vasai", text: "Aishwarya Ravindra Mohol starts Fiduciary Capital after five years in banking." },
  { mark: "500+", title: "Investors served", text: "Individuals and families who invest towards their goals with us." },
  { mark: "ARN-175518", title: "AMFI registration", text: "Registered distributor of mutual funds and Specialized Investment Funds." },
  { mark: "APRN06572", title: "APMI registration", text: "Registered distributor of portfolio management services." },
  { mark: "On stage", title: "Investor awareness programmes", text: "Seminars, training sessions and meetings with fund houses." },
];

export const gallery = [
  { src: "/images/gallery1.jpg", alt: "Investor awareness programme in a banquet hall", caption: "Investor awareness programme" },
  { src: "/images/gallery2.jpg", alt: "Fiduciary Capital team with guests at an event", caption: "With industry partners" },
  { src: "/images/gallery3.jpg", alt: "Group photo at a financial education seminar", caption: "Financial education seminar" },
  { src: "/images/gallery4.jpg", alt: "Large training session with professionals", caption: "Training and certification" },
  { src: "/images/gallery5.jpg", alt: "Team meeting with fund house representatives", caption: "Fund house meet" },
];

export const faqs = [
  { q: "What is the minimum amount to start a SIP?", a: "Many mutual fund schemes accept SIPs from as little as ₹500 a month. We help you pick an amount that fits your budget, and you can step it up as your income grows." },
  { q: "Do I need to visit your office to invest?", a: "No. Onboarding, KYC and investing can be done fully online. We are happy to meet in Vasai if you prefer." },
  { q: "Are mutual funds safe?", a: "They are regulated by SEBI, but subject to market risks. We match funds to your risk profile and time horizon, and diversify to manage risk." },
  { q: "How are you paid?", a: "As an AMFI-registered distributor we receive commission from fund houses, which is disclosed in scheme documents." },
];

export const insights = [
  {
    slug: "power-of-starting-early",
    title: "The power of starting early: why a 5-year head start can double your corpus",
    excerpt: "Compounding rewards time more than amount. Here is how a few extra years change your retirement picture.",
    category: "Equity Funds",
    readTime: "4 min read",
    date: "2026-11-28",
    body: [
      "Compounding is often called the eighth wonder of the world, and for good reason. When your returns start earning returns of their own, the growth curve bends upward, slowly at first and then dramatically.",
      "Consider two investors who each put ₹10,000 a month into an equity mutual fund. Asha starts at 25, Rahul at 30. Both stop at 60. Assuming a 12% annual return for illustration, Asha ends with roughly ₹6.5 crore while Rahul ends with about ₹3.5 crore. Asha invested only ₹6 lakh more, yet her corpus is nearly double.",
      "The lesson is simple: the best time to start was yesterday, and the second-best time is today. Even a small SIP started now can outgrow a larger one started later.",
      "Starting early also gives you room to take sensible equity exposure, ride out market cycles and step up contributions as your income grows.",
      "Returns shown are illustrative and not guaranteed. Mutual fund investments are subject to market risks.",
    ],
  },
  {
    slug: "planning-your-childs-education",
    title: "Planning your child's education in an age of 10% education inflation",
    excerpt: "Higher education costs are rising faster than general inflation. A goal-based SIP can keep you ahead.",
    category: "Hybrid Funds",
    readTime: "5 min read",
    date: "2026-10-15",
    body: [
      "A professional degree that costs ₹20 lakh today could cost more than ₹50 lakh in ten years if education inflation stays near 10%. Planning for that number, not today's, is the first step.",
      "Start by estimating the future cost: today's cost × (1 + inflation)^years. Then work backwards to the monthly SIP needed, using a realistic expected return for your time horizon.",
      "With more than seven years to go, an equity-oriented allocation can help your money grow faster than education costs. As the goal approaches, gradually shift to hybrid and debt funds to protect what you have built.",
      "Review the plan every year. Salary hikes are a good moment to step up your SIP and stay ahead of inflation.",
      "Try our Child Education calculator to see your number in seconds.",
    ],
  },
  {
    slug: "swp-for-retirement-income",
    title: "SWP explained: turning your corpus into a steady retirement income",
    excerpt: "A Systematic Withdrawal Plan can provide monthly cash flow while the rest of your money stays invested.",
    category: "Debt Funds",
    readTime: "4 min read",
    date: "2026-09-02",
    body: [
      "Retirement changes the question from 'how do I grow my money?' to 'how do I draw from it safely?'. A Systematic Withdrawal Plan, or SWP, is one of the simplest answers.",
      "With an SWP you choose a fixed amount to withdraw every month or quarter. Units are redeemed to pay you, while the remaining units stay invested and continue to earn.",
      "A sensible withdrawal rate, a suitable mix of debt and hybrid funds, and an emergency buffer together help your corpus last through a long retirement.",
      "SWPs can also be tax-efficient compared with interest income, because only the gains portion of each withdrawal is taxed.",
      "Speak to us to design a withdrawal strategy matched to your expenses and risk comfort.",
    ],
  },
];

/** Groups used to filter the product list. */
export const productGroups = [
  { id: "grow", label: "Grow wealth", slugs: ["mutual-funds", "direct-equity", "smallcase", "sif", "pms-aif"] },
  { id: "income", label: "Earn regular income", slugs: ["fixed-deposit", "bonds", "mutual-funds"] },
  { id: "protect", label: "Protect family", slugs: ["insurance"] },
  { id: "large", label: "Invest larger sums", slugs: ["sif", "pms-aif"] },
] as const;

/** Entry levels as published on fiduciarycapital.in. */
export const entryLevels = [
  { name: "Mutual funds", entry: 5000, entryText: "₹5,000", flexibility: "Moderate", investor: "Retail investors", href: "/products/mutual-funds" },
  { name: "SIF", entry: 1000000, entryText: "₹10 lakh", flexibility: "High (long-short)", investor: "Informed, affluent investors", href: "/products/sif" },
  { name: "PMS", entry: 5000000, entryText: "₹50 lakh", flexibility: "Very high", investor: "High net worth, customised", href: "/products/pms-aif" },
  { name: "AIF", entry: 10000000, entryText: "₹1 crore", flexibility: "Very high", investor: "Institutions and high net worth", href: "/products/pms-aif" },
];
