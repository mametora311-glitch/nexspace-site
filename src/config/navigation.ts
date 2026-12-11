export const headerLinks = [
  { href: "/", label: "トップ" },
  { href: "/products", label: "プロダクト" },
  { href: "/products/promotion", label: "プロモーション" },
  { href: "/technology", label: "技術・論文" },
  { href: "/company", label: "会社概要" },
] as const;

export const footerSections = [
  {
    title: "Products",
    links: [
      { href: "/products/aims", label: "NEXSPACE AIMS" },
      { href: "/products/aibridge", label: "AI Bridge" },
      { href: "/products/aims-engine", label: "AIMS v0.2（aims-engine）" },
      { href: "/products/jibunsite", label: "じぶんサイト" },
      { href: "/products/denki-scope", label: "Denki Scope" },
      { href: "/products/zelux", label: "ZeLux" },
      { href: "/products/crmtaskchecker", label: "CRMタスクチェッカー" },
      { href: "/products/ngnd", label: "NGND" },
      { href: "/products/carelingual", label: "CareLingual" },
      { href: "/products/ndsm", label: "NDSM" },
      { href: "/products/promotion", label: "プロモーション映像" },
    ],
  },
  {
    title: "Technology",
    links: [
      { href: "/technology/iisa", label: "IISA" },
      { href: "/technology/360-dqhm", label: "360-DQHM" },
      { href: "/technology/packbuilder", label: "PackBuilder" },
    ],
  },
  {
    title: "Archive",
    links: [
      { href: "/archive/aiec", label: "AIEC" },
      { href: "/archive/axis", label: "Axis" },
      { href: "/archive/primus", label: "Primus" },
      { href: "/archive/neutrongate", label: "NeutronGate" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/company", label: "会社概要・沿革" },
      { href: "/consultation", label: "導入相談" },
      { href: "/faq", label: "Q&A" },
      { href: "/legal", label: "Legal" },
      { href: "/contact", label: "Contact" },
    ],
  },
] as const;
