
export const PROFILE = {
  name: "Dheeraj Palhani Boga",
  title: "AI & ML Engineer | Software Developer",
  tagline: "Building the future with Artificial Intelligence and Machine Learning.",
  about: {
    summary: "I am a passionate AI & ML Engineer with a strong foundation in software development. My journey is driven by a curiosity to solve complex problems using data and algorithms. With a multi-disciplinary background, I bridge the gap between theoretical models and real-world applications.",
    stats: [
      { label: "Focus", value: "AI & ML" },
      { label: "Experience", value: "Early Career" }, // Adjusted based on context
      { label: "Projects", value: "5+" },
      { label: "Learning", value: "Continuous" }
    ]
  },
  social: {
    github: "https://github.com/dheerajpalhani",
    linkedin: "https://www.linkedin.com/in/dheeraj-palhani-boga-49028725a",
    email: "mailto:bogadheeraj09@gmail.com",
    twitter: "https://x.com/boga_dheer90980"
  },
  resumeUrl: "https://drive.google.com/file/d/13PBUf_yo-O8DhV1k6gHrlpYKl5KgDCF9/view?usp=drive_link"
};

export const SKILLS = [
  {
    category: "Programming",
    items: [
      { name: "Python", level: 95 },
      { name: "C++", level: 80 },
      { name: "Java", level: 75 },
      { name: "JavaScript", level: 85 }
    ]
  },
  {
    category: "AI / ML / DSA",
    items: [
      { name: "Machine Learning", level: 90 },
      { name: "Deep Learning", level: 85 },
      { name: "Data Structures", level: 80 },
      { name: "Algorithms", level: 80 }
    ]
  },
  {
    category: "Web Development",
    items: [
      { name: "React", level: 85 },
      { name: "Next.js", level: 80 },
      { name: "HTML/CSS", level: 90 },
      { name: "Tailwind CSS", level: 90 }
    ]
  },
  {
    category: "Databases & Tools",
    items: [
      { name: "SQL", level: 80 },
      { name: "Git", level: 85 },
      { name: "VS Code", level: 95 },
      { name: "Jupyter", level: 90 }
    ]
  }
];

export const PROJECTS = [
  {
    id: 1,
    title: "Plant Health Classification",
    description: "An AI-powered system that uses Deep Learning (CNNs) to classify plant diseases from leaf images, aimed at helping farmers strictly monitor crop health.",
    tech: ["Python", "TensorFlow", "OpenCV", "Flask"],
    impact: "95% accuracy in disease detection.",
    category: "AI / ML",
    image: "/plant-health-classification.jpg",
    github: "https://github.com/dheerajpalhani/AI-Based-Classification-of-Plant-Health-Issues",
    //link: "https://plant-health-demo.vercel.app"
  },
  {
    id: 2,
    title: "Metro Air Production Unit",
    description: "Machine learning model to predict and optimize air production in metro train units, improving energy efficiency and air quality management.",
    tech: ["Python", "Scikit-Learn", "Pandas", "IoT Data"],
    impact: "Optimized energy consumption by 15%.",
    category: "AI / ML",
    image: "/metro-air-production.jpg",
    github: "https://github.com/dheerajpalhani/metro-train-air-production-unit-using-machine-learning",
    //link: "https://metro-air-demo.vercel.app"
  }
];

export const EXPERIENCE = [
  {
    id: 1,
    role: "Mobile App Developer",
    company: "Zidio development",
    period: "06/2024 - 09/2024",
    description: "Working on flutter app development to build a mobile app using dart language"
  },
  {
    id: 2,
    role: "Web Development Intern",
    company: "Bharath Intern",
    period: "2024",
    description: "Built responsive web applications using HTML-CSS-JavaScript"
  }
];

export const EDUCATION = [
  {
    id: 1,
    degree: "B.Tech in Computer Science",
    institution: "Malla Reddy Engineering College and Management Sciences",
    period: "2022 - 2025",
    description: "Specialized in Artificial Intelligence and Machine Learning. Graduated with honors."
  }
];

export const CERTIFICATIONS = [
  {
    id: 1,
    name: "Mobile App Development",
    issuer: "Zidio development",
    date: "2024"
  },
  {
    id: 2,
    name: "Web Development Intern",
    issuer: "Bharath Intern",
    date: "2024"
  }
  // Add more based on actual resume if available
];
