import {
  LucideIcon,
  LayoutTemplate,
  Server,
  Terminal,
  Layers,
} from "lucide-react";

export interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  tags: string[];
  techStack: string[];
  role: string;
  links: {
    github?: string;
    demo?: string;
  };
  image: string;
  highlights: string[];
  metrics: string[];
  caseStudy?: {
    problem: string;
    approach: string;
    architecture?: string;
    results: string[];
    learnings: string[];
  };
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface AndroidProject {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  tags: string[];
  accent: string;
  screens: string[];
  links?: {
    repo?: string;
    demo?: string;
  };
  featured?: boolean;
}

type SkillCategory = {
  name: string;
  skills: string[];
  icon: LucideIcon;
};

export const content = {
  hero: {
    name: "Shashank Preetham",
    title: "Java & Backend Software Engineer",
    tagline:
      "I design Java microservices and distributed workflows with Spring Boot, Kafka, Redis, and gRPC. Recent work includes a 10-service ride-hailing platform, race-safe booking flows, and load-tested GPS ingestion.",
    cta: {
      primary: "View flagship work",
      secondary: "Download Resume",
    },
  },
  about: {
    paragraphs: [
      "I’m a Java-focused software engineer. I graduated in June 2026 with a B.E. in Computer Science and Engineering from Saveetha School of Engineering (CGPA 8.5).",
      "At 9X IT Solutions, I migrated Spring Boot APIs from session authentication to stateless JWT and centralized user, moderator, and admin authorization. DTO projections cut admin API payloads by 23% (18.64 to 14.35 KB); a combined 10,000-record JMeter benchmark showed 25% lower average response time (320 to 240 ms) and 20% higher throughput (125 to 150 req/s).",
      "GoOn is my largest distributed-systems project: 10 Spring Boot services coordinate ride offers, driver assignment, live location, and payments through REST, gRPC, Kafka, Redis, and Keycloak. In documented race tests, each ride had one winner across 1,000 concurrent decisions on 20 rides, with zero server errors. I also built OpsPilot-AI and BookMyTicket.",
    ],
    now: "Java backend engineer focused on microservices, system design, and distributed systems, with measured work across GoOn, OpsPilot-AI, and internship APIs.",
  },
  skills: {
    categories: [
      {
        name: "Languages",
        skills: ["Java", "SQL", "JavaScript", "C++"],
        icon: LayoutTemplate,
      },
      {
        name: "Backend & APIs",
        skills: [
          "Spring Boot",
          "Spring Security",
          "JWT / RBAC",
          "OAuth2 / Keycloak",
          "REST APIs",
          "gRPC",
          "JUnit",
          "Mockito",
        ],
        icon: LayoutTemplate,
      },
      {
        name: "Distributed Systems",
        skills: [
          "Apache Kafka",
          "Redis / Redis GEO",
          "MySQL",
          "Firebase",
          "Transactional Outbox",
          "WebSockets / STOMP",
          "System design",
          "Idempotency & concurrency control",
        ],
        icon: Server,
      },
      {
        name: "Cloud & Reliability",
        skills: [
          "AWS",
          "Docker",
          "GitHub Actions",
          "CI/CD",
          "Linux / Bash",
          "JMeter",
          "Postman",
          "Git",
        ],
        icon: Terminal,
      },
      {
        name: "Application Development",
        skills: [
          "React / Vite",
          "Android / Java",
          "Firebase",
        ],
        icon: Layers,
      },
    ] as SkillCategory[],
  },
  projects: [
    {
      id: "goon",
      title: "GoOn — Ride-Hailing Microservices Platform",
      shortDescription:
        "A 10-service ride-hailing backend built around race-safe driver assignment, idempotent booking, recoverable Kafka events, and horizontally scaled GPS ingestion.",
      description:
        "Designed a distributed ride-hailing platform in Java and Spring Boot. Services communicate through REST, gRPC, Kafka, and STOMP WebSockets, with service-owned persistence, Redis GEO for nearby-driver discovery, and Keycloak OAuth2 for service-to-service authentication.",
      tags: ["Java", "Microservices", "Distributed Systems", "System Design"],
      techStack: ["Java", "Spring Boot", "Apache Kafka", "Redis GEO", "MySQL", "gRPC", "STOMP WebSockets", "Keycloak", "Docker", "Spring Cloud Gateway"],
      role: "Backend / Distributed Systems Engineer",
      links: {
        github: "https://github.com/shashank35i/GoOn---Ride-Hailing-Microservices-Platform",
      },
      image: "",
      highlights: [
        "Built 10 services with REST/gRPC/Kafka communication, service-owned data, Redis GEO driver discovery, and Keycloak OAuth2 service authentication.",
        "Prevented competing ride offers from assigning one driver twice using pessimistic row locks in Ride-then-Offer order and a unique driver-assignment constraint.",
        "Across 1,000 concurrent accept/decline calls on 20 rides, tests produced one winner per ride and zero server errors; 10 one-driver/two-ride races produced zero double bookings.",
        "Idempotency keys, a transactional outbox, and a one-active-ride-per-customer database claim made 200 same-key requests create one ride.",
        "After RideService was force-killed mid-load, all 194 acknowledged bookings reached Kafka; replay produced zero duplicate offers.",
        "For GPS ingestion, scaling to three Docker replicas behind Spring Cloud Gateway with parallel Kafka publishing increased JMeter throughput from 219 to 327 req/s (+49%) and reduced p95 from 2,300 to 180 ms (−92%), with 0% errors on one laptop (250 threads, pacing off).",
      ],
      metrics: [
        "1 winner per ride · 1,000 concurrent decisions across 20 rides · 0 server errors",
        "0 double bookings · 10 one-driver/two-ride races",
        "200 same-key requests created 1 ride",
        "GPS JMeter: 219 → 327 req/s (+49%) · 3 replicas · p95 2,300 → 180 ms · 0% errors · one laptop",
      ],
      caseStudy: {
        problem:
          "A ride-hailing flow has to make competing driver offers safe under concurrency while still recovering acknowledged bookings when a service or event consumer fails.",
        approach:
          "I split the platform into 10 services and combined pessimistic locking, a unique assignment constraint, customer-level active-ride claims, idempotency keys, and a transactional outbox. Redis GEO supports nearby-driver lookup; Kafka and STOMP carry asynchronous and live updates.",
        architecture:
          "REST and gRPC service APIs; Kafka event delivery; MySQL service-owned persistence; Redis GEO; Keycloak OAuth2 service identity; Docker replicas behind Spring Cloud Gateway.",
        results: [
          "1,000 concurrent accept/decline calls across 20 rides: one winner per ride and zero server errors.",
          "10 one-driver/two-ride races: zero double bookings.",
          "200 requests with one idempotency key: one ride created.",
          "Force-kill recovery test: all 194 acknowledged bookings reached Kafka; replay created zero duplicate offers.",
          "GPS JMeter test: 219 to 327 req/s (+49%), p95 2,300 to 180 ms (−92%), and 0% errors scaling from one to three Docker replicas on one laptop (250 threads, pacing off, parallel publish).",
        ],
        learnings: [
          "A lock order and a database uniqueness constraint make concurrency safety explicit rather than timing-dependent.",
          "An outbox plus idempotency lets the system recover without duplicating acknowledged work.",
        ],
      },
    },
    {
      id: "dentraos",
      title: "DentraOS",
      shortDescription:
        "Multi-role dental clinic platform with appointments, treatment cases, billing, inventory, and agent-assisted operations.",
      description:
        "Built a production-style healthcare workflow system with Admin, Doctor, and Patient portals. Designed schema-aligned backend modules, protected role routing, and integrated agent-like workflows for notifications, events, and clinic operations.",
      tags: ["Full Stack", "Healthcare", "System Design"],
      techStack: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "MySQL",
        "Docker",
        "Railway",
      ],
      role: "Full-Stack Developer",
      links: {
        github: "https://github.com/shashank35i/DentraOS",
        demo: "https://dentraos.pages.dev/",
      },
      image: "/projects/dentraos-demo.gif",
      highlights: [
        "Implemented multi-role authorization and protected route composition for Admin/Doctor/Patient journeys.",
        "Aligned backend APIs and SQL schema to support appointments, cases, billing, and inventory workflows.",
        "Added operational modules for notifications, event queues, clinic settings, and audit-friendly flows.",
        "Deployed cloud-ready stack and resolved CORS, SMTP, DB connectivity, and environment parity issues.",
      ],
      metrics: [
        "3 role-specific portals",
        "25+ core relational tables",
        "End-to-end deployed on cloud",
      ],
      caseStudy: {
        problem:
          "Manual clinic operations create fragmented patient data, scheduling friction, and weak visibility across teams.",
        approach:
          "I designed a single full-stack platform with a normalized schema, modular APIs, role-scoped UI layouts, and event-based utility modules to centralize clinical operations.",
        results: [
          "Unified appointment-to-billing lifecycle",
          "Role-safe workflows across all portals",
          "Cloud deployment with reproducible setup",
        ],
        learnings: [
          "Schema/API parity is the highest leverage area in full-stack systems.",
          "Operational reliability depends on environment discipline and observability hooks.",
        ],
      },
    },
    {
      id: "opspilot-ai",
      title: "OpsPilot AI",
      shortDescription:
        "Production-grade incident command system with secure Spring APIs, real-time operations, and reliable event delivery.",
      description:
        "Engineered an incident response platform around Spring Boot, Kafka, Redis, and MySQL, with transactional event delivery, role-aware security, real-time updates, and measured load performance.",
      tags: ["Java", "Distributed Systems", "Operations"],
      techStack: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "Apache Kafka",
        "Redis",
        "MySQL",
        "Gemini",
        "WebSockets/STOMP",
        "AWS",
        "Docker",
        "GitHub Actions",
      ],
      role: "Backend / Full-Stack Engineer",
      links: {
        github: "https://github.com/shashank35i/OpsPilot-AI",
        demo: "https://d231036zukeq44.cloudfront.net",
      },
      image: "/projects/opspilot-demo.gif",
      highlights: [
        "Designed 23 secure REST endpoints for incident, ownership, SLA, and analytics workflows.",
        "Built an at-least-once Kafka pipeline with transactional outbox, retries, DLT, and deduplication.",
        "Redis cache-aside reduced repeated MySQL reads by 87% (2,301 to 301) and average dashboard latency by 82% (142 to 26 ms) over 100 sequential requests.",
        "Gemini flags incident-severity mismatches for human review and generates incident summaries and troubleshooting recommendations.",
        "Validated behavior with 43 JUnit/Mockito tests and a 15,000-request load run.",
      ],
      metrics: [
        "288 req/s · 15,000 dashboard requests · 50 concurrent clients · zero failures",
        "87% fewer repeated MySQL reads (2,301 → 301) · 100 sequential requests",
        "82% lower average dashboard latency (142 → 26 ms) · 100 sequential requests",
        "43 automated tests",
      ],
      caseStudy: {
        problem:
          "Incident teams need a single command surface for triage, ownership, and SLA visibility, but data and actions are often fragmented.",
        approach:
          "I built a role-aware incident platform with clean domain models, optimized fetch/caching strategy, and an enterprise dashboard UX for high-signal workflows.",
        results: [
          "Single workspace for triage-to-resolution",
          "Improved perceived performance with layered caching",
          "Cloud deploy path ready for recruiter demos",
        ],
        learnings: [
          "Cache strategy is as important as raw query performance for UI responsiveness.",
          "Developer-facing health endpoints speed up deployment debugging significantly.",
        ],
      },
    },
    
  ],
  androidProjects: [
    {
      id: "bookmyticket",
      title: "BookMyTicket",
      category: "Flagship Android System",
      description: "Ticketing and parking validation for three roles, with paid bookings, one-time QR entry, and OCR-assisted plate verification.",
      highlights: [
        "Tourist, Place Admin, and Parking Admin role-specific workflows",
        "Razorpay payments with one-time QR validation",
        "Idempotent Cloud Functions and Firebase transactions",
        "ML Kit OCR reached 93.0% exact match across 500 labeled plate images",
      ],
      tags: ["ANDROID", "JAVA", "FIREBASE", "RAZORPAY", "ML KIT OCR"],
      accent: "#b7791f",
      screens: [],
      links: { repo: "https://github.com/shashank35i/BookMyTicket" },
      featured: true,
    },
    {
      id: "criticall",
      title: "CritiCall",
      category: "Mobile App",
      description:
        "Multi-role healthcare platform for appointments, consultations, and pharmacy workflows.",
      highlights: [
        "Role-based journeys for Patient, Doctor, Pharmacist, and Admin",
        "Appointment lifecycle with payments, status updates, and consult links",
        "Pharmacy inventory + prescription handling with notifications",
      ],
      tags: ["ANDROID", "KOTLIN", "PHP", "MYSQL", "RAZORPAY"],
      accent: "#0f7f5c",
      screens: [
        "/projects/android/criticall-1.jpeg",
        "/projects/android/criticall-2.jpeg",
        "/projects/android/criticall-3.jpeg",
      ],
      links: {
        repo: "https://github.com/shashank35i/criticall",
      },
      featured: true,
    },
    {
      id: "docnest",
      title: "DocNest",
      category: "Mobile App",
      description:
        "Local-first document vault with OCR, reminders, and secure sharing.",
      highlights: [
        "Scan/import docs with on-device OCR and category organization",
        "Expiry, warranty, and bill reminders with filters",
        "PIN/biometric lock, auto-lock, and screenshot protection",
      ],
      tags: ["ANDROID", "KOTLIN", "OCR", "CAMERAX", "MATERIAL 3"],
      accent: "#1a6eea",
      screens: [
        "/projects/android/docnest-1.jpeg",
        "/projects/android/docnest-2.jpeg",
        "/projects/android/docnest-3.jpeg",
      ],
      links: {
        repo: "https://github.com/shashank35i/docnest-android",
      },
    },
    {
      id: "signalfence",
      title: "SignalFence AI",
      category: "Mobile App",
      description:
        "Privacy-first SMS firewall with on-device AI scoring and quarantine.",
      highlights: [
        "Default SMS app with real-time spam/phishing detection",
        "On-device XGBoost + heuristics, no cloud data sharing",
        "Clean Inbox/Blocked separation with feedback loops",
      ],
      tags: ["ANDROID", "KOTLIN", "ONNX", "XGBOOST", "SQLITE"],
      accent: "#2457d6",
      screens: [
        "/projects/android/signalfence-1.jpeg",
        "/projects/android/signalfence-2.jpeg",
        "/projects/android/signalfence-3.jpeg",
      ],
      links: {
        repo: "https://github.com/shashank35i/signalfence-ai-android",
      },
    },
    {
      id: "farmledger",
      title: "FarmLedger",
      category: "Mobile App",
      description:
        "QR-first traceability app for farm-to-shelf custody tracking.",
      highlights: [
        "Role-based flows for Farmer, Distributor, Retailer, Consumer",
        "QR scan + verification with tamper-evident hash trail",
        "Custody handoff tracking with timestamps and location",
      ],
      tags: ["ANDROID", "KOTLIN", "PHP", "HARDHAT", "QR"],
      accent: "#0ea34a",
      screens: [
        "/projects/android/farmledger-1.jpeg",
        "/projects/android/farmledger-2.jpeg",
        "/projects/android/farmledger-3.jpeg",
      ],
      links: {
        repo: "https://github.com/shashank35i/FarmLedger",
      },
    },
    {
      id: "harborfresh",
      title: "HarborFresh",
      category: "Mobile App",
      description:
        "Multi-role seafood commerce app with onboarding, ordering, and tracking.",
      highlights: [
        "Customer, Seller, Admin flows with KYC onboarding",
        "Catalog, cart, checkout, and delivery slot management",
        "Real-time order tracking and fulfillment updates",
      ],
      tags: ["ANDROID", "KOTLIN", "RETROFIT", "RAZORPAY", "MAPS"],
      accent: "#118ab2",
      screens: [
        "/projects/android/harborfresh-1.jpeg",
        "/projects/android/harborfresh-2.jpeg",
        "/projects/android/harborfresh-3.jpeg",
      ],
      links: {
        repo: "https://github.com/shashank35i/harborfresh-android",
      },
    },
    {
      id: "nourishnest",
      title: "NourishNest",
      category: "Mobile App",
      description:
        "Baby meal planner with recipes, grocery lists, and feeding guidance.",
      highlights: [
        "Child profile onboarding with age and allergy filters",
        "Daily meal plans with recipe details and nutrition tips",
        "Auto-generated grocery lists and offline recipe cache",
      ],
      tags: ["ANDROID", "JAVA", "FIREBASE", "MATERIAL 3", "LOTTIE"],
      accent: "#f06b4f",
      screens: [
        "/projects/android/nourishnest-1.jpeg",
        "/projects/android/nourishnest-2.jpeg",
        "/projects/android/nourishnest-3.jpeg",
      ],
      links: {
        repo: "https://github.com/shashank35i/nourishnest-android",
      },
    },
    {
      id: "pulsegrid",
      title: "PulseGrid",
      category: "Mobile App",
      description:
        "Multi-role healthcare app with real-time clinical workflows.",
      highlights: [
        "Role-based flows for Admin, Doctor, Lab Tech, Patient",
        "Firebase RTDB sync for assignments, alerts, and status",
        "Payments + AI utilities with secure data handling",
      ],
      tags: ["ANDROID", "FIREBASE", "TFLITE", "RAZORPAY", "FCM"],
      accent: "#7a5cff",
      screens: [
        "/projects/android/pulsegrid-1.jpeg",
        "/projects/android/pulsegrid-2.jpeg",
        "/projects/android/pulsegrid-3.jpeg",
      ],
      links: {
        repo: "https://github.com/shashank35i/pulsegrid-android",
      },
    },
    {
      id: "routepulse",
      title: "RoutePulse",
      category: "Mobile App",
      description:
        "Traffic intelligence app with live routing and fuel discovery.",
      highlights: [
        "Live maps with route alternatives and delay summaries",
        "Nearby fuel discovery and alerts feed",
        "Firebase identity + profile with cached routes",
      ],
      tags: ["ANDROID", "JAVA", "MAPS API", "FIREBASE", "DIRECTIONS"],
      accent: "#f59e0b",
      screens: [
        "/projects/android/routepulse-1.jpeg",
        "/projects/android/routepulse-2.jpeg",
        "/projects/android/routepulse-3.jpeg",
      ],
      links: {
        repo: "https://github.com/shashank35i/routepulse-android",
      },
    },
  ],
  experience: [
    {
      id: "exp-1",
      company: "9X IT Solutions",
      role: "Software Engineer Intern",
      period: "Oct 2025 - Mar 2026",
      description: [
        "Migrated Spring Boot REST APIs from session-based authentication to stateless JWT with protected-request token validation.",
        "Centralized user, moderator, and admin RBAC in Spring Security authorization rules across three controllers, replacing duplicated controller-level access checks.",
        "Replaced full-entity queries with DTO projections on dashboard endpoints, reducing API response payload size by 23% (18.64 to 14.35 KB).",
        "Added server-side pagination (Pageable) to the admin user list API; a combined 10,000-record JMeter benchmark reduced average response time by 25% (320 to 240 ms) and increased throughput by 20% (125 to 150 requests/s).",
      ],
      skills: ["Java", "Spring Boot", "Spring Security", "JWT", "RBAC", "MySQL", "JMeter"],
    },
  ],
  education: [
    {
      id: "edu-1",
      degree: "B.E. in Computer Science and Engineering",
      school: "Saveetha School of Engineering · Chennai",
      period: "Graduated June 2026",
      details: [
        "CGPA: 8.5 / 10",
      ],
    },
    {
      id: "edu-2",
      degree: "Intermediate (MPC)",
      school: "Krishnaveni Junior College · Kothagudem",
      period: "May 2022",
      details: [
        "CGPA: 9.4 / 10",
      ],
    },
  ],
  recognition: {
    certifications: [
      {
        title: "Oracle Certified Professional, Java SE 17 Developer (1Z0-829)",
        issuer: "Oracle",
        url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=78B30B82628258B884E8C13041AD0EF603C872322708222C04E1A11355B843CF",
      },
      {
        title: "AWS Certified Cloud Practitioner",
        issuer: "Amazon Web Services",
        url: "https://www.credly.com/badges/8ee6a070-384f-49de-8ad0-ae9eff94f60d/public_url",
      },
    ],
    hackathons: [
      {
        title: "Adobe India Hackathon",
        award: "Finalist",
        summary:
          "Finalist in the Adobe India Hackathon.",
      },
      {
        title: "YuKeSong2025",
        award: "Winner",
        year: "2025",
        summary: "Won YuKeSong2025 for applied engineering and product execution.",
        url: "https://drive.google.com/file/d/1NvlboR7oCccHU48Fu5SXeq5ftVamBuJn/view?usp=drive_link",
      },
      {
        title: "LeetCode Knight",
        award: "Knight (1915) · Weekly Contest 519: rank 272 of 41,784 (top 0.7%)",
        year: "2026",
        summary: "Contest result, global ranking.",
        url: "https://leetcode.com/contest/weekly-contest-519/ranking/?region=global_v2",
      },
    ],
  },
  contact: {
    email: "shashankpendyala3549@gmail.com",
    phone: "+91 9866628716",
    socials: {
      github: "https://github.com/shashank35i",
      linkedin: "https://www.linkedin.com/in/shashank35i/",
      leetcode: "https://leetcode.com/u/shashank35i/",
    },
  },
};
