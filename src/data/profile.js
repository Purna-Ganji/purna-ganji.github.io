// Edit this file to change your name, headline, links and About text.
// Leave a link as '' to hide it on the page.

export const profile = {
  name: 'Purna Ganji',
  kicker: 'Springfield, Missouri · Geospatial data science',
  headline: 'Geospatial data scientist: GIS, remote sensing and AI/ML',
  intro:
    "I turn drone and satellite imagery into maps, models and dashboards. Two years of agricultural and flood-risk remote sensing research: UAV multispectral, thermal and LiDAR missions, Sentinel-2 analysis, and a Mask R-CNN model that reached 0.87 mAP and found 1,107 of 1,300 buildings in flood-prone Treasure Beach, Jamaica.",
  quickFacts: [
    ['Education', 'M.S., Natural & Applied Sciences (Computer Science & GIS) · Missouri State · 2026'],
    ['Featured work', 'Treasure Beach structure mapping · Explainable AI for UAV detection'],
    ['Primary tools', 'Python, PyTorch, ArcGIS Pro, Google Earth Engine, Agisoft Metashape'],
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
    { title: 'Geospatial & remote sensing', text: 'B.Tech. in Computer Science and an M.S. in Natural and Applied Sciences (Computer Science & GIS) from Missouri State, with graduate certificates in Geospatial Sciences and Data Science. I fly UAV multispectral, thermal and LiDAR missions, process them into orthomosaics, point clouds and DEM/DSM/DTM terrain models, and analyse Sentinel-2 and Landsat imagery in Google Earth Engine, ENVI and ArcGIS Pro: NDVI, change detection, watershed and flood-risk modelling, viewshed analysis and thematic cartography.' },
    { title: 'AI/ML & data science', text: 'I build deep learning models for aerial imagery: Mask R-CNN instance segmentation, YOLO11 segmentation, object detection and supervised classification, with explainable-AI methods such as LIME, SHAP, RISE and Occlusion so analysts can see why a model decided what it did. I write Python, ArcPy, pandas, PySpark and SQL pipelines for data preparation and QA/QC, and build Dash/Plotly, React and ArcGIS dashboards that make results easy to explore.' },
    { title: 'Systems & IT', text: 'Four-plus years in systems engineering and IT: Active Directory administration, access provisioning, server commissioning, decommissioning and patching, network work and remote desktop support at Tata Consultancy Services and Amaravathi Software Innovations, then IT support at Missouri State and IT operations at Compass Group. I work well in teams, communicate clearly, and lead when it helps the work.' },
  ],
  // Headline numbers, shown as a strip under About. Only real, checkable figures.
  highlights: [
    { value: '0.87 mAP', label: 'Mask R-CNN building detection; 1,107 of 1,300 structures found in Treasure Beach, Jamaica' },
    { value: '86.0%', label: 'overall accuracy for SVM land-cover classification of Sentinel-2 imagery' },
    { value: '709', label: 'image triplets in the multi-season vineyard dataset delivered at L-CAS' },
    { value: '30%', label: 'faster geospatial data processing from Python, ArcPy and pandas pipelines' },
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
