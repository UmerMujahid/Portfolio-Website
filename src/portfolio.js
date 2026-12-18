/* Change this file to get your personal Porfolio */

// Website related settings
const settings = {
  isSplash: true, // Enable handwritten signature splash screen
};

//SEO Related settings
const seo = {
  title: "Umer Mujahid's Portfolio",
  description:
    "Full Stack Developer & ML Engineer | Building intelligent, scalable products with Full stack development, ml models, llm, and deployment. Computer Science student at FAST-NUCES.",
  og: {
    title: "Umer Mujahid - Full Stack Developer & ML Engineer",
    type: "website",
    url: "https://umer-mujahid.vercel.app/",
    image: "https://umer-mujahid.vercel.app/thumbnail.png",
  },
};

//Home Page
const greeting = {
  title: "Umer Mujahid",
  logo_name: "Umer Mujahid",
  nickname: "AI/ML & Full Stack Engineer",
  subTitle:
    "Computer Science undergraduate at FAST-NUCES building multi-agent LLM workflows, BioBERT clinical NLP pipelines, and full-stack web applications.",
  resumeLink: "/AI_Resume_3.pdf",
  portfolio_repository: "https://github.com/UmerMujahid",
  githubProfile: "https://github.com/UmerMujahid",
  profileImage: "compressed.jpeg",
};

const socialMediaLinks = [
  /* Your Social Media Link */
  // github: "https://github.com/UmerMujahid",
  // linkedin: "https://www.linkedin.com/in/umer-mujahid/",
  // gmail: "umermujahid4738@gmail.com",
  // facebook: "https://www.facebook.com/umer.mujahid.752",
  // twitter: "https://x.com/UmerMuj84031882",
  // instagram: "https://www.instagram.com/umer_mujahid/"

  {
    name: "Github",
    link: "https://github.com/UmerMujahid",
    fontAwesomeIcon: "fa-github", // Reference https://fontawesome.com/icons/github?style=brands
    backgroundColor: "#181717", // Reference https://simpleicons.org/?q=github
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/umer-mujahid/",
    fontAwesomeIcon: "fa-linkedin-in", // Reference https://fontawesome.com/icons/linkedin-in?style=brands
    backgroundColor: "#0077B5", // Reference https://simpleicons.org/?q=linkedin
  },
  {
    name: "X-Twitter",
    link: "https://x.com/UmerMuj84031882",
    fontAwesomeIcon: "fa-x-twitter", // Reference https://fontawesome.com/icons/x-twitter?f=brands&s=solid
    backgroundColor: "#000000", // Reference https://simpleicons.org/?q=x
  },
  {
    name: "Facebook",
    link: "https://www.facebook.com/umer.mujahid.752",
    fontAwesomeIcon: "fa-facebook-f", // Reference https://fontawesome.com/icons/facebook-f?style=brands
    backgroundColor: "#1877F2", // Reference https://simpleicons.org/?q=facebook
  },
  {
    name: "Instagram",
    link: "https://www.instagram.com/umer_mujahid/",
    fontAwesomeIcon: "fa-instagram", // Reference https://fontawesome.com/icons/instagram?style=brands
    backgroundColor: "#E4405F", // Reference https://simpleicons.org/?q=instagram
  },
];

