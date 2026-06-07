// This file defines TypeScript interfaces for the project data used in the portfolio website. The ProjectTeaser interface represents a simplified version of a project, containing only the essential information needed for displaying project teasers on the homepage and projects listing page. It includes fields for the project's ID, title, description, image URL, and image alt text. 
import { type ProjectArticle } from './Project'; 

// This interface extends ProjectTeaser to include additional details for the project case study page. It includes fields for the client, year, caption, live URL, repository URL, overview, challenge, solution, and a more comprehensive list of technologies used in the project.
export const projectData: ProjectArticle[] = [
  {
    id: "1",
    title: "Javascript Frameworks - FED2",
    description: "Aurora Shop is a fully responsive e-commerce storefront built with React, TypeScript, Tailwind CSS, and Vite. The project features a clean and modern design, intuitive navigation, and seamless integration with a REST API to fetch product data. Users can browse products, view details, and add items to their cart in a smooth and engaging shopping experience.",
    imageUrl: "../AuroraShop.png",
    imageAlt: "The logo for the Aurora Shop. Simple and Modern with a blue background and white text.",
    LiveUrl: "https://jsf-fed2-sara-al-merat-rezvany.netlify.app/",
    RepoUrl: "https://github.com/NoroffFEU/jsfw-2025-v1-jsf-fed2-sara-al-merat-r-ca",
    client: "Noroff",
    year: "2025",
    caption: "E-commerce storefront built with React, TypeScript, Tailwind CSS, and Vite. Clean design, intuitive navigation, and seamless API integration.",
    overview: "This project was a comprehensive test of my skills in building a complex web application from scratch. I had to design a user-friendly interface, implement dynamic routing, and integrate with a backend API to fetch product data. The project allowed me to apply my knowledge of React, TypeScript, Tailwind CSS, and Vite while also focusing on creating a visually appealing and responsive design.",
    challenge: "The biggest challenge was ensuring that the application was both visually appealing and highly functional. I had to balance the need for a sophisticated design with the technical requirements of building a robust and scalable application. Additionally, integrating with the backend API and handling complex data structures was a significant hurdle. I also had to ensure that the application was responsive and provided a seamless user experience across all devices.",
    solution: "I focused on creating a clean and modern design that aligned with the brand's identity while also implementing best practices for React development. I utilized React Router for dynamic routing and worked closely with the backend team to ensure smooth integration with the API. I also implemented responsive design techniques using Tailwind CSS to ensure the application looked great on all screen sizes.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite", "REST API"]
  },
  {
    id: "2",
    title: "Semester Exam - FED2",
    description: "BidSmart is a web-based auction platform that connects buyers and sellers in a dynamic marketplace. The platform allows users to create and manage auctions, place bids, and track their activity.",
    imageUrl: "../BidSmart.png",
    imageAlt: "The logo for BidSmart. A modern design with a yellow and blue color scheme.",
    LiveUrl: "https://se2-fed2-merat-sara.netlify.app/",
    RepoUrl: "https://github.com/ReZvanYY/SE2-FED2-MeratR-SaraAl",
    client: "Noroff",
    year: "2025",
    caption: "Web based auction platform connecting buyers and sellers.",
    overview: "This project was a comprehensive test of my skills in building a complex web application from scratch. I had to design a user-friendly interface for both buyers and sellers, implement real-time bidding functionality, and ensure the platform was secure and scalable. The project allowed me to apply my knowledge of HTML, JavaScript, Tailwind CSS, and REST APIs.",
    challenge: "The biggest challenge was implementing the real-time bidding functionality while ensuring that the platform remained responsive and secure. I had to manage concurrent updates to auction data and ensure that users received instant feedback on their bids. Additionally, I had to implement robust authentication and authorization mechanisms to protect user data and prevent unauthorized access.",
    solution: "I used strict authentication and authorization techniques to secure the platform. I implemented AccessTokens. For the real-time bidding functionality, I implemented a polling mechanism to check for updates on auction data and provide instant feedback to users. I also focused on creating a clean and intuitive user interface using Tailwind CSS to enhance the overall user experience.",
    technologies: ["JavaScript", "HTML", "Tailwind CSS", "REST API"]
  },
  {
    id: "3",
    title: "Project Exam - FED2",
    description: "A high-end venue rental web application featuring custom branding, dynamic routing, and seamless integration with complex backend services to manage bookings and user data.",
    imageUrl: "../EmberStone.png",
    imageAlt: "Placeholder image for the Ember & Stone project",
    LiveUrl: "https://fed2-pe2-meratr.netlify.app//",
    RepoUrl: "https://github.com/ReZvanYY/FED2-PE2-MeratR-NOROFF",
    client: "Noroff",
    year: "2026",
    caption: "Premium venue rental platform with custom branding.",
    overview: "This project was a comprehensive test of my skills in building a complex web application from scratch. I had to design a custom user interface that reflected the high-end nature of the brand while also implementing dynamic routing and integrating with a backend API to manage bookings and user data.",
    challenge: "The biggest challenge was ensuring that the application was both visually appealing and highly functional. I had to balance the need for a sophisticated design with the technical requirements of building a robust and scalable application. Additionally, integrating with the backend API and handling complex data structures was a significant hurdle. I also had to ensure that the application was responsive and provided a seamless user experience across all devices.",
    solution: "I focused on creating a clean and elegant design that aligned with the brand's identity while also implementing best practices for React development. I utilized React Router for dynamic routing and worked closely with the backend team to ensure smooth integration with the API. I also implemented responsive design techniques to ensure the application looked great on all screen sizes.",
    technologies: ["Vite", "React", "TypeScript", "Tailwind CSS", "REST API", "Figma"]
  },
  {
    id: "4",
    title: " CSS Frameworks - FED2",
    description: "Rizz zone is a modern social media platform designed for users to share their thoughts, photos, and videos with friends and followers. The platform features a clean and intuitive interface, allowing users to easily navigate through their feed, post updates, and interact with others.",
    imageUrl: "../RizzZone.png",
    imageAlt: "Placeholder image for the Rizz Zone project",
    LiveUrl: "https://fed2-js-meratr-saraal-ca.netlify.app/",
    RepoUrl: "https://github.com/ReZvanYY/FED2-JS-MeratR-SaraAl/tree/Merat-R-CSS-Workflow-FED2",
    client: "Noroff",
    year: "2025",
    caption: "Modern social media platform for sharing thoughts and content.",
    overview: "This project was an opportunity to explore the capabilities of modern CSS frameworks in creating a dynamic and engaging user interface. I focused on implementing a responsive design that adapts to different screen sizes while maintaining a consistent and visually appealing aesthetic.",
    challenge: "The main challenge was ensuring that the application was both visually appealing and highly functional. I had to balance the need for a sophisticated design with the technical requirements of building a robust and scalable application. Additionally, integrating with the backend API and handling complex data structures was a significant hurdle.",
    solution: "I utilized modern CSS frameworks to create a clean and intuitive user interface that provided a seamless user experience. I implemented responsive design techniques to ensure the application looked great on all screen sizes and worked closely with the backend team to ensure smooth integration with the API.",
    technologies: ["JavaScript", "Tailwind CSS", "REST API"]
  }
];