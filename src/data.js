import vigorfitImg from '../public/vigorfit_img.png'
import nexafitImg from '../public/nexafit_img.png'
import alphaImg from '../public/alpha_img.png'
import gofitImg from '../public/gofit_img.png'
import pilatesImg from '../public/pilates_img.png'
import weddingWebImg from '../public/weddingweb_img.png'
import fitnessImg from '../public/deloftfitness_img.png'
import stockmanImg from '../public/stockman_img.png'
import comfortLifeImg from '../public/confortlife_img.png'
import vibeImg from '../public/vite_img.png'

export const profile = {
  name: "Simar Bhamra",
  role: "Frontend Developer",
  focus: "React · TypeScript · UI Engineering",
  location: "Indore, India",
  email: "simarsinghss19@gmail.com",
  phone: "+91 9926638901",
  summary:
    // "Frontend Developer with 4.5+ years of experience in web design and frontend development, including 2+ years of hands-on experience with React.js and Next.js (App Router). I've worked on a wide range of projects, production interfaces for real businesses - booking systems, member portals, admin dashboards, and e-commerce sites people actually use. I turn designs into clean, maintainable React components and sweat the details across devices and browsers.",
    // "Frontend Developer with 4.5+ years of experience in web design and frontend development, Experience with React.js and Next.js (App Router). I've worked on a wide range of projects — production interfaces for real businesses: booking systems, member portals, admin dashboards, and e-commerce sites people actually use. I turn designs into clean, maintainable React components, sweat the details across devices and browsers, and have additional hands-on experience building REST APIs using Node.js, Express.js, and MongoDB."
    "A Developer with 4.5+ years of experience in web development, specializing in React.js, TypeScript, and responsive UI development, with hands-on experience building REST APIs using Node.js, Express.js, and MongoDB. Skilled in React.js, Next.js (App Router), Redux, TypeScript, JavaScript ES6+, HTML5, CSS3, Tailwind CSS, SCSS, Bootstrap, and Material UI. Experienced in translating designs into responsive interfaces, building reusable components, debugging frontend issues, and improving cross-device and cross-browser performance. Focused on clean, maintainable code and effective team collaboration."
};

export const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/simar-bhamra-773155191?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    icon: "linkedin",
  },
  {
    label: "Naukri",
    href: "https://www.naukri.com/mnjuser/profile?id=&altresid",
    icon: "naukri",
  },
  {
    label: "Indeed",
    href: "https://profile.indeed.com/?hl=en_IN&co=IN&from=gnav-homepage",
    icon: "indeed",
  },
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: "email",
  },
  // {
  //   label: "Instagram",
  //   href: "https://www.instagram.com/sunny_singhss?igsh=NXdxeWVzdzlxenR5&utm_source=qr",
  //   icon: "instagram",
  // }
];

export const skillGroups = [
  {
    label: "Core",
    items: ["HTML5", "CSS3", "JavaScript ES6+", "TypeScript", "React.js"],
  },
  {
    label: "React",
    items: ["JSX / TSX", "Hooks", "Redux", "Functional Components", "Reusable Component Systems"],
  },
  {
    label: "Styling",
    items: ["Tailwind CSS", "SCSS", "Bootstrap","Material UI", "Responsive / Mobile-first"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "MongoDB", "REST API Development"],
  },
  {
    label: "Practice",
    items: ["Cross-browser Testing", "Performance Optimization", "Debugging", "Jira -Ticket Management", "Git", "Vercel"],
  },
];

export const experience = [
  {
    role: "Frontend Developer",
    org: "Alcyone Technologies Pvt. Ltd.",
    period: "Feb 2022 - July 2026",
    points: [
      "Build responsive websites and modern interfaces with React, TypeScript, Tailwind CSS, SCSS, and Bootstrap.",
      "Implemented React functionality using reusable components, Hooks, Redux/state management, form validations, dynamic data rendering, API integration, and interactive UI features.",
      // "Hands-on experience with Next.js App Router, including layouts, nested routing, Server/Client Components, API routes, and responsive UI development.",
      "Hands-on experience with Next.js App Router, including layouts, nested routing, Server/Client Components, API routes, and responsive UI development. Also built and integrated REST APIs using Node.js and Express.js, handling data flow between frontend and backend with clean, maintainable endpoint structures.",
      "Convert design requirements into accurate, mobile-friendly interfaces that hold up across devices and browsers.",
      "Debug frontend issues, improve performance, and work directly with designers and developers to ship reliable projects.",
    ],
  },
  {
    role: "Website Designer",
    org: "Alfyi (Internship)",
    period: "Mar 2021 - Aug 2021",
    points: [
      "Designed and built responsive website layouts with HTML, CSS, Bootstrap, and JavaScript.",
      "Converted visual concepts into functional, user-friendly pages, optimized across desktop, tablet, and mobile.",
      "Tested across browsers and iterated on styling and content from feedback.",
    ],
  },
  {
    role: "Computer Operator",
    org: "Indore Municipal Corporation",
    period: "Feb 2019 - Aug 2019",
    points: [
      "Managed data entry, digital records, and routine administrative systems.",
      "Prepared and formatted official documents, reports, and correspondence.",
    ],
  },
];

