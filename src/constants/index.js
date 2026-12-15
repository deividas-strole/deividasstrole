import { faLinkedin, faGithub, faYoutube, faDev, faMedium, faQuora, faXTwitter, faFacebookF } from '@fortawesome/free-brands-svg-icons';

const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  {
    name: "Certifications",
    link: "#certifications",
  },
  {
    name: "Publications",
    link: "#publications",
  },
  // {
  //   name: "Testimonials",
  //   link: "#testimonials",
  // },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

// const counterItems = [
//   { value: 15, suffix: "+", label: "Years of Experience" },
//   { value: 200, suffix: "+", label: "Satisfied Clients" },
//   { value: 108, suffix: "+", label: "Completed Projects" },
//   { value: 90, suffix: "%", label: "Client Retention Rate" },
// ];

const counterItems = [
  { label: "M.S. Software Engineering",
    school: "National University"
  },
  { label: "B.S. in Computer Science",
    school: "Cal State University Northridge"
  },
  { label: "B.S. in Informatics",
    school: "Vytautas Magnus University"
  },
  { label: "ML/AI Certification",
    school: "Harvard University"
  },
];

const logoIconsList = [
  {
    name: "Visitor Maker",
  },
  {
    name: "JetWait",
  },
  {
    name: "VPNHead.com",
  },
  {
    name: "LaWander AI Travel Planner",
  },
  {
    name: "Pociunas Insurance Services",
  },
  {
    name: "Brides Agency",
  },
  {
    name: "Karma Credits",
  },
  {
    name: "We Make Good Software",
  },
  {
    name: "Visitor Maker",
  },
  {
    name: "JetWait",
  },
  {
    name: "VPNHead.com",
  },
  {
    name: "LaWander AI Travel Planner",
  },
  {
    name: "Pociunas Insurance Services",
  },
  {
    name: "Brides Agency",
  },
  {
    name: "Karma Credits",
  },
  {
    name: "We Make Good Software",
  },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality code while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Consistently met project deadlines without compromising code quality.",
  },
];

const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  // {
  //   name: "React Developer",
  //   modelPath: "/models/react_logo-transformed.glb",
  //   scale: 1,
  //   rotation: [0, 0, 0],
  // },
  {
    name: "Java Developer",
    // modelPath: "/models/python-transformed.glb",
    modelPath: "/models/java-400kb.glb",
    scale: 1.1,
    rotation: [0, 0, 0],
  },
  {
    name: "JavaScript Developer",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    // rotation: [0, 0, 0],

    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "SQL Developer",
    modelPath: "/models/sql-1mb.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  // {
  //   name: "Project Manager",
  //   modelPath: "/models/git-svg-transformed.glb",
  //   scale: 0.05,
  //   rotation: [0, -Math.PI / 4, 0],
  // },
];

