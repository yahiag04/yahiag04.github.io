export type Metric = {
  value: string;
  label: string;
};

export type Experience = {
  title: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  metrics: Metric[];
};

export type ProjectSummary = {
  id: "flight-log-anomaly" | "sentinel" | "pneumonia-classifier";
  title: string;
  summary: string;
  technologies: string[];
  metrics: Metric[];
  githubUrl: string;
};

export const site = {
  name: "Yahia Ghallale",
  title: "Yahia Ghallale — Applied AI & Computer Vision Engineer",
  description:
    "Applied AI and software engineer building real-time computer vision, edge inference, robotics, and autonomous-system tools.",
  url: "https://yahiag04.github.io",
  email: "y.ghallale@studenti.unibs.it",
  resumePath: "/downloads/yahia-ghallale-resume.pdf",
} as const;

export const hero = {
  eyebrow: "Applied AI · Computer Vision · Edge Systems",
  title: "I build intelligent systems that work in the real world.",
  introduction:
    "I'm Yahia Ghallale, an engineer focused on real-time perception, edge inference, and machine learning for autonomous and physical systems.",
} as const;

export const socialLinks = [
  { label: "Email", href: `mailto:${site.email}` },
  { label: "LinkedIn", href: "https://linkedin.com/in/yahiaghallale" },
  { label: "GitHub", href: "https://github.com/yahiag04" },
] as const;

export const experience: Experience[] = [
  {
    title: "Computer Vision Engineering Intern",
    organization: "Prospecto",
    location: "Brescia, Italy",
    period: "Jan 2026 — Apr 2026",
    summary:
      "Built and deployed real-time agricultural computer-vision systems for on-device perception and field-video analysis.",
    highlights: [
      "Deployed a containerized ROS 2 crop-classification node on NVIDIA Jetson Nano using MobileNetV3-Small and ONNX Runtime.",
      "Built an RF-DETR and BoT-SORT batch-processing tool that auto-annotated field footage and exported labeled video and CSV reports.",
      "Fine-tuned RF-DETR for agricultural trunk detection on a hand-built custom dataset.",
    ],
    technologies: [
      "Python",
      "ROS 2",
      "NVIDIA Jetson",
      "ONNX Runtime",
      "RF-DETR",
      "BoT-SORT",
    ],
    metrics: [
      { value: "19.4 ms", label: "inference per frame" },
      { value: "95.9%", label: "macro-F1" },
      { value: "0.49", label: "mAP@0.50:0.95" },
      { value: "0.52", label: "AR@100" },
    ],
  },
  {
    title: "Electronics Division Member",
    organization: "GIVI UniBS Motorsport",
    location: "Brescia, Italy",
    period: "Mar 2024 — Mar 2025",
    summary:
      "Developed embedded telemetry and backend systems for motorcycle test sessions.",
    highlights: [
      "Developed ESP32 firmware for real-time acquisition and Wi-Fi transmission of infrared and accelerometer telemetry.",
      "Built a Node.js backend for telemetry ingestion, storage, REST access, and post-session analysis.",
      "Prototyped STM32 acquisition systems to compare sampling stability and power efficiency.",
    ],
    technologies: ["C++", "ESP32", "STM32", "Sensors", "Node.js", "REST API"],
    metrics: [],
  },
];

export const projects: ProjectSummary[] = [
  {
    id: "flight-log-anomaly",
    title: "PX4 Flight Log Anomaly Analyzer",
    summary:
      "An interpretable anomaly-detection system that combines unsupervised ML scoring, rule-based findings, contribution analysis, and interactive PX4 telemetry exploration.",
    technologies: ["Python", "Scikit-learn", "PyTorch", "Streamlit", "PX4"],
    metrics: [
      { value: "0.940", label: "held-out AUC" },
      { value: "55", label: "features per timestep" },
    ],
    githubUrl: "https://github.com/yahiag04/flight-log-anomaly-ml",
  },
  {
    id: "sentinel",
    title: "Sentinel Geopolitical RAG Platform",
    summary:
      "A full-stack intelligence system for live article ingestion, semantic retrieval, source ranking, and grounded answers with citations.",
    technologies: [
      "FastAPI",
      "React",
      "ChromaDB",
      "SentenceTransformers",
      "Redis",
      "PostgreSQL",
      "Docker",
    ],
    metrics: [],
    githubUrl: "https://github.com/yahiag04/Sentinel",
  },
  {
    id: "pneumonia-classifier",
    title: "Pneumonia X-ray Classifier",
    summary:
      "A reproducible computer-vision study comparing a custom CNN with established architectures across internal and external chest X-ray datasets.",
    technologies: ["Python", "PyTorch", "Computer Vision", "FastAPI"],
    metrics: [
      { value: "0.941", label: "ROC-AUC" },
      { value: "94.62%", label: "recall" },
    ],
    githubUrl: "https://github.com/yahiag04/pneumonia-xray-classifier",
  },
];

export const skills = {
  Languages: ["Python", "C++", "C", "JavaScript", "TypeScript", "SQL"],
  "AI / ML": [
    "PyTorch",
    "ONNX Runtime",
    "OpenCV",
    "Scikit-learn",
    "ChromaDB",
    "SentenceTransformers",
  ],
  "Robotics & Edge": ["ROS 2", "NVIDIA Jetson", "ESP32", "STM32"],
  "Backend & Infrastructure": [
    "FastAPI",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Redis",
    "Docker",
    "Supabase",
  ],
} as const;

export const education = [
  {
    institution: "University of Brescia",
    program: "BSc in Computer Engineering",
    period: "Sep 2023 — Oct 2026",
    detail:
      "Coursework includes Machine Learning, Deep Learning, Statistics, Electronics, Software Engineering, and Data Structures and Algorithms.",
  },
  {
    institution: "Universidade da Beira Interior",
    program: "Erasmus+ Blended Intensive Programme",
    period: "Jul 2025",
    detail:
      "From Smart Sensors to Industrial Applications: sensor networks, Industrial IoT, FPGA, PLC, industrial standards, and real-time monitoring.",
  },
] as const;