export const featuredWork = {
  name: "Club Planner",
  tagline: "Club Membership Management Platform",
  url: "https://clubplanner.be/",
  description:
    "An end-to-end platform for gyms and clubs, spanning a member-facing app and a staff admin system. Built the React frontend across both.",
  parts: [
    {
      name: "CP Member Portal",
      url: "https://development.clubplanner.app/client/member/login",
      variant: "shop",
      accent: "mint",
      description:
        // "Self-service app for members: bookings, memberships, invoices, workouts, webshop, gift cards, a community feed, and multi-account family management.",
          "Self-service app for members built with React and Redux: bookings, memberships, invoices, workouts, webshop, gift cards, a community feed, and multi-account family management. Redux manages complex state across multi-account and family member workflows for a consistent, responsive experience.",        
    },
    {
      name: "CP Core",
      url: "https://development.clubplanner.app/account/login",
      variant: "dashboard",
      accent: "accent",
      description:
        "Staff CRM and admin platform: member management, leads, scheduling, POS, financials, and reporting - plus the React member portal it powers.",
    },
  ],
};

export const projects = [
  {
    name: "Alfa Fitness",
    tagline: "Fitness club management platform",
    url: "http://alfafitness.myclubapp.be/",
    variant: "dashboard",
    accent: "mint",
    image: alphaImg,
  },
  {
    name: "GoFit",
    tagline: "Online fitness management platform",
    url: "http://gofit.myclubapp.be/",
    variant: "dashboard",
    accent: "amber",
    image: gofitImg,
  },
  {
    name: "The Vibe",
    tagline: "Personal training fitness website",
    url: "https://the-vibe.be/",
    variant: "landing",
    accent: "mint",
    image: vibeImg,
  },
  {
    name: "Pilates Corner",
    tagline: "Pilates studio website",
    url: "https://www.pilatescorner.be/",
    variant: "landing",
    accent: "mint",
    image: pilatesImg,
  },
  {
    name: "Vigor Fit",
    tagline: "Fitness and personal training website",
    url: "https://vigor-fit.vercel.app/",
    variant: "landing",
    accent: "mint",
    image: vigorfitImg,
  },
  {
    name: "Nexa Fit",
    tagline: "Fitness and personal training website",
    // tagline: "Modern personal training brand site built with Vite React and Redux — coaching programs, trainer profiles, and dynamic content with centralized state management.",
    url: "https://nexa-fit-alpha.vercel.app/",
    variant: "landing",
    accent: "mint",
    image: nexafitImg,
  },
  // {
  //   name: "DNCE Factory",
  //   tagline: "Dance classes booking website",
  //   url: "https://www.dnce-factory.be/",
  //   variant: "booking",
  //   accent: "amber",
  // },
  {
    name: "Wedding Web",
    tagline: "Wedding venue booking website",
    // tagline: "Responsive wedding venue booking website built with React and Redux, featuring venue discovery, service info, pricing, and a multi-step booking flow with managed state.",
    url: "https://wedding-web-sooty.vercel.app/",
    variant: "landing",
    accent: "amber",
    image: weddingWebImg,
  },
  {
    name: "De Loft Fitness",
    tagline: "Fitness coaching membership website",
    url: "https://www.deloft-fitness.be/",
    variant: "dashboard",
    accent: "accent",
    image: fitnessImg,
  },
  {
    name: "Dranken Stockman",
    tagline: "Beverage retail business website",
    url: "https://drankenstockman.com/",
    variant: "shop",
    accent: "mint",
    image: stockmanImg,
  },
  {
    name: "Comfort for Life",
    tagline: "Personal training wellness website",
    url: "https://www.comfort-for-life.be/",
    variant: "landing",
    accent: "accent",
    image: comfortLifeImg,
  }
];

export const education = {
  school: "Shri Atal Bihari Vajpayee Government Arts And Commerce College",
  degree: "Bachelor of Commerce (B.Com)",
  period: "2017 - 2021",
};

export const extras = {
  languages: ["English", "Hindi"],
  certifications: ["Diploma in Computer Applications (DCA)"],
};
