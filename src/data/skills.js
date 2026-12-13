// Honeycomb skills. Each group renders as a honeycomb of hexagons.
// `icon` is a file in public/icons/; leave it out for a text-only hexagon.
// `color` is the hexagon's fill (brand color); text-only hexagons use the theme's cyan.

const i = (name, icon, color) => ({ name, icon: `/icons/${icon}`, color });
const t = (name) => ({ name });

export const skills = [
  {
    group: 'GIS & Remote Sensing',
    items: [
      i('ArcGIS Pro', 'arcgis.svg', '#2C7AC3'),
      i('ArcGIS Online', 'arcgis.svg', '#2C7AC3'),
      i('ArcPy', 'esri.svg', '#1E4D2B'),
      i('ENVI 6.1', 'envi.avif', '#007B85'),
      i('Google Earth', 'google-earth.svg', '#1d5f8c'),
      t('Google Earth Engine'),
      t('Sentinel-2 & Landsat'),
      t('AutoCAD'),
    ],
  },
  {
    group: 'UAV & Photogrammetry',
    items: [
      i('Agisoft Metashape', 'metashape.png', '#1f8a4c'),
      i('DJI Terra', 'dji-terra.webp', '#0971CE'),
      t('Multispectral'),
      t('Thermal / IR'),
      t('LiDAR'),
      t('GCP set-up'),
      t('Flight planning & logs'),
    ],
  },
  {
    group: 'AI & Deep Learning',
    items: [
      i('PyTorch', 'pytorch.svg', '#EE4C2C'),
      t('YOLO11'),
      t('Mask R-CNN'),
      t('scikit-learn'),
      t('LIME'),
      t('SHAP'),
      t('Image classification'),
    ],
  },
  {
    group: 'Languages & Libraries',
    items: [
      i('Python', 'python.svg', '#3776AB'),
      i('Java', 'java.svg', '#007396'),
      i('SQL', 'sql.svg', '#336791'),
      i('MySQL', 'mysql.svg', '#4479A1'),
      i('JavaScript', 'javascript.svg', '#b8a200'),
      i('HTML5', 'html5.svg', '#E34F26'),
      i('CSS3', 'css3.svg', '#1572B6'),
      i('Flask', 'flask.svg', '#5a5a5a'),
      i('Pandas', 'pandas.svg', '#150458'),
      i('NumPy', 'numpy.svg', '#4d77cf'),
      t('React'),
    ],
  },
  {
    group: 'IT & Systems',
    items: [
      i('Active Directory', 'active-directory.svg', '#003366'),
      i('ServiceNow', 'servicenow.png', '#00b0a1'),
      i('MuleSoft', 'mulesoft.svg', '#0a6b9c'),
      i('TeamDynamix', 'teamdynamix.svg', '#0082C9'),
      i('Remote Desktop', 'remote-desktop.svg', '#0072C6'),
      i('VPN', 'cisco.svg', '#008273'),
      i('Windows 10 / 11', 'windows.svg', '#0a7fb0'),
      i('Windows Server', 'windows-server-2019.svg', '#0a7fb0'),
      i('Linux', 'linux.svg', '#c99a00'),
    ],
  },
  {
    group: 'Developer Tools',
    items: [
      i('GitHub', 'github.svg', '#F14E32'),
      i('VS Code', 'vscode.svg', '#0c5e99'),
      i('Jupyter', 'jupyter.svg', '#b5560a'),
      i('Colab', 'colab.svg', '#a87300'),
      i('Anaconda', 'anaconda.svg', '#2a8a3e'),
    ],
  },
  {
    group: 'Google Workspace',
    items: [
      i('Google Cloud', 'google-cloud.svg', '#3367d6'),
      i('Google Docs', 'google-docs.svg', '#3367d6'),
      i('Google Sheets', 'google-sheets.svg', '#1e7e45'),
      i('Google Forms', 'google-forms.svg', '#5b3a9b'),
      i('Google Drive', 'google-drive.svg', '#3367d6'),
      i('Google Calendar', 'google-calendar.svg', '#3367d6'),
      i('Gmail', 'gmail.svg', '#111111'),
      i('Google Scholar', 'google-scholar.svg', '#3367d6'),
      i('Gemini', 'gemini.svg', '#5b4a8a'),
    ],
  },
  {
    group: 'Microsoft 365',
    items: [
      i('Microsoft 365', 'microsoft-365.svg', '#0a7fb0'),
      i('Copilot', 'copilot.svg', '#2525b0'),
      i('SharePoint', 'sharepoint.svg', '#036c70'),
      i('Word', 'word.svg', '#185abd'),
      i('Excel', 'excel.svg', '#217346'),
      i('PowerPoint', 'powerpoint.svg', '#b7462a'),
      i('Outlook', 'outlook.svg', '#0072C6'),
      i('Teams', 'teams.svg', '#6264a7'),
      i('OneDrive', 'onedrive.svg', '#094AB2'),
      i('Zoom', 'zoom.svg', '#0B5CFF'),
      i('Adobe Acrobat', 'adobe.svg', '#8a1010'),
    ],
  },
  {
    group: 'GIS Analytical Skills',
    items: [
      t('Spatial data analysis'),
      t('Model Builder'),
      t('Geodatabase management'),
      t('Task automation'),
      t('Georeferencing & digitizing'),
      t('Projections & coordinate systems'),
      t('Data quality assurance'),
      t('Metadata creation'),
      t('Satellite imagery interpretation'),
      t('Raster processing'),
      t('GPS data collection'),
    ],
  },
];

// Spoken languages, shown as a small honeycomb under the skills.
// Fluent: English, Telugu. Conversational: Hindi, Spanish.
export const languages = ['English', 'Telugu', 'Hindi', 'Spanish'];
