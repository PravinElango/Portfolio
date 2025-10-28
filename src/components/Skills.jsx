import { motion } from "framer-motion";

function Skills() {
  return (
    <motion.section
      id="skills"
      className="py-20 px-6 max-w-4xl mx-auto"
      initial={{ opacity: 0, x: 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold text-center mb-6  text-red-600">Skills</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {/* Programming Languages */}
        <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg">Python</span>
        <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg">C</span>

        {/* Web Technologies */}
        <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg">HTML</span>
        <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg">CSS</span>

        {/* Database Systems */}
        <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg">SQL</span>

        {/* Libraries & Frameworks */}
        <span className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg">TensorFlow</span>
        <span className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg">OpenCV</span>
        <span className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg">FastAPI</span>
        <span className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg">Django</span>

        {/* Tools */}
        <span className="px-4 py-2 bg-pink-100 text-pink-700 rounded-lg">VS Code</span>
        <span className="px-4 py-2 bg-pink-100 text-pink-700 rounded-lg">GitHub</span>
        <span className="px-4 py-2 bg-pink-100 text-pink-700 rounded-lg">Figma</span>

        {/* Soft Skills */}
        <span className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg">Problem Solving</span>
        <span className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg">Team Player</span>
        <span className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg">Adaptability</span>
      </div>
    </motion.section>
  );
}

export default Skills;
