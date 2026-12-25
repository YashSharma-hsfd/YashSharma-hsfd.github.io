/**
 * Single source of truth for who the site is about.
 * Placeholders are prefixed TODO_ so a grep finds every one.
 */
export const profile = {
  name: "Yash Sharma",
  role: "Data Science, MSc",
  location: "Fulda, Germany",
  email: "yash.sharma0664@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/yash-sharma-077411209/",
    github: "https://github.com/YashSharma-hsfd",
  },
  statement: "Models that survive out-of-sample.",
  intro:
    "I build machine learning systems end to end, from the SQL that assembles the data to the model that goes in front of a decision. MSc Data Science at Hochschule Fulda, previously a Computer Science engineering degree and two machine learning internships.",
  seeking:
    "I’m looking for working student roles and internships in applied machine learning or data analysis in Germany.",

  education: [
    {
      programme: "MSc, Data Science",
      institution: "Hochschule Fulda",
      place: "Fulda, Germany",
      from: "Apr 2025",
      to: "present",
    },
    {
      programme: "BTech, Computer Science and Engineering",
      institution: "Rajasthan Technical University",
      place: "Rajasthan, India",
      from: "2020",
      to: "2024",
    },
  ],

  experience: [
    {
      title: "Machine Learning Intern",
      org: "ITonic Labs",
      place: "Remote",
      from: "Jul 2023",
      to: "Sep 2023",
      summary:
        "Generative AI features built on LangChain: prompt design, chain composition and integration into existing services. Built a document question-generation module that produces a user-defined number of questions from an uploaded document, handling extraction, chunking and context selection so output stays grounded in the source.",
    },
    {
      title: "Machine Learning Intern",
      org: "MTBOW",
      place: "Delhi, India, remote",
      from: "Jan 2023",
      to: "Mar 2023",
      summary:
        "Used the YouTube Data API to collect real-time statistics and metadata for over 1,500 trending videos in India by genre, then cleaned and structured the result into the dataset used for trend analysis across content categories.",
    },
  ],

  tools: [
    { group: "Languages", items: ["Python", "SQL", "C++"] },
    {
      group: "Modelling",
      items: ["scikit-learn", "PyTorch", "TensorFlow", "Keras", "statsmodels", "SciPy", "SHAP"],
    },
    {
      group: "Methods",
      items: ["Regression", "Classification", "Genetic algorithms", "Reinforcement learning", "Deep learning"],
    },
    { group: "MLOps", items: ["MLflow", "DVC", "AutoML", "Git"] },
    { group: "Data", items: ["Supabase", "REST APIs", "pandas", "NumPy"] },
    { group: "Visualisation", items: ["Streamlit", "Plotly", "Matplotlib", "Seaborn"] },
    {
      group: "Generative AI",
      items: [
        "LangChain",
        "Hugging Face Transformers",
        "LlamaIndex",
        "Mistral",
        "ChromaDB",
        "Hybrid retrieval",
        "GraphRAG",
        "RAGAS",
      ],
    },
    { group: "Spoken", items: ["English", "Hindi", "German (A2)"] },
  ],
} as const
