import React from "react";
import profile from "../assets/Abhishek_Kurhade_Photo.jpg";
import {
  Atom,
  Server,
  Network,
  Database,
  Palette,
  Cpu,
  Brain,
  Cloud,
  Boxes,
  Github,
  GitBranch,
  CloudCog,
  Code2,
  Table,
} from "lucide-react";

const About = () => {
  const skills = [
    {
      name: "React",
      color: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300",
      icon: <Atom size={16} />,
    },
    {
      name: "Node.js",
      color:
        "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
      icon: <Server size={16} />,
    },
    {
      name: "Express.js",
      color: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800/40 dark:text-zinc-300",
      icon: <Network size={16} />,
    },
    {
      name: "MongoDB",
      color:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
      icon: <Database size={16} />,
    },
    {
      name: "Tailwind CSS",
      color: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300",
      icon: <Palette size={16} />,
    },
    {
      name: "C++",
      color:
        "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
      icon: <Cpu size={16} />,
    },
    {
      name: "Data Structures & Algorithms",
      color:
        "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
      icon: <Brain size={16} />,
    },
    {
      name: "Vercel",
      color: "bg-black text-white dark:bg-gray-200/30 dark:text-black",
      icon: <Cloud size={16} />,
    },
    {
      name: "OOPs",
      color: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300",
      icon: <Boxes size={16} />,
    },
    {
      name: "GitHub",
      color:
        "bg-slate-100 text-slate-700 dark:bg-slate-800/40 dark:text-slate-300",
      icon: <Github size={16} />,
    },
    {
      name: "Git",
      color: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
      icon: <GitBranch size={16} />,
    },
    {
      name: "Render",
      color:
        "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300",
      icon: <CloudCog size={16} />,
    },
    {
      name: "JavaScript",
      color:
        "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300",
      icon: <Code2 size={16} />,
    },
    {
      name: "SQL",
      color: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300",
      icon: <Table size={16} />,
    },
  ];

  return (
    <section
      id="about"
      className="py-24 sm:py-32 bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-800 dark:via-gray-800 dark:to-purple-900 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-0 left-0 w-72 h-72 sm:w-96 sm:h-96 bg-blue-200/20 dark:bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 h-72 sm:w-96 sm:h-96 bg-purple-200/20 dark:bg-purple-500/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 sm:gap-20 items-center">
          {/* Image */}
          <div className="text-center lg:text-left">
            <div className="relative group">
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 mx-auto lg:mx-0 rounded-3xl shadow-2xl overflow-hidden">
                <img
                  src={profile}
                  alt="Abhishek Kurhade"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8 sm:space-y-10">
            <div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-gray-900 dark:text-white mb-6 sm:mb-8">
                About{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Me
                </span>
              </h2>

              <div className="space-y-5 sm:space-y-6 text-base sm:text-lg leading-relaxed">
                <p className="text-gray-700 dark:text-gray-300">
                  I am Abhishek, a final-year B.Tech IT student with a
                  stronginterest in software development and Full stack
                  development.I primarily work with the{" "}
                  <strong>MERN stack</strong> and enjoy building clean,
                  responsive, and practical web applications.
                </p>

                <p className="text-gray-700 dark:text-gray-300">
                  Alongside development, I actively practice{" "}
                  <strong>Data Structures and Algorithms in C++</strong> to
                  improve problem-solving and logical thinking. I am currently
                  looking for entry level <strong>full stack roles</strong>{" "}
                  where I can contribute, learn, and grow as an engineer.
                </p>
              </div>
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-xl sm:text-2xl font-light text-gray-900 dark:text-white mb-5 sm:mb-6">
                Technical Skills
              </h3>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full font-medium text-xs sm:text-sm ${skill.color} transition hover:scale-110`}
                  >
                    {skill.icon}
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>

            {/* DSA */}
            <div>
              <h3 className="text-xl sm:text-2xl font-light text-gray-900 dark:text-white mb-4 mt-8 sm:mt-10">
                Problem Solving
              </h3>
              <ul className="text-gray-700 dark:text-gray-300 list-disc pl-6 space-y-2 text-sm sm:text-base">
                <li>
                  Solved <strong>200+</strong>
                </li>
                <li>
                  Regular practice on
                  <strong> GeeksforGeeks</strong>.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
