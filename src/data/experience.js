// Newest first. `current: true` adds a "Now" badge.

export const experience = [
  {
    role: 'IT Operations Supervisor',
    org: 'Compass Group',
    place: 'Springfield, MO',
    period: 'Jul 2026 – Present',
    current: true,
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
    points: [
      'Delivered a 709-triplet vineyard dataset (512 train / 54 val / 143 test) from 855 UAV frames across three seasons and three flight altitudes, with leakage-reduced Python data pipelines and validated labels, metadata and temporal alignment.',
      'Established a YOLO11n-seg trunk-segmentation baseline for multi-season vineyard mapping by training and evaluating Ultralytics models on high-resolution UAV RGB imagery.',
    ],
  },
  {
    role: 'Graduate Research Assistant',
    org: 'SEES Lab, Missouri State University',
    place: 'Springfield, MO',
    period: 'Nov 2024 – May 2026',
    points: [
      'Built PyTorch Mask R-CNN models for building extraction from UAV imagery; the Treasure Beach, Jamaica model reached 0.87 mAP and detected 1,107 of 1,300 structures (85%). Also worked on object detection and semantic segmentation with ArcGIS deep-learning tools.',
      'Benchmarked four explainable-AI methods, including LIME, RISE and Occlusion, on Mask R-CNN models and built a Dash/Plotly dashboard so analysts could inspect saliency maps and segmentation overlays.',
      'Executed UAV multispectral, thermal (IR) and LiDAR missions over walnut orchards and vineyard rows at the Fruit Experiment Station, Mountain Grove, with GPS/GNSS, RTK and ground control points, flight logs and pre-flight checks.',
      'Processed drone imagery and LiDAR in Agisoft Metashape and DJI Terra into orthomosaics, point clouds, DEM/DSM/DTM and contour surfaces; cleaned and classified point clouds for terrain analysis and 3D modelling.',
      'Ran NDVI, canopy, thermal-band and spectral-feature workflows for crop-health, flood-risk and land-surface monitoring, using ArcGIS Pro with the Spatial Analyst and Image Analyst extensions.',
      'Supported watershed delineation, hydrologic conditioning, flood-risk modelling and viewshed analysis from LiDAR-derived terrain models.',
      'Improved geospatial data-processing efficiency by 30% with Python, ArcPy and pandas pipelines for raster and vector preparation, validation and QA/QC.',
      'Published interactive maps and dashboards through ArcGIS Online, Experience Builder, Field Maps and Survey123, and presented results in reports, posters and GIS web apps for Dr. Toby Dogwiler and collaborating researchers.',
    ],
  },
  {
    role: 'IT Technician',
    org: 'Information Services, Missouri State University',
    place: 'Springfield, MO',
    period: 'Feb 2025 – Aug 2025',
    points: [
      'Improved issue-resolution time by 30% and resolved 98% of support tickets on first contact, troubleshooting Windows systems, applications, hardware and network connectivity by phone, live chat and in person.',
      'Kept User Support\'s open-access computer labs and call center running day to day.',
      'Deployed and configured computers with the required software and security updates for classroom and administrative use.',
      'Documented every resolution in TeamDynamix and wrote technical documentation, handling sensitive university data confidentially.',
    ],
  },
  {
    role: 'Systems Engineer',
    org: 'Amaravathi Software Innovations',
    place: 'India',
    period: 'Jul 2022 – May 2024',
    points: [
      'Improved enterprise data interoperability by 40% by developing SQL/MySQL queries, API integrations and data-validation workflows.',
      'Designed and developed RAML-based APIs on MuleSoft Anypoint Platform and built Mule flows integrating data from multiple sources.',
      'Supported server commissioning and decommissioning, server updates, network activities and remote desktop support.',
      'Handled client communication and technical queries, and presented weekly progress reports to stakeholders.',
    ],
  },
  {
    role: 'Assistant Systems Engineer',
    org: 'Tata Consultancy Services',
    place: 'India',
    period: 'Nov 2020 – May 2022',
    points: [
      'Resolved 120+ service requests a day across application, server, database and access issues, including access provisioning and password resets.',
      'Administered Active Directory Domain Services; supported server commissioning and decommissioning, server patching and updates, network activities and remote desktop support.',
      'Delivered weekly status reports to 14 stakeholders and documented all critical activities.',
    ],
  },
];

export const education = [
  {
    degree: 'M.S., Natural and Applied Sciences (Computer Science & GIS)',
    org: 'Missouri State University',
    period: 'Aug 2024 – May 2026',
    detail: 'GPA 3.69 / 4.00 · Graduate certificates in Geospatial Sciences and Data Science',
  },
  {
    degree: 'B.Tech., Computer Science and Engineering',
    org: 'Rajamahendri Institute of Engineering and Technology, India',
    period: '2015 – 2019',
    detail: '',
  },
];

export const presentations = [
  {
    title: 'Explainable AI for UAV-Based Structure Detection',
    venue: 'Interdisciplinary Forum, Missouri State University',
    date: 'March 2026',
    file: '', // e.g. /posters/xai-poster.pdf
  },
  {
    title: 'AI-Driven Structure Mapping, Treasure Beach, Jamaica',
    venue: 'Interdisciplinary Forum, Missouri State University',
    date: 'March 2025',
    file: '',
  },
];

// Shown under Education.
export const coursework = [
  'Deep Learning', 'Remote Sensing', 'Geospatial Sciences', 'Data Science', 'Data Analytics', 'Statistics',
  'Research Methods', 'Advanced Data Structures', 'Database Management Systems', 'Operating Systems',
  'Computer Networking', 'Web Development',
];
