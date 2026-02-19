export const siteConfig = {
  name: "Dipak Aher",
  title: "SOC Analyst | Cybersecurity Analyst",
  description: "Portfolio of Dipak Aher – SOC Analyst & Cybersecurity Enthusiast",
  accentColor: "#0f172a",

  social: {
    email: "aherdipak100@gmail.com",
    linkedin: "https://www.linkedin.com/in/dipak-aher-6b2872207/",
    github: "https://github.com/aheraher",
  },

  aboutMe:
    "I am a Computer Engineering graduate with hands-on experience in SOC operations, SIEM monitoring, alert triage, phishing investigation, and incident response. During my SOC training and internship, I worked with tools like Splunk, Microsoft Sentinel, CrowdStrike Falcon, and Wireshark. I am passionate about threat detection, incident investigation, and continuously improving security monitoring capabilities. I am ready to work in a 24x7 Security Operations Center environment and contribute to real-world cyber defense.",

  skills: [
    "Splunk",
    "Microsoft Sentinel",
    "CrowdStrike Falcon",
    "Wireshark",
    "Nmap",
    "VirusTotal",
    "ServiceNow",
    "Cortex XSOAR",
    "Windows Security Logs",
    "Linux",
    "Python (Basic)",
    "Networking Fundamentals",
    "Incident Response",
    "Threat Intelligence",
    "Cloud Security Fundamentals"
  ],

  projects: [
    {
      name: "Enterprise SOC Monitoring & Threat Detection Lab",
      description:
        "Built a personal SOC home lab using Windows and Kali Linux to simulate real-world attacks. Configured Sysmon and forwarded logs to Splunk SIEM. Created custom detection rules for brute force attacks, port scanning, suspicious PowerShell activity, and new admin account creation. Performed full incident investigation including IOC extraction and enrichment using VirusTotal.",
      link: "https://github.com/aheraher/SOC-Detection-Lab",
      skills: [
        "Splunk",
        "Sysmon",
        "Windows Logs",
        "Kali Linux",
        "Nmap",
        "Incident Investigation"
      ],
    },
    {
      name: "Phishing & IOC Investigation Lab",
      description:
        "Analyzed phishing email samples, extracted sender IPs, domains, and file hashes. Performed IOC enrichment using threat intelligence platforms. Documented investigation findings including risk assessment and remediation recommendations.",
      link: "https://github.com/aheraher/Phishing-Investigation-Lab",
      skills: [
        "Threat Intelligence",
        "IOC Analysis",
        "Email Security",
        "Incident Reporting"
      ],
    }
  ],

  experience: [
    {
      company: "Cyber Expert",
      title: "SOC Intern",
      dateRange: "2025",
      bullets: [
        "Monitored real-time security alerts from SIEM and EDR tools.",
        "Performed alert triage and escalated incidents based on severity.",
        "Investigated phishing emails and suspicious attachments.",
        "Collected and analyzed Indicators of Compromise (IOCs).",
        "Fine-tuned SIEM detection rules to reduce false positives.",
        "Supported 24x7 SOC operations and incident documentation."
      ],
    }
  ],

  education: [
    {
      school: "Savitribai Phule Pune University",
      degree: "Bachelor of Engineering – Computer Engineering",
      dateRange: "2021 – 2025",
      achievements: [
        "Focused on Cybersecurity and Networking",
        "Completed SOC training and practical lab simulations"
      ],
    }
  ],
};