const skills = {
  data: [
    {
      title: "AI & Machine Learning",
      fileName: "DataScienceImg",
      skills: [
        "Designing multi-agent workflows, RAG pipelines, and LLM orchestration using LangChain, LangGraph, Google ADK, and MCP",
        "Training NLP and computer vision models (BioBERT achieving 97.6% accuracy, CNNs, federated segmentation) with PyTorch and TensorFlow",
        "Connecting LLMs (Gemini, Claude, Groq) to FastAPI services, external tools, and structured knowledge bases",
      ],
      softwareSkills: [
        {
          skillName: "Python",
          fontAwesomeClassname: "ion-logo-python",
          style: {
            backgroundColor: "transparent",
            color: "#3776AB",
          },
        },
        {
          skillName: "TensorFlow",
          fontAwesomeClassname: "logos-tensorflow",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "PyTorch",
          fontAwesomeClassname: "simple-icons:pytorch",
          style: {
            color: "#EE4C2C",
          },
        },
        {
          skillName: "Scikit-learn",
          fontAwesomeClassname: "simple-icons:scikitlearn",
          style: {
            color: "#F7931E",
          },
        },
        {
          skillName: "Keras",
          fontAwesomeClassname: "simple-icons:keras",
          style: {
            color: "#D00000",
          },
        },
        {
          skillName: "NLP",
          imageSrc: "deeplearning_ai_logo.png",
        },
      ],
    },
    {
      title: "Full Stack Development",
      fileName: "FullStackImg",
      skills: [
        "Building responsive web interfaces with React, TypeScript, and Redux Toolkit",
        "Developing backend REST APIs and microservices using FastAPI, Node.js, Express, MongoDB, and PostgreSQL",
        "Containerizing and deploying full-stack systems with Docker, role-based access control, and real-time updates",
      ],
      softwareSkills: [
        {
          skillName: "React.js",
          fontAwesomeClassname: "simple-icons:react",
          style: {
            color: "#61DAFB",
          },
        },
        {
          skillName: "Node.js",
          fontAwesomeClassname: "simple-icons:nodedotjs",
          style: {
            color: "#339933",
          },
        },
        {
          skillName: "Express.js",
          fontAwesomeClassname: "simple-icons:express",
          style: {
            color: "#ededed",
          },
        },
        {
          skillName: "MongoDB",
          fontAwesomeClassname: "simple-icons:mongodb",
          style: {
            color: "#47A248",
          },
        },
        {
          skillName: "JavaScript",
          fontAwesomeClassname: "simple-icons:javascript",
          style: {
            color: "#f7df1e",
          },
        },
        {
          skillName: "HTML5",
          fontAwesomeClassname: "simple-icons:html5",
          style: {
            color: "#E34F26",
          },
        },
        {
          skillName: "CSS3",
          fontAwesomeClassname: "fa-css3",
          style: {
            color: "#1572B6",
          },
        },
        {
          skillName: "Redux Toolkit",
          fontAwesomeClassname: "simple-icons:redux",
          style: {
            color: "#764ABC",
          },
        },
      ],
    },
    {
      title: "Databases & Tools",
      fileName: "CloudInfraImg",
      skills: [
        "Modeling relational and document schemas across MongoDB, PostgreSQL, MySQL, and SQL Server",
        "Managing version control, code reviews, and API verification with Git, GitHub, and Postman",
        "Packaging services and deployment workflows with Docker and Vercel",
      ],
      softwareSkills: [
        {
          skillName: "MongoDB",
          fontAwesomeClassname: "simple-icons:mongodb",
          style: {
            color: "#47A248",
          },
        },
        {
          skillName: "MySQL",
          fontAwesomeClassname: "simple-icons:mysql",
          style: {
            color: "#4479A1",
          },
        },
        {
          skillName: "SQL Server",
          fontAwesomeClassname: "simple-icons:microsoftsqlserver",
          style: {
            color: "#CC2927",
          },
        },
        {
          skillName: "Git",
          fontAwesomeClassname: "simple-icons:git",
          style: {
            color: "#F1502F",
          },
        },
        {
          skillName: "GitHub",
          fontAwesomeClassname: "simple-icons:github",
          style: {
            color: "#ededed",
          },
        },
        {
          skillName: "Postman",
          fontAwesomeClassname: "simple-icons:postman",
          style: {
            color: "#FF6C37",
          },
        },
        {
          skillName: "VS Code",
          fontAwesomeClassname: "logos:visual-studio-code",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Docker",
          fontAwesomeClassname: "simple-icons:docker",
          style: {
            color: "#1488C6",
          },
        },
      ],
    },
    {
      title: "UI / UX Design",
      fileName: "DesignImg",
      skills: [
        "Structuring clear layouts and user flows for web applications and dashboards",
        "Prototyping interactive components and visual systems in Figma",
        "Focusing on readability, keyboard accessibility, and responsive behavior across screen sizes",
      ],
      softwareSkills: [
        {
          skillName: "Figma",
          fontAwesomeClassname: "simple-icons:figma",
          style: {
            color: "#F24E1E",
          },
        },
        {
          skillName: "Canva",
          fontAwesomeClassname: "simple-icons:canva",
          style: {
            color: "#00C4CC",
          },
        },
        {
          skillName: "Adobe",
          fontAwesomeClassname: "simple-icons:adobe",
          style: {
            color: "#FF0000",
          },
        },
      ],
    },
  ],
};

