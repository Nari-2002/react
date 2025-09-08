// projects.js

const projects = [
  {
    title: "PDF Student Assistant",
    description:
      "A Streamlit app with Firebase authentication, Firestore integration, Gemini via LangChain, and FAISS for document-based Q&A, summarization, and key concept extraction. Includes persistent login with cookies.",
    techStack: ["Streamlit", "Firebase", "LangChain", "Gemini API", "FAISS"],
    year: 2025,
  },
  {
    title: "College Placement System",
    description:
      "A placement management system built with FastAPI and MySQL. Implements JWT authentication, user roles (Student, Admin, TPO), and CRUD operations for users, jobs, and applications.",
    techStack: ["FastAPI", "MySQL", "JWT"],
    year: 2025,
  },
  {
    title: "StudyBud Platform",
    description:
      "A collaborative learning platform with chat rooms, user authentication, template rendering, and secure session management.",
    techStack: ["Django", "SQLite"],
    year: 2023,
  },
  {
    title: "E-Voting Application",
    description:
      "An online voting platform with authentication. Built using Flask and MySQL, with HTML, CSS, and Bootstrap for frontend.",
    techStack: ["Flask", "MySQL", "HTML", "CSS", "Bootstrap"],
    github: "https://github.com/Nari-2002/Voting-project.git",
    year: 2023,
  },
  {
    title: "Dynamic To-Do List App",
    description:
      "A dynamic To-Do List app built with Flask and MySQL, implementing CRUD functionality, user authentication, and an intuitive UI.",
    techStack: ["Flask", "MySQL"],
    year: 2024,
  },
  {
    title: "Multi-Class Lung Disease Classification",
    description:
      "A deep learning model using InceptionV3 to classify Tuberculosis, COVID-19, and Pneumonia from chest X-rays with 94% accuracy. Published in the Industrial Engineering Journal.",
    techStack: ["TensorFlow", "Keras", "Python"],
    publication:
      "https://doi.org/10.36893/IEJ.2025.V52I2.011",
    year: 2024,
  },
  {
    title: "Restaurant Table Booking Website",
    description:
      "A Flask-based web app where restaurant owners can log in, add tables, specify chair numbers, and design layouts.",
    techStack: ["Flask", "HTML", "CSS", "Bootstrap"],
    year: 2025,
  },
  {
    title: "AI-Based Medical Diagnosis System",
    description:
      "A Streamlit application for AI-driven medical diagnosis predictions, replacing Flask implementation.",
    techStack: ["Streamlit", "Machine Learning"],
    year: 2025,
  }
];

export default projects;
