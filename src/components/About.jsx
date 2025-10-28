import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="py-20 px-6 max-w-3xl mx-auto">
      <motion.h2
        className="text-3xl font-bold text-center mb-12"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <span className="text-red-600">About Me</span>
      </motion.h2>

      <div className="space-y-6">
<motion.p
          className="text-gray-700 text-lg"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
        >
          💡 A highly motivated and talented <span className="font-semibold">Artificial Intelligence major</span> with a passion for programming and exploring technology, with domain knowledge in <span className="text-blue-600">AI and Full Stack Development</span>.
        </motion.p>

        <motion.p
          className="text-gray-700 text-lg"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
        >
          💻 A <span className="font-semibold">Full Stack Developer</span> with a passion for building intuitive and scalable web applications using modern technologies.
        </motion.p>

        <motion.p
          className="text-gray-700 text-lg"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
        >
          🤖 <span className="font-semibold">AI & Data Science practitioner</span>, experienced in building intelligent systems like smart summarizers and recognition models, turning data into actionable insights.
        </motion.p>

        <motion.p
          className="text-gray-700 text-lg"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
        >
          🤝 A <span className="font-semibold">collaborative problem-solver</span> with strong communication skills, passionate about transforming ideas into real-world solutions that make an impact.
        </motion.p>

        

        <motion.p
          className="text-gray-700 text-lg"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
        >
          📈 <span className="font-semibold">Quick learner</span>, constantly exploring new technologies and frameworks to enhance skills and drive innovation.
        </motion.p>
      </div>
    </section>
  );
}

export default About;
