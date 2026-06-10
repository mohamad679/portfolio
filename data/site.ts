export interface SiteConfig {
  name: string
  email: string
  githubUrl: string
  linkedinUrl: string | null // TODO: Add your real LinkedIn URL when available
  siteUrl: string
  cvPath: string
  cvAvailable: boolean // Set to true once public/cv.pdf is added
  university: {
    msc: string
    bsc: string | null // TODO: Add your real BSc university name when available
  }
}

export const siteConfig: SiteConfig = {
  name: 'Mohammad Asgari',
  email: 'm.asgari77@gmail.com',
  githubUrl: 'https://github.com/mohi679',
  linkedinUrl: null, // TODO: Add your LinkedIn URL (e.g. 'https://linkedin.com/in/mohammad-asgari')
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://mohammadasgari.dev',
  cvPath: '/cv.pdf',
  cvAvailable: false, // TODO: Set to true after placing your resume as public/cv.pdf
  university: {
    msc: 'Politecnico di Torino',
    bsc: null, // TODO: Replace with your actual BSc university name (e.g. 'Sharif University of Technology')
  }
}
