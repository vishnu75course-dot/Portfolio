export const person = {
  name: 'Vishnu Prasath S',
  email: 's.vishnuprasath75@gmail.com',
  location: 'Tiruchirappalli, Tamil Nadu, India',
  github: 'https://github.com/vishnu75course-dot',
  linkedin: 'https://linkedin.com/in/s-vishnu-prasath',
  resume: '/resume/Vishnu_Prasath_S_AI_ML_Engineer_Resume.pdf',
  portrait: '/images/portrait.webp',
  titles: ['AI/ML Engineer', 'Generative AI Developer', 'Machine Learning Enthusiast', 'Python Developer'],
  objective: 'I am a final-year B.Tech Artificial Intelligence and Data Science student passionate about Artificial Intelligence, Machine Learning, Generative AI, and Large Language Models. I enjoy developing intelligent applications using Python, LangChain, Retrieval-Augmented Generation (RAG), and Machine Learning. My goal is to build practical AI solutions that solve real-world problems and grow as an AI/ML Engineer.',
}

export const skills = [
  { category: 'Programming', icon: 'code', items: ['Python', 'HTML5', 'CSS3', 'JavaScript'] },
  { category: 'AI & Machine Learning', icon: 'brain', items: ['Machine Learning', 'Generative AI', 'Large Language Models', 'RAG', 'LangChain', 'Fine-Tuning', 'Predictive Modeling', 'Exploratory Data Analysis'] },
  { category: 'Database', icon: 'database', items: ['MySQL', 'PostgreSQL', 'Supabase'] },
  { category: 'Data Analytics', icon: 'chart', items: ['Power BI', 'Microsoft Excel', 'Data Cleaning', 'Data Visualization'] },
  { category: 'Developer Tools', icon: 'tools', items: ['Git', 'GitHub', 'APIs', 'Cloud Computing'] },
  { category: 'Soft Skills', icon: 'people', items: ['Problem-Solving', 'Analytical Thinking', 'Communication', 'Teamwork', 'Quick Learning'] },
]

export type Project = {
  title: string
  short: string
  type: 'chat' | 'finance' | 'web'
  technologies: string[]
  description: string
  problem: string
  objective: string
  implementation: string
  features: string[]
  architecture: string[]
  repository?: string
  demo?: string
}

export const projects: Project[] = [
  {
    title: 'AI Chatbot Using Retrieval-Augmented Generation',
    short: 'RAG AI Chatbot',
    type: 'chat',
    technologies: ['Python', 'LangChain', 'RAG', 'LLM'],
    description: 'An AI chatbot that retrieves knowledge-base information and uses an LLM to answer questions with grounded context.',
    problem: 'A general-purpose language model may lack the specific information in a knowledge base.',
    objective: 'Answer document-based questions using relevant source content.',
    implementation: 'Built a Python and LangChain retrieval workflow and integrated an LLM to generate responses from retrieved context.',
    features: ['Knowledge-base retrieval', 'LLM integration', 'Context-grounded responses', 'Document-based question answering'],
    architecture: ['Question', 'Retrieval', 'Context + LLM', 'Answer'],
    repository: 'https://github.com/vishnu75course-dot/GEN-AI-Chatbot',
  },
  {
    title: 'AI Finance Management and Tracker',
    short: 'AI Finance Tracker',
    type: 'finance',
    technologies: ['Python', 'Machine Learning', 'Data Visualization'],
    description: 'A finance tracker that categorizes transactions and generates predictive spending insights for monthly budget monitoring.',
    problem: 'Manual expense tracking makes it difficult to spot spending patterns and monitor budgets.',
    objective: 'Make spending information easier to categorize, visualize, and use for budgeting.',
    implementation: 'Developed a Python tracker with transaction categorization, machine learning models for spending insights, and data visualizations.',
    features: ['Expense categorization', 'Predictive spending insights', 'Monthly budget monitoring', 'Financial data visualization'],
    architecture: ['Transactions', 'Categorization', 'Predictive model', 'Insights'],
    repository: 'https://github.com/vishnu75course-dot/finance-management',
    demo: 'https://finance-management-2sol.vercel.app/',
  },
  {
    title: 'IT Company Website with Admin Dashboard',
    short: 'IT Company Website',
    type: 'web',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Supabase', 'PostgreSQL'],
    description: 'A responsive IT company website with a database-backed content layer and an admin dashboard.',
    problem: 'An IT company needs a responsive public website and a way to manage its content.',
    objective: 'Provide a cross-device web experience with a database-backed admin interface.',
    implementation: 'Designed and developed the website with HTML, CSS, and JavaScript, using Supabase and PostgreSQL for the content layer and admin dashboard.',
    features: ['Responsive website', 'Admin dashboard', 'Database-backed content', 'Supabase integration'],
    architecture: ['Website / Admin', 'JavaScript', 'Supabase', 'PostgreSQL'],
    repository: 'https://github.com/vishnu75course-dot/techconnect-it-service-management',
    demo: 'https://techconnect-it-service-management.vercel.app/',
  },
]

export const experience = [
  { role: 'Artificial Intelligence and Machine Learning Intern', company: 'Marcello Tech', dates: 'June 2026 – July 2026', description: 'Completed intensive training in AI/ML fundamentals, model development workflows, and real-world AI application design.' },
  { role: 'Web Development Intern', company: 'Greensoft Groups', dates: 'June 2025 – July 2025', description: 'Built and deployed responsive web pages using HTML, CSS, and JavaScript with cross-device compatibility.' },
  { role: 'Data Analytics Intern', company: 'NoviTech R&D Private Limited', dates: 'July 2024 – August 2024', description: 'Collected, cleaned, and analyzed real-world datasets, performed Exploratory Data Analysis, and developed interactive Power BI dashboards.' },
]

export const education = [
  { degree: 'B.Tech Artificial Intelligence and Data Science', institution: 'CARE College of Engineering, Tiruchirappalli', dates: '2023 – 2027', result: 'CGPA 7.68' },
  { degree: 'Higher Secondary', institution: 'Government Special Higher Secondary School, Tiruchirappalli', dates: '2022 – 2023', result: '75%' },
]

export const certifications = [
  { title: 'Cloud Computing', organization: 'NPTEL, IIT Kharagpur', detail: 'Elite · Score: 84% · July–October 2026' },
  { title: 'Artificial Intelligence MasterClass', organization: 'NoviTech R&D Pvt Ltd', detail: 'Artificial Intelligence MasterClass' },
  { title: 'Data Analytics Internship Certification', organization: 'NoviTech R&D Pvt Ltd', detail: 'Data Analytics Internship Certification' },
  { title: 'Data Analyst Certification', organization: '', detail: 'Data Analyst Certification' },
  { title: 'Data Science Foundation Certification', organization: '', detail: 'Data Science Foundation Certification' },
  { title: 'Introduction to Generative AI', organization: '', detail: 'Introduction to Generative AI' },
]
