export const identity = {
  name: "Shahzaib Shams",
  role: "Senior Full-Stack Engineer",
  location: "Karachi, Pakistan",
  experience: "6+ years",
  availability:
    "Open to senior full-stack and creative-tech collaborations.",
  positioning:
    "Engineering scalable web applications, interactive 3D experiences, and resilient backend architectures.",
  bio: "Results-driven Senior Full-Stack Developer with 6+ years of experience designing, developing, and deploying scalable web applications. Experienced in JavaScript, TypeScript, Python, Java, PHP, C++, C#, SQL, HTML, and CSS, with expertise in React, Next.js, Three.js, Node.js, Spring Boot, and modern backend technologies. Based in Karachi, Pakistan, with experience across enterprise applications, CRM portals, eCommerce platforms, and interactive 3D showcases. Has led cross-functional Agile teams, mentored 100+ developers, and achieved up to an 80% reduction in SPA page load times. Educational background includes an Advanced Diploma in Software Engineering from Aptech Learning and an M.A. in Economics from Shah Abdul Latif University.",
  philosophy:
    "Scalable system architecture meets interactive craft — delivering high-performance software from 3D frontends to enterprise backends.",
  highlightStats: [
    { value: "6+", label: "Years building production software" },
    { value: "100+", label: "Developers mentored" },
    { value: "80%", label: "Reduction in SPA page load times" },
  ],
  coreAreas: [
    "Polyglot full-stack development",
    "Interactive experiences and motion design",
    "Engineering leadership and mentorship",
    "Multi-tenant SaaS architecture",
    "REST, GraphQL, and gRPC API development",
    "Cloud deployments and CI/CD automation",
    "System architecture and database engineering",
  ],
};

export const contact = {
  email: "shahzaib.jokhio16@gmail.com",
  phone: "+92 302-2034133",
  phoneHref: "tel:+923022034133",
  location: "Karachi, Pakistan",
  linkedin: "https://www.linkedin.com/in/shahzaib-shams-9150b7269",
  linkedinHandle: "/in/shahzaib-shams-9150b7269",
};

export type SkillCategory = {
  id: string;
  index: string;
  name: string;
  short: string;
  tagline: string;
  color: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    index: "01",
    name: "Frontend Development",
    short: "Frontend",
    tagline: "Interfaces with motion, depth, and precise interaction.",
    color: "#ff5c1a",
    skills: [
      "React.js and Next.js",
      "Three.js, WebGL, GLSL",
      "GSAP and ScrollTrigger",
      "Framer Motion and Lenis",
      "Tailwind CSS and modern CSS",
      "Vue.js, Angular, and Svelte",
    ],
  },
  {
    id: "backend",
    index: "02",
    name: "Backend Development",
    short: "Backend",
    tagline: "Resilient services and platforms engineered for scale.",
    color: "#4463ff",
    skills: [
      "ASP.NET Core and .NET",
      "Java and Spring Boot",
      "Python: Django, Flask, FastAPI",
      "Node.js, Express, and NestJS",
      "Go and Rust",
      "PHP and Laravel",
      "RESTful, GraphQL, and gRPC APIs",
    ],
  },
  {
    id: "languages",
    index: "03",
    name: "Programming Languages",
    short: "Languages",
    tagline: "A polyglot toolkit chosen to fit the problem.",
    color: "#6fb52f",
    skills: [
      "TypeScript and JavaScript",
      "C# and .NET",
      "Java",
      "Python",
      "Go and Rust",
      "PHP",
      "C and C++",
      "SQL and GLSL",
    ],
  },
  {
    id: "frameworks",
    index: "04",
    name: "Frameworks and Libraries",
    short: "Frameworks",
    tagline: "Proven foundations for full-stack and real-time work.",
    color: "#ff4f9a",
    skills: [
      "Next.js and React",
      "ASP.NET Core",
      "Spring Boot",
      "Django, Flask, and FastAPI",
      "NestJS and Express",
      "Three.js, React Three Fiber, and GSAP",
      "Vue, Nuxt, Angular, and Laravel",
    ],
  },
  {
    id: "databases",
    index: "05",
    name: "Databases",
    short: "Databases",
    tagline: "Data models, caching, and persistence that hold up.",
    color: "#1f9e63",
    skills: [
      "PostgreSQL and MySQL",
      "SQL Server",
      "MongoDB",
      "Redis and caching",
      "Prisma, Entity Framework Core, and Hibernate",
    ],
  },
  {
    id: "tools",
    index: "06",
    name: "Tools and Platforms",
    short: "Tools",
    tagline: "Delivery infrastructure from commit to production.",
    color: "#2b9fd8",
    skills: [
      "Docker and Kubernetes",
      "AWS, Azure, and Google Cloud",
      "Git and GitHub Actions",
      "CI/CD",
      "Vercel, Cloudflare, and Linux",
    ],
  },
  {
    id: "other",
    index: "07",
    name: "Other Skills",
    short: "Practice",
    tagline: "Engineering discipline, quality, and team craft.",
    color: "#d99a00",
    skills: [
      "OOP, SOLID, and design patterns",
      "Unit, integration, and E2E testing",
      "Agile and Scrum",
      "Technical mentorship",
      "WCAG accessibility",
      "Web Vitals",
    ],
  },
];

