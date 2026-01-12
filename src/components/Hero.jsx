import React from "react";
import { Download, Mail, Github, Linkedin, ArrowDown } from "lucide-react";

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Abhishek_Kurhade_Resume.pdf";
    link.download = "Abhishek_Kurhade_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-blue-900">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-200/30 dark:bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-200/30 dark:bg-purple-500/10 rounded-full blur-3xl animate-pulse animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-200/20 dark:bg-pink-500/5 rounded-full blur-3xl animate-pulse animation-delay-4000 transform -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 text-center relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Name */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-light mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Abhishek Kurhade
            </span>
          </h1>

          {/* Role */}
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            Software Developer focused on MERN & Problem Solving
          </p>

          {/* Summary */}
          <p className="text-base sm:text-lg md:text-2xl text-gray-600 dark:text-gray-400 mb-10 sm:mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            Final-year B.Tech IT student focused on building clean, scalable web
            applications using the MERN stack. Strong fundamentals in C++ and
            Data Structures, actively seeking entry-level Full stack development
            roles.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-14 sm:mb-16">
            <button
              onClick={handleDownloadResume}
              className="group px-8 sm:px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1"
            >
              <span className="flex items-center justify-center">
                <Download
                  size={20}
                  className="mr-3 group-hover:animate-bounce"
                />
                Download Resume
              </span>
            </button>

            <button
              onClick={() => scrollToSection("contact")}
              className="group px-8 sm:px-10 py-4 border-2 border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400 rounded-full hover:bg-blue-600 hover:text-white transition transform hover:-translate-y-1"
            >
              <span className="flex items-center justify-center">
                <Mail size={20} className="mr-3 group-hover:animate-pulse" />
                Contact Me
              </span>
            </button>
          </div>

          {/* Socials */}
          <div className="flex justify-center gap-6 sm:gap-8 flex-wrap">
            <a
              href="https://github.com/abhi19833"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full bg-white/80 dark:bg-gray-400/80 shadow hover:scale-110 transition"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/abhishek-kurhade-7b3165252/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full bg-white/80 dark:bg-gray-400/80 shadow hover:scale-110 transition"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:abhishekkurhade04@email.com"
              className="p-4 rounded-full bg-white/80 dark:bg-gray-400/80 shadow hover:scale-110 transition"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>

        {/* Scroll */}
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2">
          <button
            onClick={() => scrollToSection("about")}
            className="flex flex-col items-center text-blue-500"
          >
            <span className="text-sm opacity-70 mb-2">Scroll Down</span>
            <ArrowDown size={24} className="animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
