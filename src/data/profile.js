const portfolioAsset = (filename) => `${import.meta.env.BASE_URL}portfolio/${filename}`

export const profile = {
  name: 'Jayesh Pote',
  role: 'Full Stack Developer | AI/ML Enthusiast | DSA Learner',
  tagline: 'Technology with purpose',
  headline: 'I turn ideas into practical digital solutions.',
  availability: 'Open to opportunities',
  location: 'Pune, India',
  photo: portfolioAsset('profile.jpeg'),
  intro: 'Full Stack Developer and intermediate-level AI/ML enthusiast building practical, user-focused applications.',
  homeSummary: 'Full Stack Developer and intermediate-level AI/ML enthusiast focused on practical, user-centered applications.',
  about: 'I am a Full Stack Developer and intermediate-level AI/ML enthusiast. I enjoy building practical, user-focused applications, exploring AI/ML concepts, and strengthening my problem-solving through regular Data Structures and Algorithms practice. I am interested in bringing these areas together to solve real-world problems.',
  tools: ['Java', 'Python', 'HTML', 'React', 'JavaScript', 'CSS', 'Node.js', 'MySQL', 'Flutter', 'Firebase', 'DSA', 'Git & GitHub'],
  education: [
    {
      course: 'B.E. Computer Engineering',
      institute: 'Datta Meghe College of Engineering · University of Mumbai',
      year: '2025–2028',
    },
    {
      course: 'Diploma in Computer Engineering',
      institute: 'Jaihind Polytechnic, Kuran · MSBTE',
      year: '2022–2025',
      details: 'Final score: 88.06%',
    },
  ],
  experience: [
    {
      title: 'Full Stack Development · In-plant Training',
      organization: 'Innovatus Technologies',
      year: 'June–July 2024',
      details: 'Completed a six-week training program in Core Python programming, aptitude, and Java Full Stack desktop application development. The training project was an Automatic Question Paper Generation System.',
      image: portfolioAsset('experience.jpeg'),
    },
    {
      title: 'MERN Stack Web Development Intern',
      organization: 'Codtech IT Solutions Private Limited',
      year: '1 March–12 April 2026 · 6 weeks',
      details: 'Successfully completed a six-week internship focused on MERN Stack Web Development.',
      image: portfolioAsset('codtech-mern-internship.png'),
    },
  ],
  certificates: [
    {
      name: 'Second Prize · AI Art Battle',
      issuer: 'Technical Competition · Jaihind College of Engineering, Kuran',
      year: 'Academic Year 2026–27',
      image: portfolioAsset('ai-art-battle-second-prize.webp'),
      details: 'Awarded second place in the AI Art Battle technical competition. The certificate states “Second Winner” and second position.',
      featured: true,
    },
    { name: 'Core Python & Java Full Stack In-plant Training', issuer: 'Innovatus Technologies', year: '2024', image: portfolioAsset('java-full-stack-certificate.jpeg') },
    { name: 'Srujan 2025 · Project / Poster Competition', issuer: 'Samarth College of Engineering & Management', year: '2025', image: portfolioAsset('project-certificate-1.jpeg') },
    { name: 'Project Expo-2K25 · State-Level Project Competition', issuer: 'Jaihind Polytechnic, Kuran', year: '2025', image: portfolioAsset('project-certificate-2.jpeg') },
    { name: 'APCOER Technothon-2025 · Certificate of Participation', issuer: 'Maharashtra State Board of Technical Education', year: '2025', image: portfolioAsset('project-certificate-3.jpeg') },
    { name: 'IDEATHON 2K24 · Certificate of Participation', issuer: 'Jaihind College of Engineering, Kuran', year: '2024', image: portfolioAsset('ideathon-certificate.jpeg') },
  ],
  publication: {
    title: 'Protecting Agriculture Land and Humans Through Wild Animal Intrusion Using AI & IoT',
    journal: 'International Journal of Research and Analytical Reviews (IJRAR)',
    published: '29 March 2025',
    paperUrl: portfolioAsset('wildlife-intrusion-paper.pdf'),
    certificateUrl: portfolioAsset('publication-certificate.jpeg'),
  },
}