export type Project = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  technologies: string[];
  description: string;
  problem: string;
  role: string;
  link: string;
  visual:
    | { kind: "image"; src: string; alt: string; width: number; height: number }
    | { kind: "diagram"; variant: "pipeline" | "rubric" };
  layout: "feature" | "card";
  accent: string;
};

export const projects: Project[] = [
  {
    id: "hypercar",
    number: "01",
    title: "HyperCar: Interactive 3D Automotive Experience",
    shortTitle: "HyperCar",
    technologies: ["React", "TypeScript", "Three.js", "GSAP"],
    description:
      "Designed and developed an immersive, high-end automotive website featuring cinematic visuals, interactive 3D car experiences, smooth scroll-driven animations, and premium storytelling.",
    problem:
      "Standard automotive showcases lack interactive depth and fail to convey the craftsmanship and dynamism of high-performance vehicles on the web.",
    role: "Full-Stack & Creative Developer",
    link: "https://hypercar-six.vercel.app/",
    visual: {
      kind: "image",
      src: "/projects/hypercar.jpg",
      alt: "HyperCar website showing a 3D Ferrari 488 GT3 on a dark editorial stage.",
      width: 1440,
      height: 900,
    },
    layout: "feature",
    accent: "#ff5c1a",
  },
  {
    id: "apple-showcase",
    number: "02",
    title: "Apple Showcase",
    shortTitle: "Apple Showcase",
    technologies: ["Next.js", "Three.js", "GSAP"],
    description:
      "Developed a premium Apple-inspired product showcase featuring immersive visuals, interactive product presentations, smooth animations, and scroll-driven storytelling. Focused on pixel-perfect UI, responsive layouts, and engaging interactions.",
    problem:
      "Recreating flagship hardware launch storytelling on the web requires tight synchronization between 3D models, scroll physics, and responsive typography.",
    role: "Frontend & Creative Developer",
    link: "https://apple-showcase-six.vercel.app/",
    visual: {
      kind: "image",
      src: "/projects/apple-showcase.jpg",
      alt: "Apple Showcase website with a dark spatial product stage and oversized editorial type.",
      width: 1440,
      height: 900,
    },
    layout: "feature",
    accent: "#ffd23f",
  },
  {
    id: "integrity-poolscapes",
    number: "03",
    title: "Integrity Poolscapes",
    shortTitle: "Integrity Poolscapes",
    technologies: ["WordPress", "Elementor", "Stripe", "PayPal"],
    description:
      "Designed and delivered a responsive, conversion-focused business website and service portal built on WordPress and Elementor, complete with integrated Stripe and PayPal payment workflows.",
    problem:
      "Service-based businesses need a fast, SEO-friendly web presence that showcases their portfolio while supporting seamless online payments.",
    role: "Full-Stack WordPress Developer",
    link: "https://integritypoolscapes.com/",
    visual: {
      kind: "image",
      src: "/projects/integrity-poolscapes.jpg",
      alt: "Integrity Poolscapes website with a deep blue header and estimate request form.",
      width: 1440,
      height: 900,
    },
    layout: "card",
    accent: "#0d6b8a",
  },
  {
    id: "autocv",
    number: "04",
    title: "AutoCV: AI-Powered ATS-Friendly CV Builder",
    shortTitle: "AutoCV",
    technologies: ["Next.js", "React", "TypeScript", "AI"],
    description:
      "Developed an AI-powered CV builder that helps users create professional, ATS-friendly resumes with customizable templates and structured content. Focused on simplifying resume creation, improving readability, and generating job-ready CVs through an intuitive, responsive user interface.",
    problem:
      "Job seekers struggle to format resumes that pass Applicant Tracking Systems while maintaining clean, readable visual hierarchy.",
    role: "Full-Stack Developer",
    link: "https://ats-cv-builder-kappa.vercel.app/",
    visual: {
      kind: "image",
      src: "/projects/autocv.jpg",
      alt: "AutoCV web application showing CV versions and ATS-ready architectural templates.",
      width: 1440,
      height: 900,
    },
    layout: "card",
    accent: "#4463ff",
  },
  {
    id: "docuflow",
    number: "05",
    title: "DocuFlow: Intelligent Document & Invoice Processing Pipeline",
    shortTitle: "DocuFlow",
    technologies: ["Python 3.11", "FastAPI", "Pydantic v2"],
    description:
      "Engineered an intelligent document and invoice processing pipeline using Python 3.11, FastAPI, and Pydantic v2 to automate structured data extraction, validation, and downstream workflow integration.",
    problem:
      "Manual invoice and document processing is slow, error-prone, and difficult to scale across high-volume operational pipelines.",
    role: "Backend & AI Pipeline Engineer",
    link: "https://shahzaib-shams2023.github.io/",
    visual: { kind: "diagram", variant: "pipeline" },
    layout: "card",
    accent: "#6fb52f",
  },
  {
    id: "talentmatch",
    number: "06",
    title: "TalentMatch AI: Resume Screening & Rubric Evaluation Platform",
    shortTitle: "TalentMatch AI",
    technologies: ["Python 3.11", "FastAPI", "Pydantic v2"],
    description:
      "Developed an AI-driven resume screening and rubric evaluation platform powered by Python 3.11, FastAPI, and Pydantic v2, enabling structured candidate assessment against role-specific criteria.",
    problem:
      "High-volume recruiting teams need consistent, auditable, and fast candidate screening against structured hiring rubrics.",
    role: "Backend & AI Systems Developer",
    link: "https://shahzaib-shams2023.github.io/",
    visual: { kind: "diagram", variant: "rubric" },
    layout: "card",
    accent: "#ff4f9a",
  },
];