// Education Page
const competitiveSites = {
  competitiveSites: [
    {
      siteName: "GitHub",
      iconifyClassname: "simple-icons:github",
      style: {
        color: "#181717",
      },
      profileLink: "https://github.com/UmerMujahid",
    },
    {
      siteName: "LinkedIn",
      iconifyClassname: "simple-icons:linkedin",
      style: {
        color: "#0077B5",
      },
      profileLink: "https://www.linkedin.com/in/umer-mujahid/",
    },
    {
      siteName: "Kaggle",
      iconifyClassname: "simple-icons:kaggle",
      style: {
        color: "#20BEFF",
      },
      profileLink: "https://www.kaggle.com/umermujahid",
    },
  ],
};

const degrees = {
  degrees: [
    {
      title: "FAST-NUCES Lahore",
      subtitle: "BS Computer Science",
      logo_path: "fast_nuces.png",
      alt_name: "FAST-NUCES",
      duration: "08/2023 - 07/2027",
      descriptions: [
        "BS Computer Science with focus on AI, Machine Learning, and Full Stack Engineering",
        "CGPA 3.65 / 4.00 — 5x Dean's List of Honours recipient",
        "Core coursework in Data Structures, Algorithms, Databases, AI, NLP, Web Development, and Parallel Computing",
      ],
      website_link: "https://lhr.nu.edu.pk/",
    },
    {
      title: "Govt. College Lahore",
      subtitle: "HSSC (Pre-Engineering)",
      logo_path: "gcu.png",
      alt_name: "Government College Lahore",
      duration: "11/2021 - 08/2023",
      descriptions: [
        "Completed Higher Secondary School Certificate (Pre-Engineering)",
        "Achieved 90.00% overall marks in HSSC examinations",
        "Merit-based scholarship recipient from the Punjab Government for academic standing",
      ],
      website_link: "https://gcu.edu.pk/",
    },
  ],
};

const certifications = {
  certifications: [
    {
      title: "LoopLearn Hackathon'26 — 2nd Runner-Up",
      subtitle: "LoopLab · FoodLoop Platform",
      logo_path: "looplab_logo.jpg",
      fullBleed: true,
      certificate_link: "https://github.com/UmerMujahid/FoodLoop",
      alt_name: "LoopLab Hackathon",
      color_code: "#efe9df",
    },
    {
      title: "AI For Everyone",
      subtitle: "DeepLearning.AI · Coursera",
      logo_path: "deeplearning_ai_logo.png",
      certificate_link: "https://coursera.org/verify/HITZS6COLU2E",
      alt_name: "DeepLearning.AI",
      color_code: "#efe9df",
    },
    {
      title: "Agent Skills with Anthropic",
      subtitle: "DeepLearning.AI",
      logo_path: "deeplearning_ai_logo.png",
      certificate_link: "https://github.com/UmerMujahid/Custom-Agent-Skills",
      alt_name: "DeepLearning.AI",
      color_code: "#efe9df",
    },
    {
      title: "How to Write a Research Paper",
      subtitle: "Coursera · HEC Pakistan",
      logo_path: "hec_logo.png",
      certificate_link: "https://coursera.org/verify/AXHX9GVI796K",
      alt_name: "Higher Education Commission Pakistan",
      color_code: "#efe9df",
    },
    {
      title: "Technoverse 5.0 — Machine Learning",
      subtitle: "ACM CUI Lahore · COMSATS",
      logo_path: "technoverse_logo.png",
      fullBleed: true,
      certificate_link: "https://github.com/UmerMujahid/ML-Comp",
      alt_name: "Technoverse 5.0 — ACM CUI Lahore",
      color_code: "#050c21",
    },
    {
      title: "AI Agent Development Workshops",
      subtitle: "Google ADK · LLM Integration",
      logo_path: "google_logo.png",
      certificate_link: "https://github.com/UmerMujahid",
      alt_name: "Google",
      color_code: "#efe9df",
    },
    {
      title: "Intro to Neural Networks",
      subtitle: "Deep Learning Coursework",
      logo_path: "neural_network_logo.png",
      certificate_link: "https://github.com/UmerMujahid",
      alt_name: "Neural Networks",
      color_code: "#efe9df",
    },
    {
      title: "Full React Course",
      subtitle: "React.js Frontend Engineering",
      logo_path: "react_logo.png",
      certificate_link: "https://github.com/UmerMujahid",
      alt_name: "React",
      color_code: "#efe9df",
    },
    {
      title: "Web Development Course",
      subtitle: "Full Stack MERN",
      logo_path: "mern_logo.png",
      certificate_link: "https://github.com/UmerMujahid",
      alt_name: "Web Development",
      color_code: "#efe9df",
    },
    {
      title: "Node Backend Course",
      subtitle: "Server-side Node.js & APIs",
      logo_path: "node_logo.png",
      certificate_link: "https://github.com/UmerMujahid",
      alt_name: "Node.js",
      color_code: "#efe9df",
    },
  ],
};

