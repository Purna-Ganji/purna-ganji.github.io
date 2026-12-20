// Newest first. `current: true` adds a "Now" badge.

export const experience = [
  {
    role: 'IT Operations Supervisor',
    org: 'Compass Group',
    place: 'Springfield, MO',
    period: 'Jul 2026 – Present',
    current: true,
    logo: '/images/logos/compass-group.png',
    points: [
      'Coordinate daily IT operations and end-user support, resolving hardware, software, Windows, printer, peripheral, account-access and network-connectivity issues.',
      'Prepare laptops and desktops for new employees: operating-system installs and resets, required software, and full system and application updates.',
      'Service hardware, including safely removing and handling SSDs, RAM and other internal components during repair, replacement, decommissioning and asset management.',
      'Diagnose incidents across Windows devices, applications, network-connected devices, printers and scanners, escalating infrastructure issues when needed.',
      'Run workstation deployment and lifecycle work: setup, software installation, updates, peripheral configuration, quality checks and end-user readiness.',
      'Install, relocate and troubleshoot printers, workstations, displays and docking stations.',
      'Maintain IT asset, device and troubleshooting documentation, and prioritize incidents with technical teams and stakeholders to restore service quickly.',
    ],
  },
  {
    role: 'Research Intern',
    org: 'Lincoln Centre for Autonomous Systems (L-CAS), University of Lincoln',
    place: 'Remote',
    period: 'Sep 2026 – Present',
    current: true,
    logo: '/images/logos/university-of-lincoln.png',
    points: [
      'Fine-tuned and compared three detection model families, YOLO11, DINOv3 and RT-DETR, for vine-trunk detection on 855 high-resolution UAV photos with over 22,000 trunk labels across three seasons and three flight altitudes; RT-DETR clearly outperformed the YOLO11 baseline.',
      'Built a train/validation/test split that keeps overlapping neighbouring photos apart, so evaluation reflects truly unseen images.',
      'Debugged a failed RT-DETR training run with a small overfit test, tracing it to YOLO-oriented gradient-accumulation and warmup defaults.',
      'Showed that standard box metrics understate how well the model places trunks: in a sample of validation photos, most “missed” trunks had a prediction centred within 0.3 m.',
      'Located canopy-hidden trunks by projecting a GPS survey into each photo with photogrammetry-solved cameras, per-flight six-parameter corrections and per-vine terrain height, cutting median position error by about 70%, to under 10 cm at the lowest flight altitude.',
      'Generated around 17,000 estimated vine positions across 285 photos; as a sanity check, most canopy-hidden positions fell inside labelled vine rows, far above chance.',
    ],
    links: [{ label: 'Read report', href: '#/project/vine-trunk-detection' }],
  },
  {
    role: 'Graduate Research Assistant',
    org: 'SEES Lab, Missouri State University (Dr. Toby Dogwiler)',
    place: 'Springfield, MO',
    period: 'Nov 2024 – May 2026',
    logo: '/images/logos/missouri-state.png',
    points: [
      'Built PyTorch Mask R-CNN models for building extraction from UAV imagery; the Treasure Beach, Jamaica model reached 0.87 mAP and detected 1,107 of 1,300 structures (85%).',
      'Worked on object detection and semantic segmentation with ArcGIS deep-learning tools.',
      'Benchmarked four explainable-AI methods, including LIME, RISE and Occlusion, on Mask R-CNN models and built a Dash/Plotly dashboard so analysts could inspect saliency maps and segmentation overlays.',
      'Improved geospatial data-processing efficiency by 30% with Python, ArcPy and pandas pipelines for raster and vector preparation, validation and QA/QC.',
      'Supported watershed delineation, hydrologic conditioning and viewshed analysis from terrain models.',
      'Published interactive maps and dashboards through ArcGIS Online, Experience Builder, Field Maps and Survey123.',
      'Executed UAV multispectral, thermal (IR) and LiDAR missions over walnut orchards and vineyard rows at the Fruit Experiment Station, Mountain Grove, with GPS/GNSS, RTK and ground control points, flight logs and pre-flight checks.',
      'Generated orthomosaics, point clouds, DEM/DSM/DTM and contour surfaces; cleaned and classified point clouds for terrain analysis and 3D modelling.',
      'Ran NDVI, canopy, thermal-band and spectral-feature workflows for crop-health and land-surface monitoring using ArcGIS Pro Spatial Analyst and Image Analyst.',
      'Processed imagery and point clouds in DJI Terra and Agisoft Metashape Professional to generate orthomosaics, 3D surface models and point clouds, and integrated the outputs with spatial data in ArcGIS Pro.',
      'Conducted spatial data analysis for environmental sustainability research; digitized maps and plans, and handled ad-hoc mapping requests from faculty.',
      'Documented research in Word and Excel and presented findings to faculty in PowerPoint.',
    ],
    links: [
      { label: 'AI-Driven Structure Mapping (document)', href: 'https://livemissouristate-my.sharepoint.com/:w:/g/personal/pg84s_login_missouristate_edu/EZE8gr5DXOxOnukEzGI5M3gBpk-XKuHAW9c7_aKrB7knRw?e=5H0uw3' },
      { label: 'Mountain Grove UAV report', href: '#/project/vineyard-uav-acquisition' },
    ],
  },
  {
    role: 'IT Technician',
    org: 'Information Services, Missouri State University',
    place: 'Springfield, MO',
    period: 'Feb 2025 – Aug 2025',
    logo: '/images/logos/missouri-state.png',
    points: [
      'Resolved 98% of support tickets on first contact and improved issue-resolution time by 30%.',
      "Ensured effective day-to-day operation and support for User Support's open-access computer labs and call center.",
      'Identified and resolved customer issues with software, university systems, computers, mobile devices, peripherals, network connections and printers by phone, live chat and in person.',
      'Tracked all support work in TeamDynamix and documented full details of support interactions; created technical documentation as required.',
      'Deployed and configured computers with the necessary software applications and security updates for classroom and administrative use.',
      'Supported faculty and students with hardware and software troubleshooting, and handled phone calls and live chats as part of the IT support team.',
      'Maintained confidentiality while handling sensitive university IT data, and guided users through business platforms as first-line support.',
    ],
  },
  {
    role: 'Systems Engineer',
    org: 'Amaravathi Software Innovations Pvt. Ltd',
    place: 'India',
    period: 'Jul 2022 – May 2024',
    logo: '/images/logos/amaravathi.jpg',
    points: [
      'Improved enterprise data interoperability by 40% by developing SQL/MySQL queries, API integrations and data-validation workflows.',
      'Supported server commissioning and decommissioning, server updates, network activities and remote desktop support.',
      "Developed RAML-based APIs using MuleSoft's Anypoint Platform and built Mule flows to integrate data from various sources; handled client communications and technical queries.",
      'Collaborated on special IT projects, contributing to system updates, hardware installations and process improvements.',
      'Prepared and presented weekly progress reports to stakeholders, and documented all support interactions and resolutions in the IT work management system.',
    ],
  },
  {
    role: 'Assistant Systems Engineer',
    org: 'Tata Consultancy Services',
    place: 'India',
    period: 'Nov 2020 – May 2022',
    logo: '/images/logos/tcs.webp',
    points: [
      'Administered Active Directory Domain Services and worked with MuleSoft.',
      'Supported server commissioning and decommissioning, server patching and updates, network activities and remote desktop support.',
      'Resolved over 120 requests daily across application, server, database and access issues, including access provisioning, password resets and server patching.',
      'Communicated with 14 stakeholders through weekly PowerPoint updates, and documented all critical activities.',
    ],
  },
];

