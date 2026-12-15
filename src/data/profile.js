// Edit this file to change your name, headline, links and About text.
// Leave a link as '' to hide it on the page.

export const profile = {
  name: 'Purna Ganji',
  kicker: 'Springfield, Missouri · Geospatial data science',
  headline: 'Geospatial Data Scientist | GIS & Remote Sensing | GeoAI & Computer Vision',
  roles: ['IT Operations Supervisor · Compass Group', 'Research Intern · L-CAS, University of Lincoln'],
  intro:
    "I'm a geospatial data scientist in Springfield, Missouri. I turn drone and satellite imagery into maps, models and analysis, combining GIS and remote sensing with deep learning for object detection and segmentation.",
  quickFacts: [
    ['Education', 'M.S., Natural & Applied Sciences (Computer Science & GIS) · Missouri State · 2026'],
    ['Now', 'IT Operations Supervisor, Compass Group · Research Intern, L-CAS, University of Lincoln'],
    ['Primary tools', 'Python, PyTorch, ArcGIS Pro, Google Earth Engine, Agisoft Metashape'],
  ],
  location: 'Springfield, Missouri',
  photo: '/images/profile.jpg',
  resume: '', // add public/resume.pdf (or a Google Drive link), then set it here
  email: 'pg84s@missouristate.edu',
  phone: '+1 417-353-5870',
  links: {
    github: 'https://github.com/Purna-Ganji',
    linkedin: 'https://www.linkedin.com/in/purna-ganji-949138365',
  },
  // About paragraphs (from the live site).
  aboutText: [
    "I'm Purna Ganji, a geospatial data scientist in Springfield, Missouri. I turn drone and satellite imagery into maps, models and analysis, combining GIS and remote sensing with deep learning for object detection and segmentation.",
    "I currently work as an IT Operations Supervisor at Compass Group and as a remote Research Intern at the Lincoln Centre for Autonomous Systems (L-CAS), University of Lincoln. I hold an M.S. in Natural and Applied Sciences (Computer Science & GIS) from Missouri State University with graduate certificates in Geospatial Sciences and Data Science, and bring 4+ years of systems engineering and IT experience.",
    "I'm open to GIS, remote sensing and geospatial data science roles.",
  ],
  about: [
    { title: 'Geospatial & remote sensing', text: 'UAV multispectral, thermal and LiDAR missions; orthomosaics, point clouds and DEM/DSM/DTM; Sentinel-2 and Landsat analysis, NDVI, change detection, hot spot analysis, watershed and viewshed modelling, and thematic cartography in ArcGIS Pro, ENVI and Google Earth Engine.' },
    { title: 'GeoAI & computer vision', text: 'Object detection and segmentation on aerial imagery with RT-DETR, DINOv3, YOLO11 and Mask R-CNN; camera models and photogrammetry to place hidden vine trunks; explainable AI (LIME, SHAP, RISE, Occlusion); Python, ArcPy, pandas and PySpark pipelines.' },
    { title: 'Systems & IT', text: '4+ years of systems engineering and IT at Tata Consultancy Services, Amaravathi Software Innovations, Missouri State Information Services and Compass Group: Active Directory, server commissioning and patching, networking, remote support, workstation lifecycle and IT asset management.' },
  ],
  // Headline numbers, shown as a strip under About. Only real, checkable figures.
  highlights: [
    { value: '0.87 mAP', label: 'Mask R-CNN building detection; 1,107 of 1,300 structures found in Treasure Beach, Jamaica' },
    { value: '<10 cm', label: 'median error placing canopy-hidden vine trunks at the lowest flight altitude (L-CAS)' },
    { value: '36% in 13%', label: 'of Wichita auto thefts fell in 13% of the active urban area (hot spot analysis)' },
    { value: '40%', label: 'less manual processing from a Python/ArcPy pipeline for NEON plant data' },
  ],
  // Social honeycomb in the Contact section. Icons live in public/icons/.
  social: [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/purna-ganji-949138365', icon: '/icons/linkedin.svg', color: '#0a66c2' },
    { name: 'GitHub', href: 'https://github.com/Purna-Ganji', icon: '/icons/github-social.svg', color: '#2b2b2b' },
    { name: 'Gmail', title: 'gopalpurna651@gmail.com', href: 'mailto:gopalpurna651@gmail.com', icon: '/icons/gmail.svg', color: '#111111' },
    { name: 'WhatsApp', title: 'WhatsApp +1 417-353-5870', href: 'https://wa.me/14173535870', icon: '/icons/whatsapp.svg', color: '#1a9e4b' },
    { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61560554405724', icon: '/icons/facebook.svg', color: '#0866FF' },
    { name: 'Outlook', title: 'pg84s@missouristate.edu', href: 'mailto:pg84s@missouristate.edu', icon: '/icons/outlook.svg', color: '#0a64ad' },
    { name: 'Instagram', href: 'https://www.instagram.com/darth._nemesis/', icon: '/icons/instagram.svg', color: '#b3245f' },
  ],
};
