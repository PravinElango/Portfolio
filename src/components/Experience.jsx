import { motion } from "framer-motion";

function Experience() {
  const experienceData = [
    {
      role: "Django Frontend Developer Intern",
      company: "Clover Technologies",
      year: "August 2024",
      details:
        "Developed simple web applications using Django, handling both backend and frontend tasks. Led a 4-member team for UI development, debugging, and task management. Gained hands-on experience in Django, team collaboration, and project management.",
    },
    {
      role: "AI/ML Intern",
      company: "InternPe",
      year: "June 2024",
      details:
        "Worked on AI/ML projects, developing and training machine learning models. Performed data preprocessing and analysis on real-world datasets. Gained practical experience with Python, data science, and deep learning tools.",
    },
  ];

  // Framer Motion variants for staggered animation
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2, // each child appears 0.2s after previous
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <motion.section
      id="experience"
      className="py-20 px-6 max-w-4xl mx-auto"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={containerVariants}
    >
      <h2 className="text-3xl font-bold text-center mb-10 text-red-600" >Experience</h2>
      <div className="space-y-6">
        {experienceData.map((exp, index) => (
          <motion.div
            key={index}
            className="bg-white shadow rounded-lg p-6 border-l-4 border-purple-600"
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-xl font-semibold">{exp.role}</h3>
            <p className="text-gray-700">{exp.company}</p>
            <span className="text-gray-500 text-sm">{exp.year}</span>
            <p className="mt-2 text-gray-600">{exp.details}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Experience;