export const education = [
  {
    degree: 'M.S., Natural and Applied Sciences (Computer Science & GIS)',
    org: 'Missouri State University, Springfield, MO',
    period: 'Aug 2024 – May 2026',
    logo: '/images/logos/missouri-state.png',
    detail: 'GPA 3.69 / 4.00 · Graduate Research Assistant, SEES Lab, under Dr. Toby Dogwiler',
  },
  {
    degree: 'B.Tech., Computer Science and Engineering',
    org: 'Rajamahendri Institute of Engineering and Technology, Andhra Pradesh, India',
    period: '2015 – May 2019',
    logo: '/images/logos/riet.png',
    detail: 'GPA 3.35 / 4.00',
  },
];

export const certificates = [
  { name: 'Geospatial Information Science', detail: 'GIS, Remote Sensing, Geovisualization and landscape analysis' },
  { name: 'Data Science', detail: ' Data analytics, Explainable AI, Machine learning and Deep learning' },
];

export const presentations = [
  {
    title: 'Explainable AI for UAV-Based Structure Detection',
    venue: 'Interdisciplinary Forum, Missouri State University',
    date: 'March 2026',
    image: '/images/projects/xai-notebooks.webp',
    summary: 'Benchmarked explainable-AI methods (LIME, RISE, Occlusion) on Mask R-CNN building detection, with a Dash/Plotly dashboard for inspecting saliency maps.',
    file: 'https://livemissouristate-my.sharepoint.com/:b:/g/personal/pg84s_login_missouristate_edu/IQA_laDcoSJcT7nPAxVSE5P3AaiPu0VNYzjB9EUGpUoQ8Fw?e=aiL5Te',
  },
  {
    title: 'AI-Driven Structure Mapping, Treasure Beach, Jamaica',
    venue: 'Interdisciplinary Forum, Missouri State University',
    date: 'March 2025',
    image: '/images/projects/treasure-beach.jpg',
    summary: 'Poster on Mask R-CNN building detection from drone imagery for flood-exposure mapping.',
    file: 'https://purna-ganji.github.io/AI-Driven-Automated-Structure-Mapping-for-Treasure-Beach-Jamaica./',
  },
];

