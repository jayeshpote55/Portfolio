// Add real work here. Videos can be YouTube/Vimeo links or MP4 files in public/projects/.
const portfolioAsset = (filename) => `${import.meta.env.BASE_URL}portfolio/${filename}`

export const projects = [
  {
    title: 'MedIntel AI — Multi-Agent Clinical Decision Support',
    description: 'A full-stack clinical decision-support system that brings patient information together for doctors. Specialized agents analyze ECG signals, blood report PDFs, clinical notes, symptoms, medications, and chronic disease risk factors. An orchestrator combines findings into a triage-ranked summary with confidence scores and supporting evidence. Access is protected with JWT authentication and role-based permissions.',
    tools: ['React.js', 'Tailwind CSS', 'Multi-agent AI', 'JWT Authentication', 'Role-based Access Control'],
    features: [
      'Multi-source patient data analysis',
      'Specialized ECG, blood report, and clinical note agents',
      'Triage-ranked findings with confidence scores and evidence',
      'JWT authentication and role-based permissions',
    ],
  },
  {
    title: 'Stockify AI — Stock Trading Platform',
    description: 'A deployed stock-trading platform with a market ticker for major Indian stocks and account sign-in and registration flows.',
    features: ['Indian stock market ticker', 'Account sign-in', 'Account registration'],
    liveUrl: 'https://stock-trading-platform-phi.vercel.app/',
  },
  {
    title: 'Protecting Agriculture Land and Humans Through Wild Animal Intrusion Using AI & IoT',
    description: 'An AI and IoT-based monitoring concept to detect wild animals near farms and send timely alerts, helping reduce crop damage and protect people from dangerous encounters.',
    tools: ['Artificial Intelligence', 'IoT', 'Sensors', 'Real-time Monitoring'],
    video: portfolioAsset('wildlife-project.mp4'),
    certificates: [
      { title: 'Srujan 2025 Certificate', url: portfolioAsset('project-certificate-1.jpeg') },
      { title: 'Project Expo-2K25 Certificate', url: portfolioAsset('project-certificate-2.jpeg') },
      { title: 'APCOER Technothon-2025 Certificate', url: portfolioAsset('project-certificate-3.jpeg') },
    ],
  },
]
