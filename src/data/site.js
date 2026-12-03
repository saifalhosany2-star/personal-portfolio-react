// Personalize this file before publishing. The contact email is a placeholder.
export const profile = {
  name: 'Noor Imran',
  initials: 'NI',
  title: 'Computer Science Graduate & Master’s Student',
  focus: 'Software Development · Data Science · NLP',
  location: 'Iraq',
  email: 'your.email@example.com', // TODO: Replace with a real public contact email.
  github: 'https://github.com/saifalhosany2-star',
  intro: 'I turn ideas into practical digital experiences, combining careful software engineering with curiosity about data and language.',
  biography: 'I have a background in Computer Science from the University of Babylon and continue my academic development through master’s studies at Ural Federal University. My project work spans React web applications, machine learning experiments, and natural language processing. I enjoy breaking complex problems into useful, well-documented solutions.',
  skills: [
    { group: 'Frontend', items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design'] },
    { group: 'Programming & Data', items: ['Python', 'Pandas', 'Data Analysis', 'Machine Learning'] },
    { group: 'Tools & Workflow', items: ['Git & GitHub', 'VS Code', 'Google Colab', 'Jupyter Notebooks'] },
    { group: 'NLP', items: ['Text Preprocessing', 'spaCy', 'Sentiment Analysis', 'Model Evaluation'] }
  ]
};

export const projects = [
  {
    id: 'smartstore',
    number: '01',
    eyebrow: 'Web application',
    title: 'SmartStore React MVP',
    description: 'A lightweight inventory-management interface supporting product creation, editing, deletion, live search, low-stock alerts, and an inventory dashboard.',
    technologies: ['React', 'Vite', 'JavaScript', 'CSS'],
    url: 'https://github.com/saifalhosany2-star/Smartstore_react_mvp',
    status: 'Completed coursework',
    theme: 'sea'
  },
  {
    id: 'imdb',
    number: '02',
    eyebrow: 'Machine learning',
    title: 'IMDB Sentiment Analysis',
    description: 'An academic study comparing neural approaches for classifying movie-review sentiment, using data preprocessing, recurrent models, and evaluation metrics.',
    technologies: ['Python', 'NLP', 'Neural Networks', 'Model Evaluation'],
    status: 'Academic project',
    theme: 'lilac'
  },
  {
    id: 'ted',
    number: '03',
    eyebrow: 'Natural language processing',
    title: 'TED Talk Information Extraction',
    description: 'An ongoing notebook workflow to clean a TED transcript, analyze linguistic structure, identify significant entities, and extract informative phrases.',
    technologies: ['Python', 'spaCy', 'POS Tagging', 'Text Processing'],
    status: 'In progress',
    theme: 'amber'
  }
];
