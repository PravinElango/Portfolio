import { motion } from "framer-motion";

function Education() {
  const educationData = [
    {
      degree: "B.Tech in Artificial Intelligence and Data Science",
      institution: "KGISL Institute of Technology, Coimbatore",
      year: "2022 - 2026",
      details: "CGPA - 7.78",
    },
    {
      degree: "Higher Secondary",
      institution: "Govt Higher Secondary School, Erode",
      year: "2020 - 2022",
      details: "Grade - 76%",
    },
    {
      degree: "SSLC",
      institution: "Sengunthar Vidhyala Matriculation School, Erode",
      year: "2020",
      details: "Grade - 82%",
    },
  ];

  return (
    <motion.section
      id="education"
      className="py-20 px-6 max-w-4xl mx-auto "
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold text-center mb-10 text-red-600">Education</h2>
      <div className="space-y-6">
        {educationData.map((edu, index) => (
          <motion.div
            key={index}
            className="bg-white shadow rounded-lg p-6 border-l-4 border-blue-600"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-xl font-semibold">{edu.degree}</h3>
            <p className="text-gray-700">{edu.institution}</p>
            <span className="text-gray-500 text-sm">{edu.year}</span>
            <p className="mt-2 text-gray-600">{edu.details}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Education;
