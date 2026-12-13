// Newest first. `current: true` adds a "Now" badge.

export const experience = [
  {
    role: 'IT Operations Supervisor',
    org: 'Compass Group',
    place: 'Springfield, MO',
    period: 'Jul 2026 – Present',
    current: true,
    points: [
      'Supervise day-to-day IT operations for a university-associated site.',
    ],
  },
  {
    role: 'Remote Research Intern',
    org: 'Lincoln Centre for Autonomous Systems (L-CAS)',
    place: 'Remote',
    period: 'Sep 2026 – Present',
    current: true,
    points: [
      'Multi-season vineyard mapping from UAV RGB imagery captured at three altitudes across three seasons.',
      'Training YOLO11 segmentation models to localise vine trunks and testing multi-frame tracking to recover missed detections.',
    ],
  },
  {
    role: 'Graduate Research Assistant',
    org: 'SEES Lab, Missouri State University',
    place: 'Springfield, MO',
    period: 'Nov 2024 – May 2026',
    points: [
      'Research assistant to Dr. Toby Dogwiler, School of Earth, Environment and Sustainability.',
      'AI-driven structure mapping for flood-risk assessment: built a Mask R-CNN deep learning model that detected over 85% of buildings in UAV imagery of Treasure Beach, Jamaica.',
      'Planned and flew UAV missions with multispectral, thermal and LiDAR sensors over vineyards and walnut orchards at the Fruit Experiment Station, Mountain Grove; handled flight logs, batteries, firmware and pre-flight checks.',
      'Processed imagery and point clouds in DJI Terra and Agisoft Metashape Professional into orthomosaics, 3D surface models and point clouds, then analysed them in ArcGIS Pro.',
      'Conducted spatial data analysis for environmental-sustainability research; digitized maps and plans, and managed spatial data in ArcGIS and Excel.',
      'Produced custom maps for ad-hoc faculty requests and presented findings to faculty in PowerPoint.',
    ],
  },
  {
    role: 'IT Technician',
    org: 'Information Services, Missouri State University',
    place: 'Springfield, MO',
    period: 'Feb 2025 – Aug 2025',
    points: [
      'Resolved 98% of support tickets on first contact for students, faculty and staff by phone, live chat and in person.',
      'Kept User Support\'s open-access computer labs and call center running day to day.',
      'Troubleshot software, university systems, computers, mobile devices, peripherals, network connections and printers.',
      'Deployed and configured computers with the required software and security updates for classroom and administrative use.',
      'Documented every support interaction in the work management system and wrote technical documentation, handling sensitive university data confidentially.',
    ],
  },
  {
    role: 'Systems Engineer',
    org: 'Amaravathi Software Innovations',
    place: 'India',
    period: 'Jul 2022 – May 2024',
    points: [
      'Designed and developed RAML-based APIs on MuleSoft Anypoint Platform and built Mule flows integrating data from multiple sources.',
      'Handled client communication and technical queries directly.',
      'Contributed to special IT projects: system updates, hardware installations and process improvements.',
      'Presented weekly progress reports to stakeholders and documented all support work in the IT work management system.',
    ],
  },
  {
    role: 'Assistant Systems Engineer',
    org: 'Tata Consultancy Services',
    place: 'India',
    period: 'Nov 2020 – May 2022',
    points: [
      'Administered Active Directory Domain Services and supported MuleSoft integrations.',
      'Resolved more than 120 requests a day, including access provisioning, password resets and server patching.',
      'Kept 14 stakeholders informed with weekly PowerPoint updates, and documented all critical activities.',
    ],
  },
];

export const education = [
  {
    degree: 'M.S., Natural and Applied Sciences',
    org: 'Missouri State University',
    period: 'Aug 2024 – May 2026',
    detail: 'Interdisciplinary degree spanning computer science, GIS, AI and data science · GPA 3.69 / 4.00 · Graduate certificates in Data Science and Geospatial Sciences',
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
