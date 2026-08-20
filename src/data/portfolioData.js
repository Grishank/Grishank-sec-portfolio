/**
 * portfolioData.js
 * ----------------------------------------------------------------
 * Single source of truth for every editable piece of content on the
 * site. Ported directly from the original portfolio's js/data.js —
 * facts, dates, certifications, projects and links are preserved
 * exactly. To update content, edit this file only.
 * ----------------------------------------------------------------
 */

export const SITE = {
  name: "Grishank Dubey",
  brand: "GRISHANK.SEC",
  role: "SOC Analyst",
  roleTags: ["SOC Analyst", "Blue Team", "Cybersecurity Enthusiast"],
  location: "Ghaziabad, India",
  email: "grishdubey01@gmail.com",
  github: "https://github.com/Grishank",
  linkedin: "https://www.linkedin.com/in/grishank-dubey-03541222a/",
  terminalPrompt: "analyst@grishank-sec",
  // Drop the real file at public/resume/Grishank-Dubey-Resume.pdf
  resumePath: "/resume/Grishank-Dubey-Resume.pdf",
  statusMessage: "Open to SOC Analyst roles",
  heroStatement: "Defends the perimeter.",
  canonicalUrl: "https://grishank.sec/",
};

export const NAV_SECTIONS = [
  { id: "home", label: "Home", showInPrimaryNav: false },
  { id: "about", label: "About", showInPrimaryNav: true },
  { id: "skills", label: "Skills", showInPrimaryNav: true },
  { id: "certifications", label: "Certs", showInPrimaryNav: true },
  { id: "projects", label: "Projects", showInPrimaryNav: true },
  { id: "journey", label: "Journey", showInPrimaryNav: true },
  { id: "dashboard", label: "Dashboard", showInPrimaryNav: false },
  { id: "contact", label: "Contact", showInPrimaryNav: true },
];

export const STATS = [
  { value: "6", label: "Credentials" },
  { value: "3", label: "Labs In Progress" },
  { value: "137+", label: "Training Hours" },
  { value: "SOC-1", label: "Target Track" },
];

export const ABOUT_FACTS = [
  { label: "Education", value: "B.Tech, Computer Science" },
  { label: "Focus", value: "Defensive Security / Blue Team" },
  { label: "Currently", value: "Preparing for SOC Analyst roles" },
  { label: "Based in", value: SITE.location },
  { label: "Core Interest", value: "Threat Detection & Response" },
  { label: "Mindset", value: "Always learning, always logging" },
];

export const SKILLS = [
  {
    category: "Security Fundamentals",
    icon: "shield",
    accent: "cyan",
    items: [
      "Cybersecurity Fundamentals",
      "Security Principles",
      "Risk Fundamentals",
      "Vulnerability Fundamentals",
    ],
  },
  {
    category: "SOC / Blue Team",
    icon: "radar",
    accent: "emerald",
    items: [
      "SOC Operations Fundamentals",
      "Alert Triage",
      "Log Analysis",
      "Incident Response Fundamentals",
      "Detection Fundamentals",
    ],
  },
  {
    category: "SIEM / Logging",
    icon: "server",
    accent: "blue",
    items: [
      "SIEM Fundamentals",
      "Log Correlation",
      "Alert Analysis",
      "Splunk Fundamentals",
    ],
  },
  {
    category: "Networking",
    icon: "net",
    accent: "cyan",
    items: ["TCP/IP", "DNS & DHCP", "Firewalls", "Wireshark", "Packet Analysis"],
  },
  {
    category: "Operating Systems",
    icon: "os",
    accent: "violet",
    items: [
      "Windows Security Fundamentals",
      "Windows Event Logs",
      "Linux Fundamentals",
      "Bash / Shell",
    ],
  },
  {
    category: "Threat Detection",
    icon: "alert",
    accent: "threat",
    items: [
      "IOC Analysis",
      "Behavioral Detection Fundamentals",
      "Threat Intelligence Fundamentals",
      "MITRE ATT&CK",
    ],
  },
  {
    category: "Digital Forensics",
    icon: "file",
    accent: "blue",
    items: [
      "Digital Forensics Fundamentals",
      "Memory Analysis Basics",
      "Disk Imaging Concepts",
      "Chain of Custody Fundamentals",
    ],
  },
  {
    category: "AI / AI Security",
    icon: "bot",
    accent: "violet",
    items: [
      "AI Fundamentals",
      "Applied AI",
      "AI Security Fundamentals",
      "AI-Assisted Workflows",
    ],
  },
];

