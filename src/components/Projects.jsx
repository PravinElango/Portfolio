import { motion } from "framer-motion";

function Projects() {
  return (
    <motion.section
      id="projects"
      className="py-20 bg-gray-100 px-6"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold text-center mb-10  text-red-600">Projects</h2>
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {/* Project 1 */}
        <motion.div
          className="bg-white p-6 rounded-xl shadow hover:shadow-lg flex flex-col"
          whileHover={{ scale: 1.05 }}
        >
          <div className="flex-1">
            <h3 className="text-xl font-semibold">AI Terms & Conditions Summarizer</h3>
            <p className="text-gray-600 mt-2">
              <span className="font-semibold">Tech Stack:</span> Python, FastAPI, Hugging Face Transformers, LLM, BART
            </p>
            <ul className="list-disc list-inside text-gray-600 mt-2">
              <li>Built an AI-powered system to condense lengthy Terms and Conditions into clear summaries, improving user understanding by 80%.</li>
              <li>Used transformer models (BART/T5) for accurate summarization with ~90% accuracy.</li>
              <li>Deployed FastAPI backend for real-time responses and integrated LLMs for key point extraction.</li>
            </ul>
          </div>
          <a
            href="https://github.com/PravinElango/Terms-and-Conditions-Summarizer"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-center"
          >
            View on GitHub
          </a>
        </motion.div>

        {/* Project 2 */}
        <motion.div
          className="bg-white p-6 rounded-xl shadow hover:shadow-lg flex flex-col"
          whileHover={{ scale: 1.05 }}
        >
          <div className="flex-1">
            <h3 className="text-xl font-semibold">Handwritten Digit Recognition System</h3>
            <p className="text-gray-600 mt-2">
              <span className="font-semibold">Tech Stack:</span> HTML, CSS, Python, scikit-learn, TensorFlow/Keras
            </p>
            <ul className="list-disc list-inside text-gray-600 mt-2">
              <li>Developed a machine learning model to accurately classify handwritten digits from the MNIST dataset, achieving 98%+ accuracy using CNN.</li>
              <li>Trained, fine-tuned, and validated models using confusion matrices, accuracy, and F1-score for performance evaluation.</li>
            </ul>
          </div>
          <a
            href="https://github.com/PravinElango/Handwritten_character_recognition"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-center"
          >
            View on GitHub
          </a>
        </motion.div>

        {/* Project 3 */}
        <motion.div
          className="bg-white p-6 rounded-xl shadow hover:shadow-lg flex flex-col"
          whileHover={{ scale: 1.05 }}
        >
          <div className="flex-1">
            <h3 className="text-xl font-semibold">Vision Language AI for Automated Interpretation of medical images</h3>
            <p className="text-gray-600 mt-2">
              <span className="font-semibold">Tech Stack:</span> Python, OpenCV, TensorFlow/Keras, NLP
            </p>
            <ul className="list-disc list-inside text-gray-600 mt-2">
              <li>Built a system to analyze scan images and generate automated medical reports.</li>
              <li>Used deep learning models for accurate detection of anomalies in scans.</li>
              <li>Implemented NLP techniques to convert model predictions into structured textual reports.</li>
            </ul>
          </div>
          <a
            href="https://github.com/PravinElango/Xray-Scan-Report-Generator"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-center"
          >
            View on GitHub
          </a>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Projects;
