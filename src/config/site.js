const env = import.meta.env

export const site = {
  name: 'Jayesh Pote',
  tagline: 'Full Stack Developer · DSA Learner',
  city: 'Pune, India',
  email: env.VITE_CONTACT_EMAIL || 'potejayesh844@gmail.com',
  url: env.VITE_SITE_URL || 'https://jayeshpote55.github.io/Portfolio',
  phone: '+91 7972558521',
  social: {
    GitHub: env.VITE_GITHUB_URL || 'https://github.com/jayeshpote55',
    LinkedIn: env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/jayesh-pote-051814320/',
    Instagram: env.VITE_INSTAGRAM_URL || '',
  },
}

export const nav = [
  ['Home', '/#home'],
  ['About', '/#about'],
  ['Skills', '/#skills'],
  ['Projects', '/#projects'],
  ['Certificates & awards', '/#certificates'],
  ['Education', '/#education'],
  ['Experience', '/#experience'],
  ['Publication', '/#publication'],
  ['Contact', '/#contact'],
]