export const CERTIFICATIONS = [
  {
    name: "TryHackMe — SOC Level 1",
    provider: "TryHackMe",
    date: "1 August 2026",
    tier: "training",
    credentialId: "THM-Z70PBPGUTI",
    credentialUrl: "https://tryhackme.com/certificate/THM-Z70PBPGUTI",
    downloadUrl: "/certificates/thm-soc-level-1.pdf",
    image: "/certificates/thm-soc-level-1-thumb.jpg",
  },
  {
    name: "ISC2 — Certified in Cybersecurity (CC)",
    provider: "ISC2",
    date: "10 June 2026",
    tier: "professional",
    // No public credential-verification URL was issued for this certificate —
    // intentionally omitted rather than invented.
    downloadUrl: "/certificates/isc2-cc.pdf",
    image: "/certificates/isc2-cc-thumb.jpg",
  },
  {
    name: "TryHackMe — AI Security",
    provider: "TryHackMe",
    date: "2 August 2026",
    tier: "training",
    credentialId: "THM-EGMDKQEWWF",
    credentialUrl: "https://tryhackme.com/certificate/THM-EGMDKQEWWF",
    downloadUrl: "/certificates/thm-ai-security.pdf",
    image: "/certificates/thm-ai-security-thumb.jpg",
  },
  {
    name: "TryHackMe — Cyber Security 101",
    provider: "TryHackMe",
    date: "21 May 2026",
    tier: "training",
    credentialId: "THM-WUM9TRZ8ZM",
    credentialUrl: "https://tryhackme.com/certificate/THM-WUM9TRZ8ZM",
    downloadUrl: "/certificates/thm-cyber-security-101.pdf",
    image: "/certificates/thm-cyber-security-101-thumb.jpg",
  },
  {
    name: "Google AI Professional Certificate",
    provider: "Google / Coursera",
    date: "12 July 2026",
    tier: "professional-certificate",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/professional-cert/certificate/FMRTXSCFTUI0",
    downloadUrl: "/certificates/google-ai-professional.jpg",
    image: "/certificates/google-ai-professional-thumb.jpg",
  },
  {
    name: "TryHackMe — Pre Security",
    provider: "TryHackMe",
    date: "28 November 2025",
    tier: "training",
    credentialId: "THM-9SCVSM76GA",
    // No separate public verification URL was provided for this certificate —
    // intentionally omitted rather than invented.
    downloadUrl: "/certificates/thm-pre-security.pdf",
    image: "/certificates/thm-pre-security-thumb.jpg",
  },
];

export const PROJECTS = [
  {
    id: "network-traffic-investigation",
    name: "Network Traffic Threat Investigation",
    icon: "radar",
    console: "NETWORK / THREAT ANALYSIS",
    description:
      "Investigated a packet capture in Wireshark, analyzing DNS traffic and isolating suspicious TCP communication. Reconstructed the TCP stream, identified readable Windows command-shell activity, and mapped the observed behavior to MITRE ATT&CK techniques.",
    focus: [
      "Wireshark / Packet Analysis",
      "DNS & TCP Investigation",
      "MITRE ATT&CK Mapping",
    ],
    tags: ["Completed"],
    githubUrl:
      "https://github.com/Grishank/Network-Traffic-Threat-Investigation",
    demoUrl: null,
  },

  {
    id: "windows-authentication-investigation",
    name: "Windows Authentication Investigation",
    icon: "server",
    console: "WINDOWS / AUTHENTICATION LOGS",
    description:
      "Investigated Windows Security Event Logs in a Windows 11 VM, analyzing failed and successful logon activity. Identified repeated Event ID 4625 failures, correlated them with a subsequent Event ID 4624 success, and assessed the authentication sequence for further SOC review.",
    focus: [
      "Event ID 4625 / 4624",
      "Authentication Log Analysis",
      "Password-Guessing Investigation",
    ],
    tags: ["Completed"],
    githubUrl:
      "https://github.com/Grishank/Windows-Authentication-Investigation",
    demoUrl: null,
  },

  {
    id: "sysmon-soc-investigation",
    name: "Sysmon SOC Investigation Lab",
    icon: "shield",
    console: "ENDPOINT / SYSMON TELEMETRY",
    description:
      "Investigated Sysmon Event ID 1 process-creation telemetry in a Windows 11 VM to analyze suspicious PowerShell execution and command-line activity. Examined parent-child process relationships, identified user-discovery behavior, and mapped the activity to MITRE ATT&CK.",
    focus: [
      "Sysmon Event ID 1",
      "PowerShell / Process Analysis",
      "MITRE ATT&CK Mapping",
    ],
    tags: ["Completed"],
    githubUrl:
      "https://github.com/Grishank/Sysmon-SOC-Investigation-Lab",
    demoUrl: null,
  },
];

