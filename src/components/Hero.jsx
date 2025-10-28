import { motion } from "framer-motion";

function Hero() {
  // Animation Variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.3 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <motion.section
      id="home"
      className="flex flex-col md:flex-row items-center justify-center min-h-screen px-6 md:px-20 bg-gradient-to-r from-red-50 to-white"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* Profile Image */}
      <motion.div
        className="w-48 h-48 md:w-64 md:h-64 mb-6 md:mb-0 md:mr-12 flex-shrink-0 rounded-full overflow-hidden shadow-[0_0_25px_rgba(255,10,100,0.6)] border-4 border-white hover:scale-105 transition-transform duration-300"
        variants={item}
      >
        <img
          src="/Profile.jpg" // place your image in public folder
          alt="Pravin E"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Text Content */}
      <motion.div className="text-center md:text-left" variants={container}>
        <motion.h1
          className="text-4xl md:text-5xl font-bold mb-4 text-gray-900"
          variants={item}
        >
          Hi, I'm <span className="text-red-600">Pravin E</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-gray-700 mb-6"
          variants={item}
        >
          AI & Data Science Engineer | Full Stack Developer
        </motion.p>

        <motion.p
          className="text-gray-600 max-w-md mb-6"
          variants={item}
        >
          I build innovative applications and solve real-world problems using AI
          and full-stack development.
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
          variants={item}
        >
          <a
            href="/resume.pdf"
            download="Pravin_E_Resume.pdf"
            className="px-6 py-3 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 hover:scale-105 transition duration-300 text-center"
          >
            Download Resume
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border-2 border-red-600 text-red-600 rounded-lg shadow hover:bg-red-50 hover:scale-105 transition duration-300 text-center"
          >
            View Resume
          </a>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

export default Hero;