const expCards = [
  {
    "review": "Full-stack software engineering and practical digital solutions for businesses.",
    "imgPath": "/images/exp1.png",
    "logoPath": "/images/logo1.png",
    "title": "Full Stack Software Engineer",
    "date": "April 2026 - Present",
    "company": "Lake Apps",
    "responsibilities": [
      "Develop practical AI solutions, modern websites, custom software, SEO, and digital growth tools for businesses.",
      "Work on frontend and backend development, website development, web application architecture, API design, and database integration.",
      "Handle deployment, performance optimization, and technical maintenance.",
      "Create clean, reliable, and practical digital solutions that improve online presence, streamline workflows, and support business growth."
    ],
    "website": {
      "label": "lakeapps.com",
      "url": "https://lakeapps.com/"
    }
  },
  {
    "review": "Developed SaaS platforms for business clients using Java, Spring Boot, and React.",
    "imgPath": "/images/exp2.png",
    "logoPath": "/images/logo2.png",
    "title": "Junior Software Engineer",
    "date": "June 2024 - March 2026",
    "company": "We Make Good Software",
    "responsibilities": [
      "Developed multiple SaaS platforms, including FunnelSensai and YEAH.",
      "FunnelSensai: developed statistical management software for business clients using Java, Spring Boot, JavaScript, React, CSS, and MySQL.",
      "YEAH: developed automated engagement and accountability software using Java, Spring Boot, TypeScript, React, CSS, MySQL, and AWS.",
      "Used Jira and GitHub for project and version management, and Figma for design."
    ],
    "website": {
      "label": "ehnovations.com",
      "url": "https://ehnovations.com/",
      "alternate": "wemakegoodsoftware.com"
    }
  },
  {
    "review": "Developed and maintained WordPress websites with a focus on SEO, security, and performance.",
    "imgPath": "/images/exp3.png",
    "logoPath": "/images/logo3.png",
    "title": "Web Developer",
    "date": "January 2015 - May 2024",
    "company": "Visitor Maker",
    "responsibilities": [
      "Developed and maintained dynamic WordPress websites, integrating custom HTML and CSS features for responsive design.",
      "Implemented SEO strategies to improve search visibility and performance.",
      "Handled full website deployment, including server installation and configuration.",
      "Managed site security and implemented privacy, cookie, and GDPR policies to support compliance and protect user data.",
      "Took ownership of website maintenance, performance monitoring, and ongoing improvements to meet evolving business needs."
    ],
    "website": {
      "label": "visitormaker.com",
      "url": "https://visitormaker.com/"
    }
  }
];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const testimonials = [
  {
    name: "Esther Howard",
    mentions: "@estherhoward",
    review:
      "I can’t say enough good things about Deividas. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.",
    imgPath: "/images/client1.png",
  },
  {
    name: "Wade Warren",
    mentions: "@wadewarren",
    review:
      "Working with Deividas was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.",
    imgPath: "/images/client3.png",
  },
  {
    name: "Guy Hawkins",
    mentions: "@guyhawkins",
    review:
      "Collaborating with Deividas was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Deividas's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Deividas is the ideal partner.",
    imgPath: "/images/client2.png",
  },
  {
    name: "Marvin McKinney",
    mentions: "@marvinmckinney",
    review:
      "Deividas was a pleasure to work with. He turned our outdated website into a fresh, intuitive platform that’s both modern and easy to navigate. Fantastic work overall.",
    imgPath: "/images/client5.png",
  },
  {
    name: "Floyd Miles",
    mentions: "@floydmiles",
    review:
      "Deividas’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional!",
    imgPath: "/images/client4.png",
  },
  {
    name: "Albert Flores",
    mentions: "@albertflores",
    review:
      "Deividas was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend and backend dev are top-notch.",
    imgPath: "/images/client6.png",
  },
];

export const socialLinks = [
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/deividas-strole',
    icon: faLinkedin
  },
  {
    name: 'GitHub',
    url: 'https://github.com/deividas-strole',
    icon: faGithub
  },
  {
    name: 'YouTube',
    url: 'https://youtube.com/@deividas-strole',
    icon: faYoutube
  },
  {
    name: 'Dev.to',
    url: 'https://dev.to/deividas-strole',
    icon: faDev
  },
  {
    name: 'Medium',
    url: 'https://medium.com/@deividas-strole',
    icon: faMedium
  },
  {
    name: 'Quora',
    url: 'https://quora.com/profile/Deividas-Strole',
    icon: faQuora
  },
  {
    name: 'X (Twitter)',
    url: 'https://x.com/deividasstrole',
    icon: faXTwitter
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/deividasstrole.dev/",
    icon: faFacebookF,
  }
];

// const socialImgs = [
//   {
//     name: "linkedin",
//     imgPath: "/images/linkedin.png",
//   },
//   {
//     name: "github",
//     imgPath: "/images/github-20x20.png",
//   },
//   {
//     name: "fb",
//     imgPath: "/images/fb.png",
//   },
//   {
//     name: "x",
//     imgPath: "/images/x.png",
//   },
//
// ];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  // socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
