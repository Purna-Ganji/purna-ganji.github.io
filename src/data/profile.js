// Edit this file to change your name, headline, links and About text.
// Leave a link as '' to hide it on the page.

export const profile = {
  name: 'Purna Ganji',
  kicker: 'Springfield, Missouri · GIS, GeoAI & IT',
  headline: 'GIS analyst and GeoAI researcher turning drone and satellite imagery into maps and models',
  intro:
    "I'm a Missouri State M.S. graduate in Natural and Applied Sciences. I've flown multispectral, thermal and LiDAR drone missions, trained a Mask R-CNN model that detected over 85% of buildings in flood-prone Treasure Beach, Jamaica, and resolved 98% of IT support tickets on first contact.",
  quickFacts: [
    ['Education', 'M.S., Natural & Applied Sciences · Missouri State · 2026'],
    ['Featured work', 'Treasure Beach structure mapping · Vineyard UAV mapping'],
    ['Primary tools', 'ArcGIS Pro, Python, PyTorch, Agisoft Metashape'],
  ],
  location: 'Springfield, Missouri',
  photo: '/images/profile.jpg',
  resume: '', // add public/resume.pdf (or a Google Drive link), then set it here
  email: 'gopalpurna651@gmail.com',
  links: {
    github: 'https://github.com/Purna-Ganji',
    linkedin: 'https://www.linkedin.com/in/purna-ganji-949138365',
  },
  about: [
    { title: 'GIS', text: 'I hold an M.S. in Natural and Applied Sciences from Missouri State University, an interdisciplinary degree spanning computer science, GIS, AI and data science, with graduate certificates in Data Science and Geospatial Sciences. I work in ArcGIS Pro, ArcGIS Online and ArcPy: spatial analysis, interpolation, viewshed and watershed modelling, geodatabase management, georeferencing and digitizing, and thematic cartography from choropleths and bivariate maps to cartograms and flow maps.' },
    { title: 'Remote sensing, AI & deep learning', text: 'As a Graduate Research Assistant in the SEES Lab, I planned and flew UAV missions with multispectral, thermal and LiDAR sensors, processed the data into orthomosaics and point clouds, and built deep learning models on the results. My Mask R-CNN model mapped buildings in flood-prone Treasure Beach, Jamaica, from drone imagery and detected over 85% of structures. I added LIME and SHAP explanations to make those models easier to trust, classified Sentinel-2 land cover with SVMs, and now train YOLO11 segmentation models for vineyard mapping as a remote research intern with the Lincoln Centre for Autonomous Systems (L-CAS).' },
    { title: 'IT & systems', text: 'I bring more than four years of IT and systems experience. At Tata Consultancy Services and Amaravathi Software Innovations I administered Active Directory and built MuleSoft APIs. As an IT Technician at Missouri State I resolved 98% of support tickets on first contact. Today I lead IT operations for Compass Group in Springfield. That background shows in how I build pipelines and tools that other people can actually run.' },
  ],
  // Headline numbers, shown as a strip under About. Only real, checkable figures.
  highlights: [
    { value: '85%+', label: 'of structures detected by the Treasure Beach Mask R-CNN model' },
    { value: '98%', label: 'of IT support tickets resolved on first contact at Missouri State' },
    { value: '120+', label: 'service requests handled daily at Tata Consultancy Services' },
    { value: '16', label: 'thematic maps in the cartography gallery' },
  ],
  // Social honeycomb in the Contact section. Icons live in public/icons/.
  social: [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/purna-ganji-949138365', icon: '/icons/linkedin.svg', color: '#0a66c2' },
    { name: 'GitHub', href: 'https://github.com/Purna-Ganji', icon: '/icons/github-social.svg', color: '#2b2b2b' },
    { name: 'Gmail', title: 'gopalpurna651@gmail.com', href: 'mailto:gopalpurna651@gmail.com', icon: '/icons/gmail.svg', color: '#111111' },
    { name: 'WhatsApp', title: 'WhatsApp +1 417-353-5870', href: 'https://wa.me/14173535870', icon: '/icons/whatsapp.svg', color: '#1a9e4b' },
    { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61560554405724', icon: '/icons/facebook.svg', color: '#0866FF' },
    { name: 'Instagram', href: 'https://www.instagram.com/darth._nemesis/', icon: '/icons/instagram.svg', color: '#b3245f' },
  ],
};