export type ClientWebsiteCategory =
  | "Business & Corporate"
  | "eCommerce & Retail"
  | "Healthcare & Wellness";

export type ClientWebsite = {
  id: string;
  name: string;
  category: ClientWebsiteCategory;
  description: string;
  technologies: string[];
  imageUrl: string;
  liveUrl: string;
};

export const clientWebsites: ClientWebsite[] = [
  {
    id: "site-seanbryancreative-com",
    name: "Sean Bryan Creative",
    category: "Business & Corporate",
    description:
      "Creative director and brand storytelling portfolio showcasing commercial work, visual identity, and client impact.",
    technologies: ["WordPress", "Elementor"],
    imageUrl: "/projects/sites/seanbryancreative-com.jpg",
    liveUrl: "https://seanbryancreative.com/",
  },
  {
    id: "site-anybye-h20-com",
    name: "ANY by E-H2O | Beauty & Personal Styling",
    category: "eCommerce & Retail",
    description:
      "Personalized beauty, hair enhancement, scalp spa, and wardrobe styling brand with WooCommerce booking and storefront.",
    technologies: ["WordPress", "Elementor", "WooCommerce"],
    imageUrl: "/projects/sites/anybye-h20-com.jpg",
    liveUrl: "https://anybye-h20.com/",
  },
  {
    id: "site-demowebdesign-live--bob",
    name: "Robert Barreca — Dumbells Inc.",
    category: "Healthcare & Wellness",
    description:
      "Personal fitness and wellness coaching platform with training programs, client results, FAQ, and online onboarding.",
    technologies: ["WordPress", "Elementor", "WooCommerce"],
    imageUrl: "/projects/sites/demowebdesign-live--bob.jpg",
    liveUrl: "https://demowebdesign.live/bob/",
  },
  {
    id: "site-demowebdesign-live--robert-doran",
    name: "Robert Doran — Medicare Advisory",
    category: "Business & Corporate",
    description:
      "Medicare consultation and advisory site explaining coverage options, guided enrollment steps, and lead capture.",
    technologies: ["WordPress", "Elementor", "WooCommerce"],
    imageUrl: "/projects/sites/demowebdesign-live--robert-doran.jpg",
    liveUrl: "https://demowebdesign.live/robert-doran/",
  },
  {
    id: "site-drjohnwshoward-com",
    name: "Dr. John W.S. Howard — Author & Wellness",
    category: "Healthcare & Wellness",
    description:
      "Mental and spiritual wellness platform featuring youth advocacy, publications, events, and multimedia galleries.",
    technologies: ["WordPress", "Elementor", "WooCommerce"],
    imageUrl: "/projects/sites/drjohnwshoward-com.jpg",
    liveUrl: "https://drjohnwshoward.com/",
  },
  {
    id: "site-earthh20corporation-com",
    name: "Earth H2O Corporation",
    category: "Business & Corporate",
    description:
      "Corporate ecosystem hub uniting strategy-driven brands with multi-step client intake forms and brand directory.",
    technologies: ["WordPress", "Elementor", "WooCommerce"],
    imageUrl: "/projects/sites/earthh20corporation-com.jpg",
    liveUrl: "https://earthh20corporation.com/",
  },
  {
    id: "site-eh20-fen-com",
    name: "Fractional Executive Network (EH20 FEN)",
    category: "Business & Corporate",
    description:
      "Executive talent network connecting organizations with fractional leaders through tailored client and executive workflows.",
    technologies: ["WordPress", "Elementor", "WooCommerce"],
    imageUrl: "/projects/sites/eh20-fen-com.jpg",
    liveUrl: "https://eh20-fen.com/",
  },
  {
    id: "site-eh20-mca-com",
    name: "Modern Career Architecture (EH20 MCA)",
    category: "Business & Corporate",
    description:
      "Career strategy and executive coaching platform featuring service packages and client intake onboarding.",
    technologies: ["WordPress", "Elementor", "WooCommerce"],
    imageUrl: "/projects/sites/eh20-mca-com.jpg",
    liveUrl: "https://eh20-mca.com/",
  },
  {
    id: "site-eh20-productions-com",
    name: "Earth H2O Productions",
    category: "Business & Corporate",
    description:
      "Media and event production website showcasing creative production services, events, and careers.",
    technologies: ["WordPress", "Elementor", "WooCommerce"],
    imageUrl: "/projects/sites/eh20-productions-com.jpg",
    liveUrl: "https://eh20-productions.com/",
  },
  {
    id: "site-kwaku-rediscovered-com",
    name: "Kwaku-Rediscovered — Executive Insights",
    category: "Business & Corporate",
    description:
      "Leadership and decision-intelligence website delivering insights that help leaders see beyond raw data.",
    technologies: ["WordPress", "Elementor"],
    imageUrl: "/projects/sites/kwaku-rediscovered-com.jpg",
    liveUrl: "https://kwaku-rediscovered.com/",
  },
  {
    id: "site-mazizcpa-com",
    name: "M Aziz CPA — Accounting & Advisory",
    category: "Business & Corporate",
    description:
      "CPA firm website offering one-on-one financial consultations, tax & audit services, and client resources.",
    technologies: ["WordPress", "Elementor"],
    imageUrl: "/projects/sites/mazizcpa-com.jpg",
    liveUrl: "https://mazizcpa.com/",
  },
  {
    id: "site-roadreadydetailers-com",
    name: "Road Ready Detailers",
    category: "Business & Corporate",
    description:
      "Professional automotive detailing service website showcasing packages, work gallery, and appointment bookings.",
    technologies: ["WordPress", "Elementor"],
    imageUrl: "/projects/sites/roadreadydetailers-com.jpg",
    liveUrl: "https://www.roadreadydetailers.com/",
  },
  {
    id: "site-demowebdesign-live--jddemore",
    name: "JD Demore — Business & Storefront",
    category: "eCommerce & Retail",
    description:
      "Commercial business and product storefront built with WordPress, Elementor, and WooCommerce.",
    technologies: ["WordPress", "Elementor", "WooCommerce"],
    imageUrl: "/projects/sites/demowebdesign-live--jddemore.jpg",
    liveUrl: "https://demowebdesign.live/jddemore/",
  },
  {
    id: "site-jddwellness-com",
    name: "JDD Wellness",
    category: "Healthcare & Wellness",
    description:
      "Health and wellness eCommerce platform featuring product catalog, bundles, interactive quiz, education hub, and Stripe.",
    technologies: ["WordPress", "Elementor", "WooCommerce", "Stripe"],
    imageUrl: "/projects/sites/jddwellness-com.jpg",
    liveUrl: "https://jddwellness.com/",
  },
  {
    id: "site-prellatech-com",
    name: "Prella Technologies",
    category: "Business & Corporate",
    description:
      "Industrial B2B showcase for Italian heavy-load carts, electric tuggers, and lithium battery systems across North America.",
    technologies: ["WordPress", "Elementor"],
    imageUrl: "/projects/sites/prellatech-com.jpg",
    liveUrl: "https://prellatech.com/",
  },
  {
    id: "site-tylerlegalaid-com",
    name: "Tyler Legal Aid",
    category: "Business & Corporate",
    description:
      "Legal services website highlighting practice areas, attorney overview, and client consultation scheduling.",
    technologies: ["WordPress", "Elementor"],
    imageUrl: "/projects/sites/tylerlegalaid-com.jpg",
    liveUrl: "https://tylerlegalaid.com/",
  },
  {
    id: "site-deadreckoningscorp-com",
    name: "Dead Reckoning Corp — Strategic Consultation",
    category: "Business & Corporate",
    description:
      "Elite strategic and defense consultation website with consultation booking, WooCommerce, and Stripe payments.",
    technologies: ["WordPress", "Elementor", "WooCommerce", "Stripe"],
    imageUrl: "/projects/sites/deadreckoningscorp-com.jpg",
    liveUrl: "https://deadreckoningscorp.com/",
  },
  {
    id: "site-romatherapeuticservices-com",
    name: "Roma Therapeutic Services",
    category: "Healthcare & Wellness",
    description:
      "Mental health and therapeutic services website focused on mindful accountability, care programs, and client intake.",
    technologies: ["WordPress", "Elementor", "WooCommerce"],
    imageUrl: "/projects/sites/romatherapeuticservices-com.jpg",
    liveUrl: "https://romatherapeuticservices.com/",
  },
  {
    id: "site-1source-cabinets-com",
    name: "1 Source Cabinets LLC",
    category: "eCommerce & Retail",
    description:
      "Online kitchen cabinet retailer offering RTA and assembled cabinets with catalog browsing and dealer inquiries.",
    technologies: ["Custom Web", "Responsive UI"],
    imageUrl: "/projects/sites/1source-cabinets-com.jpg",
    liveUrl: "https://www.1source-cabinets.com/",
  },
  {
    id: "site-demowebdesign-live--martinoforpresident",
    name: "Martino For President 2028",
    category: "Business & Corporate",
    description:
      "Campaign platform featuring candidate vision, supporter engagement, and Stripe-integrated contribution workflows.",
    technologies: ["WordPress", "Elementor", "WooCommerce", "Stripe"],
    imageUrl: "/projects/sites/demowebdesign-live--martinoforpresident.jpg",
    liveUrl: "https://demowebdesign.live/martinoforpresident/",
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  responsibilities?: string[];
  tech?: string[];
};

export const experiences: Experience[] = [
  {
    company: "Genone Technologies",
    role: "Senior Full-Stack Developer",
    period: "2024 – Present",
    location: "Karachi, Pakistan",
    responsibilities: [
      "Architected and deployed scalable full-stack applications using React, Next.js, Node.js, Java, Spring Boot, Python, Django, PHP, and ASP.NET, supporting thousands of daily users.",
      "Developed secure RESTful and GraphQL APIs using Java, C#, Python, PHP, and Node.js, improving system integration and data performance.",
      "Optimized SPA performance using React, TypeScript, JavaScript, HTML5, CSS3, and modern frontend techniques, reducing page load times by up to 80%.",
      "Built backend services and database solutions using ASP.NET Core, Spring Boot, Django, SQL, and MySQL, ensuring reliability and scalability.",
      "Managed end-to-end SDLC in Agile environments, collaborating with cross-functional remote teams to deliver quality software on schedule.",
    ],
    tech: [
      "React",
      "Next.js",
      "Node.js",
      "Spring Boot",
      "Django",
      "ASP.NET Core",
    ],
  },
  {
    company: "Aptech Learning",
    role: "Senior Faculty",
    period: "2021 – 2024",
    location: "Karachi, Pakistan",
    responsibilities: [
      "Led cross-functional teams in developing production-ready CRUD modules, authentication systems, and REST/GraphQL APIs using React, Node.js, Java, Spring Boot, Python, Django, and ASP.NET Core.",
      "Mentored and trained 100+ developers in JavaScript, TypeScript, Python, Java, C#, PHP, React, and modern backend frameworks, promoting clean code and best practices.",
      "Conducted comprehensive code reviews, enforced coding standards, and improved code quality, maintainability, security, and functional accuracy across projects.",
      "Analyzed technical requirements, estimated project timelines, and coordinated development tasks to ensure on-time delivery within product release schedules.",
    ],
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Spring Boot",
      "Django",
      "ASP.NET Core",
    ],
  },
  {
    company: "Invinci LT. Solutions",
    role: "Full-Stack Developer",
    period: "2022 – 2023",
    location: "Karachi, Pakistan",
    responsibilities: [
      "Developed responsive, SEO-friendly websites and eCommerce platforms using PHP, Laravel, WordPress, Shopify, Magento, and other CMS technologies.",
      "Built custom WordPress themes, plugins, Laravel applications, and Shopify storefronts with secure backend functionality and seamless third-party API integrations.",
      "Optimized website performance, mobile responsiveness, SEO, and eCommerce functionality to improve user experience and conversion potential.",
      "Collaborated with design and product teams to deliver pixel-perfect websites, custom CMS solutions, and scalable eCommerce experiences while maintaining clean coding standards.",
    ],
    tech: ["PHP", "Laravel", "WordPress", "Shopify", "Magento", "SEO"],
  },
  {
    company: "Squad Cloud",
    role: "Full-Stack Developer",
    period: "2020 – 2022",
    location: "Karachi, Pakistan",
    responsibilities: [
      "Engineered scalable CRM systems, business portals, and enterprise applications using PHP, Laravel, WordPress, React, Node.js, Java, Spring Boot, Python, Django, and ASP.NET Core.",
      "Designed, managed, and optimized SQL and NoSQL databases, including MySQL, PostgreSQL, MongoDB, and SQL Server, ensuring performance and scalability.",
      "Developed and integrated RESTful and GraphQL APIs, payment gateways, third-party services, and automated data synchronization across platforms.",
      "Implemented CI/CD pipelines, Git-based version control, Docker, and cloud deployment workflows to streamline development, testing, and production releases.",
    ],
    tech: ["Laravel", "React", "Spring Boot", "PostgreSQL", "MongoDB", "Docker"],
  },
];

