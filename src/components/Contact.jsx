import { motion } from "framer-motion";
import { FaPhone, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <motion.section
      id="contact"
      className="py-20 bg-gray-100 text-center"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold mb-6  text-red-600">Contact Me</h2>
      <p className="mb-10 max-w-xl mx-auto">
        I'd love to hear from you! Whether you have a question or just want to connect, feel free to reach out.
      </p>

      <div className="flex flex-col items-center gap-4 text-lg">
        <p className="flex items-center gap-2">
          <FaPhone  /> +91 9791540445
        </p>
        <p className="flex items-center gap-2">
          <FaEnvelope  /> 
          <a 
            href="mailto:pravinelango66@gmail.com" 
            
          >
            pravinelango66@gmail.com
          </a>
        </p>
        <p className="flex items-center gap-2">
          <FaGithub  /> 
          <a 
            href="https://github.com/PravinElango" 
            target="_blank"
            rel="noopener noreferrer"
          >
            Github
          </a>
        </p>
        <p className="flex items-center gap-2">
          <FaLinkedin  /> 
          <a 
            href="https://linkedin.com/in/pravin-e-983502266" 
            target="_blank"
            rel="noopener noreferrer"
            
          >
            Linkedin
          </a>
        </p>
      </div>
    </motion.section>
  );
}

export default Contact;
