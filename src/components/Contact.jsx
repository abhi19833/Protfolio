import React, { useState } from "react";
import { Send, MessageCircle } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitStatus, setSubmitStatus] = useState(""); // "success" | "error"

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/abhishekkurhade04@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch (err) {
      setSubmitStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 px-4 sm:px-6 bg-white dark:bg-gray-900"
    >
      <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
        <h2 className="text-4xl sm:text-5xl font-extralight text-gray-900 dark:text-white mb-4 sm:mb-6">
          Get In{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Touch
          </span>
        </h2>
        <p className="text-base sm:text-xl text-gray-600 dark:text-gray-400">
          I’m open to internships, collaborations, or just talking tech. Feel
          free to say hi!
        </p>
      </div>

      <div className="max-w-3xl mx-auto bg-white/80 dark:bg-gray-800/80 backdrop-blur p-6 sm:p-10 rounded-3xl shadow-2xl relative">
        <div className="flex items-center space-x-3 mb-6 sm:mb-8">
          <MessageCircle
            size={26}
            className="text-blue-600 dark:text-blue-400"
          />
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white">
            Send Message
          </h3>
        </div>

        {submitStatus === "success" ? (
          <div className="p-5 sm:p-6 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 rounded-2xl text-center border border-green-200 dark:border-green-800">
            <div className="flex items-center justify-center space-x-2">
              <span className="text-2xl">✅</span>
              <span className="font-medium text-sm sm:text-base">
                Thank you! Your message has been sent.
              </span>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your Name"
              className="w-full px-5 sm:px-6 py-3.5 sm:py-4 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-2xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Email Address"
              className="w-full px-5 sm:px-6 py-3.5 sm:py-4 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-2xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              placeholder="Your Message"
              className="w-full px-5 sm:px-6 py-3.5 sm:py-4 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-2xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 resize-none"
            />

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-2xl"
            >
              <Send size={20} className="mr-3" />
              Send Message
            </button>

            {submitStatus === "error" && (
              <div className="p-4 mt-4 bg-red-100 dark:bg-red-800 text-red-800 dark:text-red-200 rounded-lg text-center text-sm sm:text-base">
                ❌ Something went wrong. Please try again.
              </div>
            )}
          </form>
        )}
      </div>
    </section>
  );
};

export default Contact;