export type Education = {
  degree: string;
  institution: string;
  period: string;
  location: string;
};

export const education: Education[] = [
  {
    degree: "Advanced Diploma in Software Engineering in Computer Science",
    institution: "Aptech Learning",
    period: "2020 – 2023",
    location: "Karachi, Pakistan",
  },
  {
    degree: "Master of Arts in Economics",
    institution: "Shah Abdul Latif University",
    period: "2020 – 2024",
    location: "Pakistan",
  },
];

export type Service = {
  number: string;
  title: string;
  technologies: string[];
  description?: string;
  capabilities: string[];
  color: string;
};

export const services: Service[] = [
  {
    number: "01",
    title: "Experiential & Modern Frontends",
    technologies: ["Next.js", "React", "Three.js", "GSAP", "Tailwind CSS"],
    description:
      "High-craft SPAs, SSR web platforms, and immersive interactive experiences combining motion choreography and WebGL shaders.",
    capabilities: [
      "Next.js, React, Vue, and Angular applications.",
      "Three.js, WebGL, and GSAP motion systems.",
      "Accessible, mobile-first Tailwind interfaces.",
    ],
    color: "#ff5c1a",
  },
  {
    number: "02",
    title: "Enterprise Polyglot Backends",
    technologies: ["ASP.NET Core", "Spring Boot", "Python", "Node.js", "Go"],
    description:
      "Multi-tenant SaaS architectures, microservices, and resilient business portals.",
    capabilities: [
      "ASP.NET Core and Java Spring Boot platforms.",
      "Python Django/FastAPI and Node.js/NestJS APIs.",
      "RBAC, authentication, and validation.",
    ],
    color: "#4463ff",
  },
  {
    number: "03",
    title: "APIs, Databases & Integrations",
    technologies: ["REST", "GraphQL", "gRPC", "SQL", "NoSQL"],
    description:
      "Schema-driven API engineering, Redis caching, third-party payment integrations, and high-availability database systems.",
    capabilities: [
      "REST, GraphQL, and gRPC.",
      "PostgreSQL, MySQL, SQL Server, and MongoDB.",
      "Redis caching and payment gateway integration.",
    ],
    color: "#1f9e63",
  },
  {
    number: "04",
    title: "Architecture, Testing & Cloud CI/CD",
    technologies: ["Docker", "Kubernetes", "AWS", "Azure", "GCP", "GitHub Actions"],
    capabilities: [
      "Containerization and CI/CD pipelines.",
      "Unit, integration, and Playwright E2E testing.",
      "Technical mentorship and architecture reviews.",
    ],
    color: "#ff4f9a",
  },
];