// Experience Page
const experience = {
  title: "Experience",
  subtitle: "Work, Internship and Volunteership",
  description:
    "AI/ML Engineer and Full Stack Developer with hands-on internship experience across Logitrix Solutions, FAST School of Computing (FSC), DecodeLabs, and ECOM Wizz. I build production-ready multi-agentic AI systems, RAG pipelines, and full-stack platforms, while actively contributing to student communities and open-source projects.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Work",
      work: true,
      experiences: [
        {
          title: "AI & ML Research & Development",
          company: "FYP, Hackathons & Research Projects",
          company_url: "https://github.com/UmerMujahid",
          logo_path: "ai.png",
          duration: "2024 - Present",
          location: "Lahore, Pakistan",
          description:
            "Research and model engineering across SemiFedFlood federated flood-area segmentation, NLP clinical inheritance extraction (BioBERT 97.6% accuracy), non-small cell lung cancer classification, and location intelligence ADK agents.",
          color: "#9D4EDD",
        },
        {
          title: "Full Stack AI & Web Engineering",
          company: "Production & Collaborative Projects",
          company_url: "https://github.com/UmerMujahid",
          logo_path: "mern1.png",
          duration: "2023 - Present",
          location: "Lahore, Pakistan",
          description:
            "Building production-grade AI-integrated full-stack platforms using React, TypeScript, FastAPI, Node.js, MongoDB, and Docker. Shipped DefectLoupe AI inspection reporting, FoodLoop (2nd Runner-Up at LoopLearn Hackathon'26), AI Fashion Sales Assistant (Instagram/WhatsApp DM automation), Multi-Agent Internship Navigator, Blood-Trace, and HireX.",
          color: "#00A8E8",
        },
      ],
    },
    {
      title: "Internships",
      experiences: [
        {
          title: "Intern - AI / Machine Learning",
          company: "Logitrix Solutions",
          company_url: "",
          logo_path: "logitrix.png",
          duration: "3rd August 2026 - 7th November 2026",
          location: "AI/ML Internship",
          description:
            "Successfully completed an intensive AI/ML internship at Logitrix Solutions, developing and integrating machine learning and generative AI workflows into real-world applications. Contributed to end-to-end model pipelines, automation solutions, and collaborative engineering deliverables.",
          color: "#FFB000",
        },
        {
          title: "GenAI Engineer Intern (Summer Internship Program)",
          company: "FAST School of Computing (FSC), NUCES Lahore",
          company_url: "https://lhr.nu.edu.pk/",
          logo_path: "fast_nuces.png",
          duration: "1st July 2026 - 31st August 2026",
          location: "Lahore, Pakistan",
          description:
            "Selected for the Summer 2026 FSC Internship Program under the Department of Artificial Intelligence & Data Science (supervised by Ms. Sarah Abid Khan). Built full-stack AI-powered applications using RAG, Multi-Agentic AI architectures, LangChain/LangGraph, FastAPI, React, and MongoDB, including the Multi-Agent AI Internship Navigator.",
          color: "#00F0FF",
        },
        {
          title: "Intern - Artificial Intelligence",
          company: "DecodeLabs",
          company_url: "",
          logo_path: "decode.png",
          duration: "1st June 2026 - 1st July 2026",
          location: "Remote | Summer Internship",
          description:
            "Collaborated on building various AI-driven solutions, including intelligent chatbots, personalized recommendation systems, and robust classification models. Leveraged modern machine learning frameworks to train and deploy these data-centric models effectively.",
          color: "#F4B400",
        },
        {
          title: "Intern - Web Development & SEO",
          company: "ECOM Wizz",
          company_url: "https://github.com/UmerMujahid",
          logo_path: "ecom.png",
          duration: "June 2024 - July 2024",
          location: "Lahore, Pakistan",
          description:
            "Developed and managed website operations while implementing SEO best practices to optimize online presence. Worked on performance optimization and search engine visibility improvements.",
          color: "#4285F4",
        },
      ],
    },
    {
      title: "Volunteerships",
      experiences: [
        {
          title: "Community Development Volunteer",
          company: "Islami Jamiat Talba",
          company_url: "https://ijk.org.pk/",
          logo_path: "ijt.png",
          duration: "Feb 2021 - Present",
          location: "Lahore, Pakistan",
          description:
            "Actively contribute to organizing community outreach programs engaging local youth. Facilitate workshops on leadership development, personal growth, and technical skill building for students in the community.",
          color: "#06D6A0",
        },
      ],
    },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projects",
  description:
    "Public repositories across machine learning, multi-agent systems, clinical NLP, and full-stack web engineering.",
  avatar_image_path: "projects_image.svg",
};

