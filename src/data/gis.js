// GIS landscape analysis cards on the home page. Each card opens its full write-up
// on the GIS projects page (#/gis/<id>, content in gisPage.js). `doc` is the project folder link.

export const gisProjects = [
  {
    id: "vulnerable-lands",
    title: "Assessment of Public Conservation Lands Vulnerable to E. coli-Impaired Streams in Missouri",
    meta: "Landscape Analysis (GEO 669) · ArcGIS Pro · Spatial Overlay · 10 km Buffer",
    summary: "Filtered Missouri’s 303(d) list to rural nonpoint-source streams impaired by E. coli, built a 10 km buffer, merged DNR and Department of Conservation lands, and selected the lands inside the buffer to map conservation areas most at risk of waterborne contamination (GEO 669, ArcGIS Pro).",
    image: "/images/maps/gis-vulnerable-lands.png",
    doc: "https://livemissouristate-my.sharepoint.com/:f:/g/personal/pg84s_login_missouristate_edu/EhDkzcRXjIpNsOKkma8lL4gBHVtnx9fK4_sDUioIfKSQTg?e=4dVSuI",
  },
  {
    id: "precip-interpolation",
    title: "Precipitation Interpolation and Watershed-Based Rainfall Normalization (Minnesota, August 2007)",
    meta: "Landscape Analysis (GEO 669) · ArcGIS Pro · Spatial Analyst · Ordinary Kriging · Zonal Statistics",
    summary: "Interpolated rain-gauge totals from the August 18–20, 2007 storm with Ordinary Kriging (exponential semivariogram, 1 km cells), converted the surface to rainfall volume, and used Zonal Statistics to total and normalize rainfall for each Level-07 minor watershed.",
    image: "/images/maps/gis-precipitation-interpolation.jpg",
    doc: "https://livemissouristate-my.sharepoint.com/:f:/g/personal/pg84s_login_missouristate_edu/Er2hcterA8hKpVlTjQDL-XEBg63xJTq7KDYO-fspt8rw7Q?e=nebIZc",
  },
  {
    id: "viewsheds",
    title: "Line-of-Sight Viewshed Analysis for Wireless Coverage & Monitoring (Winona County, Minnesota)",
    meta: "Landscape Analysis (GEO 669) · ArcGIS Pro · DEM-based visibility · Observer points & tower height",
    summary: "Ran a geodesic frequency viewshed on a 30 m DEM to test whether flood-monitoring stations could reach at least two 800 MHz towers by line of sight. No station met the two-tower redundancy rule, so the report recommends added towers or repeaters, taller masts or other backhaul.",
    image: "/images/maps/gis-viewsheds.jpg",
    doc: "https://livemissouristate-my.sharepoint.com/:f:/g/personal/pg84s_login_missouristate_edu/EhDkzcRXjIpNsOKkma8lL4gBHVtnx9fK4_sDUioIfKSQTg?e=aIJ0SQ",
  },
  {
    id: "watershed-delineation",
    title: "Garvin Brook Watershed Delineation and Hydrologic Analysis (Minnesota)",
    meta: "Surface Hydrology Modeling · ArcGIS Pro · LiDAR DEM · Watershed Delineation",
    summary: "Conditioned a 3 m LiDAR DEM (Fill), derived D8 flow direction and flow accumulation, snapped the pour point to the main channel and delineated the Garvin Brook watershed, then checked the boundary against hillshade and aerial imagery.",
    image: "/images/maps/gis-watershed-delineation.jpg",
    doc: "https://livemissouristate-my.sharepoint.com/:f:/g/personal/pg84s_login_missouristate_edu/Erp63jie6HRCqHteGalnlC8BLQMPEN8sX0Af90k6EK4iNw?e=8daqpD",
  },
];