export type CharacterState = {
  id: string;
  index: string;
  label: string;
  caption: string;
  file: string;
  clip: string;
  frames: string;
  duration: string;
  color: string;
};

export const characterStates: CharacterState[] = [
  {
    id: "studio-presence",
    index: "01",
    label: "Studio Presence",
    caption:
      "The calm default behind every build — grounded, ready, and paying attention.",
    file: "idle_2_male_free_animation_220_frames_loop.glb",
    clip: "Idle II / 220 frames",
    frames: "220 frames",
    duration: "7.33s loop",
    color: "#ff5c1a",
  },
  {
    id: "deep-work",
    index: "02",
    label: "Deep Work",
    caption:
      "Long-form architecture, quiet iteration, and the patience to get the details right.",
    file: "idle_1_male_free_animation_200_frames_loop.glb",
    clip: "Idle I / 200 frames",
    frames: "200 frames",
    duration: "6.67s loop",
    color: "#4463ff",
  },
  {
    id: "ship-cadence",
    index: "03",
    label: "Ship Cadence",
    caption:
      "Small, measurable steps from prototype to production — iterate, verify, deploy.",
    file: "male_basic_walk_30_frames_loop.glb",
    clip: "Basic walk / 30 frames",
    frames: "30 frames",
    duration: "1.00s loop",
    color: "#6fb52f",
  },
  {
    id: "always-on",
    index: "04",
    label: "Always Connected",
    caption:
      "APIs, integrations, and systems that stay reachable wherever the work goes.",
    file: "male_phone_walking_40_frames_loop.glb",
    clip: "Phone walk / 40 frames",
    frames: "40 frames",
    duration: "1.33s loop",
    color: "#2b9fd8",
  },
  {
    id: "live-launches",
    index: "05",
    label: "Live Launches",
    caption:
      "Client websites, storefronts, and platforms shipped and living in the wild.",
    file: "hype_dance_free_animation.glb",
    clip: "Hype dance / free animation",
    frames: "Free loop",
    duration: "3.33s loop",
    color: "#5b6dff",
  },
  {
    id: "creative-play",
    index: "06",
    label: "Creative Play",
    caption:
      "Motion studies, 3D experiments, and micro-interactions with personality.",
    file: "dance_male_flossing_40_frames_loop.glb",
    clip: "Floss / 40 frames",
    frames: "40 frames",
    duration: "1.60s loop",
    color: "#ff4f9a",
  },
  {
    id: "long-game",
    index: "07",
    label: "The Long Game",
    caption:
      "Six years of steady, compounding craft across stacks, teams, and products.",
    file: "male_slow_walk_40_frames_loop.glb",
    clip: "Slow walk / 40 frames",
    frames: "40 frames",
    duration: "1.33s loop",
    color: "#d99a00",
  },
  {
    id: "in-sync",
    index: "08",
    label: "In Sync",
    caption:
      "Cross-functional teams and delivery pipelines moving to the same rhythm.",
    file: "riverdance_dance_free_animation.glb",
    clip: "Riverdance / free animation",
    frames: "Free loop",
    duration: "2.00s loop",
    color: "#1f9e63",
  },
  {
    id: "launch-day",
    index: "09",
    label: "Launch Day",
    caption:
      "The moment a system goes live — and every moving part clicks into place.",
    file: "hype_dance_free_animation.glb",
    clip: "Hype dance / free animation",
    frames: "Free loop",
    duration: "3.33s loop",
    color: "#ff5c1a",
  },
  {
    id: "open-door",
    index: "10",
    label: "Open Door",
    caption:
      "Mentorship, clear code reviews, and collaborations that start with a hello.",
    file: "greeting_waving_110_frames_loop.glb",
    clip: "Greeting wave / 110 frames",
    frames: "110 frames",
    duration: "3.67s loop",
    color: "#d99a00",
  },
];

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const marqueeItems = [
  "React",
  "Next.js",
  "Three.js",
  "TypeScript",
  "Node.js",
  "Spring Boot",
  "Python",
  "ASP.NET Core",
  "PostgreSQL",
  "Docker",
  "AWS",
  "GSAP",
];
