import React from "react";
import { Github, ExternalLink } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "TripFlux",
      duration: "Aug 2024 – Sep 2024",
      description: "Personal Travel Planning Platform",
      highlights: [
        " Developed a full-stack travel planning platform enabling users to create and organize trips with status tracking (visited, ongoing, wishlist).",
        "Built features for expense tracking, travel notes, and photo uploads to capture and maintain complete travel records.",
        "Built dynamic travel planning features that generate itineraries, packing lists, and budget suggestions using user preferences.",
        " Implemented secure user authentication using JWT with protected routes to ensure data privacy. ",
        "Deployed the frontend on Vercel and the backend on Render, ensuring scalability and real-world usability. ",
      ],
      techStack: [
        "React.js",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "Cloudinary",
        "Ai API",
      ],
      githubUrl: "https://github.com/abhi19833/TripFlux",
      liveUrl: "", // add if you want to show live link
    },
    {
      title: "Milesto – Project Management Web Application",
      duration: "Mar 2025 – May 2025",
      description:
        "A project management system designed to manage milestones, tasks, and deadlines for academic projects. The application supports team collaboration, role-based access, and AI-powered insights to analyze progress and identify potential risks.",
      highlights: [
        "Developed a full-stack task and workflow platform with role-based access (Lead / Member).",
        "  Built REST APIs for project, task, document, and user management using Node.js and Express.",
        "Integrated AI-based analysis to identify task delays and progress risks.",
        "Implemented secure authentication, dashboards, and real-time status updates.",
        "Designed a scalable backend architecture following the MVC pattern.",
      ],
      techStack: [
        "React.js",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "Cloudinary",
        "Ai API",
      ],
      githubUrl: "https://github.com/abhi19833/Milesto",
      liveUrl: "",
    },
  ];

  return (
    <section id="projects" className="py-24 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 dark:text-white mb-4">
              Featured{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Full-stack projects demonstrating real-world application
              development, secure authentication, AI integration, and scalable
              backend design.
            </p>
          </div>

          {/* Projects */}
          <div className="grid md:grid-cols-2 gap-10">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-7 hover:shadow-xl transition"
              >
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                  {project.duration}
                </p>

                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                <ul className="list-disc pl-5 text-sm text-gray-600 dark:text-gray-400 mb-5 space-y-1">
                  {project.highlights.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition"
                  >
                    <Github size={16} className="mr-2" />
                    Source Code
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition"
                    >
                      <ExternalLink size={16} className="mr-2" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