export const JOURNEY = [
  {
    date: "Nov 2025",
    title: "Completed TryHackMe Pre Security",
    state: "done",
    description:
      "Began structured cybersecurity learning — built the networking and OS foundation.",
  },
  {
    date: "May 2026",
    title: "Completed TryHackMe Cyber Security 101",
    state: "done",
    description: "Went deeper into core defensive concepts and SOC tooling.",
  },
  {
    date: "Jun 2026",
    title: "Earned ISC2 Certified in Cybersecurity (CC)",
    state: "done",
    description: "Certified in Cybersecurity — validated the fundamentals formally.",
  },
  {
    date: "Jul 2026",
    title: "Earned Google AI Professional Certificate",
    state: "done",
    description: "Built applied AI literacy that complements the cybersecurity focus.",
  },
  {
    date: "Aug 2026",
    title: "Completed TryHackMe SOC Level 1",
    state: "done",
    description: "65+ hours covering alert triage, log analysis, and SOC fundamentals.",
  },
  {
    date: "Aug 2026",
    title: "Completed TryHackMe AI Security",
    state: "done",
    description: "Explored security considerations specific to AI systems and workflows.",
  },
    {
    date: "Now",
    title: "Building & Documenting SOC Investigations",
    state: "active",
    description:
      "Continuing hands-on SOC practice through network traffic, Windows authentication, and Sysmon investigations.",
  },
  {
    date: "Next",
    title: "Targeting SOC Analyst Roles",
    state: "future",
    description: "Applying for entry-level SOC Analyst and security analyst opportunities.",
  },
];

export const SOCIAL_LINKS = [
  { label: "GitHub", href: SITE.github, icon: "github" },
  { label: "LinkedIn", href: SITE.linkedin, icon: "linkedin" },
  {
    label: "Email",
    href: `mailto:${SITE.email}`,
    icon: "mail",
  },
];

export const BADGES = [
  { icon: "cert", label: "6 Verified Credentials" },
  { icon: "award", label: "ISC2 Certified in Cybersecurity" },
  { icon: "radar", label: "Open to SOC Analyst Roles" },
];

export const TERMINAL_LINES = [
  { type: "cmd", text: "monitor --start authentication-events" },
  { type: "out", text: "[+] Monitoring authentication events..." },
  { type: "out", text: "[+] Parsing Windows event logs..." },
  { type: "out", text: "[+] Correlating suspicious activity..." },
  { type: "alert", text: "[!] Suspicious authentication pattern detected" },
  { type: "cmd", text: 'grep "Failed password" /var/log/auth.log | wc -l' },
  { type: "out", text: "47" },
  { type: "cmd", text: "python3 log_analyzer.py --source siem_export.csv" },
  { type: "out", text: "[+] Parsed 12,384 events" },
  { type: "out", text: "[!] 3 anomalies flagged for review" },
  { type: "cmd", text: 'tshark -r capture.pcap -Y "dns.qry.name contains .xyz"' },
  { type: "out", text: "2 suspicious DNS queries found → escalating" },
  { type: "out", text: "[+] Checking IOC reputation" },
  { type: "ok", text: "[✓] No malicious indicators confirmed" },
  { type: "cmd", text: 'echo "Case #SOC-0219 closed — false positive"' },
  { type: "ok", text: "[✓] Alert closed as false positive" },
];

export const MARQUEE_KEYWORDS = [
  "THREAT DETECTION",
  "INCIDENT RESPONSE",
  "DIGITAL FORENSICS",
  "SECURITY MONITORING",
  "THREAT HUNTING",
  "SECURITY AUTOMATION",
];

export const COMMAND_EXTRAS = [
  { label: "Open GitHub", icon: "github", href: SITE.github, external: true },
  { label: "Open LinkedIn", icon: "linkedin", href: SITE.linkedin, external: true },
  { label: "Download Resume", icon: "download", href: SITE.resumePath, external: true },
];
