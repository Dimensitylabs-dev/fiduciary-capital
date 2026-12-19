export const site = {
  name: "Fiduciary Capital",
  shortName: "Fiduciary",
  tagline: "Invest to achieve your financial goals",
  description:
    "Fiduciary Capital is an AMFI-registered mutual fund distributor in Vasai, Maharashtra. Plan retirement, education, a home and long-term wealth with mutual funds, SIPs, insurance, PMS, bonds and more.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://fiduciarycapital.in",
  founded: 2020,
  founder: "Ms. Aishwarya Ravindra Mohol",
  email: "cfiduciary@gmail.com",
  phone: "+91 99232 29632",
  phoneHref: "tel:+919923229632",
  whatsapp: "https://wa.me/919923229632",
  address: {
    line1: "Janaki Theater Compound, Par Naka",
    line2: "Vasai (W), Maharashtra 401201",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Janaki+Theater+Compound+Par+Naka+Vasai+West+401201",
  },
  registrations: {
    arn: "ARN-175518",
    aprn: "APRN06572",
    line: "AMFI Registered Mutual Fund Distributor · SIF Distributor · APMI Registered PMS Distributor",
  },
  clientLogin: "https://www.fundzbazar.com/",
  socials: {
    facebook: "https://www.facebook.com/people/Fiduciary-Capital/100064808983432/",
    linkedin: "https://www.linkedin.com/in/fiduciary-capital-653b1a217",
    // Add the Instagram profile URL here when available; the icon is hidden while empty.
    instagram: "",
    whatsapp: "https://wa.me/919923229632",
  },
  disclaimer:
    "Mutual fund investments are subject to market risks. Read all scheme-related documents carefully before investing. Past performance does not indicate future performance of the schemes of the fund.",
};

export const yearsOfExperience = Math.max(6, new Date().getFullYear() - site.founded);

export const whatsappLink = (text: string) => `${site.whatsapp}?text=${encodeURIComponent(text)}`;