// Shown under Education.
export const coursework = [
  'Deep Learning', 'Remote Sensing', 'Geospatial Sciences', 'Data Science', 'Data Analytics', 'Explainable AI',
  'Research Methods', 'Advanced Data Structures', 'Database Management Systems', 'Operating Systems',
  'Computer Networking', 'Web Development',
];

// References (from the live site).
export const references = [
  { name: 'Dr. Toby Dogwiler', photo: '/images/references/toby-dogwiler.jpg', org: 'Missouri State University', dept: 'School of Earth, Environment and Sustainability', role: 'Faculty, former Director of the School of Earth, Environment and Sustainability', relation: 'Research supervisor', email: 'tdogwiler@missouristate.edu', phone: '+1 417-836-5436' },
  { name: 'Jamie N. Lee', photo: '/images/references/jamie-lee.jpg', org: 'Missouri State University', dept: 'Computer Services Help Desk', role: 'Centralized User Support Specialist', relation: 'Supervisor', email: 'JamieLee@MissouriState.edu', phone: '+1 417-836-5891' },
  { name: 'Captain Dave Harp', photo: '/images/references/dave-harp.jpg', org: 'Missouri State University', dept: 'Computer Services Help Desk', role: 'Centralized User Support Specialist', relation: 'Supervisor', email: 'DHarp@MissouriState.edu', phone: '+1 417-836-5891' },
  { name: 'Matthew L. Stroup', photo: '/images/references/matthew-stroup.jpg', org: 'Missouri State University', dept: 'Computer Services Help Desk', role: 'Senior Centralized User Support Specialist', relation: 'Supervisor', email: 'MStroup@MissouriState.edu', phone: '+1 417-836-5891' },
  { name: 'Daisy Mullen', photo: '/images/references/daisy-mullen.jpg', org: 'Missouri State University', dept: 'The Dining Hall at Garst', role: 'Director of Dining Services', relation: 'Supervisor', email: 'Daisy.Mullen@compass-usa.com', phone: '+1 217-737-8016' },
  { name: 'S.T.P. Goda Vyshnavi', photo: '/images/logos/amaravathi.jpg', org: 'Amaravathi Software Innovations Pvt. Ltd', dept: 'HR', role: 'HR', relation: 'Supervisor', email: 'info@amaravathisoftware.com', phone: '+91 9177917791' },
  { name: 'J. Balakaruppiah', photo: '/images/logos/tcs.webp', org: 'Tata Consultancy Services', dept: 'IT', role: 'Team Lead', relation: 'Supervisor', email: 'balakaruppaih.j@tcs.com', phone: '+91 9791859860' },
];
