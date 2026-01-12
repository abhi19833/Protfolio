import React from "react";
import { Download, FileText } from "lucide-react";

const Resume = () => {
  return (
    <section
      id="resume"
      className="py-32 bg-white dark:bg-gray-900 relative overflow-hidden"
    >
      {/* Background blur */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-200/10 dark:bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-200/10 dark:bg-purple-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-16">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-8 shadow-2xl">
              <FileText size={40} className="text-white" />
            </div>

            <h2 className="text-5xl font-light text-gray-900 dark:text-white mb-6">
              My{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Resume
              </span>
            </h2>

            <p className="text-lg text-gray-600 dark:text-gray-400">
              Download my resume to learn more about my skills and projects.
            </p>
          </div>

          {/* Download Button (DEPLOY SAFE) */}
          <a
            href="/Abhishek_Kurhade_Resume.pdf"
            download="Abhishek_Kurhade_Resume.pdf"
            className="group inline-flex items-center px-12 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-2xl hover:-translate-y-2 hover:scale-105 text-lg"
          >
            <Download size={24} className="mr-4 group-hover:animate-bounce" />
            Download Resume (PDF)
          </a>
        </div>
      </div>
    </section>
  );
};

export default Resume;