const publicationsHeader = {
  title: "Publications",
  description: "Some of my published Articles, Blogs and Research.",
  avatar_image_path: "projects_image.svg",
};

const publications = {
  data: [
    {
      id: "neuro-symbolic-sudoku-solver",
      name: "Neuro-Symbolic Sudoku Solver",
      createdAt: "2023-07-02T00:00:00Z",
      description: "Paper published in KDD KiML 2023",
      url: "https://arxiv.org/abs/2307.00653",
    },
    {
      id: "mdp-diffusion",
      name: "MDP-Diffusion",
      createdAt: "2023-09-19T00:00:00Z",
      description: "Blog published in Paperspace",
      url: "https://blog.paperspace.com/mdp-diffusion/",
    },
    {
      id: "consistency-models",
      name: "Consistency Models",
      createdAt: "2023-10-12T00:00:00Z",
      description: "Blog published in Paperspace",
      url: "https://blog.paperspace.com/consistency-models/",
    },
  ],
};

// GitHub OpenSource data
const openSource = {
  githubUserName: "UmerMujahid",
  githubToken: process.env.REACT_APP_GITHUB_TOKEN || "",
  githubConvertedToken: btoa(process.env.REACT_APP_GITHUB_TOKEN || ""), // Base64 encoded token dynamically
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Contact",
    profile_image_path: "myimage.png",
    description:
      "Open to AI/ML engineering internships, full-stack collaborations, and technical research projects. Reach out directly by email or LinkedIn.",
  },
  blogSection: {
    title: "Projects & Work",
    subtitle:
      "Check out my latest projects on GitHub showcasing full-stack development and AI/ML implementations.",
    link: "https://github.com/UmerMujahid",
    avatar_image_path: "projects_image.svg",
  },
  addressSection: {
    title: "Address",
    subtitle: "Fazaia Housing Society Phase 1, Lahore, Pakistan",
    locality: "Lahore",
    country: "Pakistan",
    region: "Punjab",
    postalCode: "",
    streetAddress: "Fazaia Housing Society Phase 1",
    avatar_image_path: "address_image.svg",
    location_map_link: "https://maps.app.goo.gl/JbJWE9ToG3ewiR7UA",
  },
  phoneSection: {
    title: "Phone",
    subtitle: "+92 333-6724862",
  },
};

// Alias for backward compatibility with Contact component
const contactInfo = {
  title: "Contact Me",
  subtitle: "Feel free to reach out via email or LinkedIn",
  number: "+92 333-6724862",
  email_address: "umermujahid4738@gmail.com",
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
  contactInfo,
  openSource,
};
