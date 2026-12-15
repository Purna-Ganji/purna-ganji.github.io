// Online project reports, shown at #/project/<slug>.
// Keyed by the project's slug in projects.js. A project with an entry here gets a
// "Read report" button on its card instead of an external document link.
//
// Each section can have any of: paragraphs, flow, list (ordered or not), table, after.
// List items are plain strings, or [label, text] to show a bold label first.

export const reports = {
  'vineyard-uav-acquisition': {
    facts: [
      ['Site', 'Fruit Experiment Station, Mountain Grove, Missouri'],
      ['Role', 'Graduate Research Assistant, SEES Lab, Missouri State University'],
      ['Sensors', '7-band multispectral, thermal (IR), LiDAR, GNSS/RTK'],
      ['Software', 'DJI Terra, Agisoft Metashape Professional, ArcGIS Pro (ModelBuilder)'],
    ],
    sections: [
      {
        heading: 'Summary',
        paragraphs: [
          'Repeated UAV surveys of vineyard rows and walnut trees produced georeferenced multispectral, thermal and LiDAR products for crop-health and structure analysis. Each survey was processed into orthomosaics, point clouds and elevation models in DJI Terra and Agisoft Metashape Professional, then analysed in ArcGIS Pro.',
          'Because the site, sensors and processing settings stayed the same from month to month, the ArcGIS Pro stage was built once as an ArcGIS ModelBuilder model and re-run on each new month’s data. That kept the monthly products consistent and directly comparable, and removed most of the manual repetition.',
        ],
      },
      {
        heading: 'Objectives',
        list: {
          ordered: true,
          items: [
            'Capture multispectral, thermal and LiDAR data over the same plots on a repeating schedule.',
            'Turn each capture into georeferenced, analysis-ready products with consistent settings.',
            'Track crop health and canopy structure over time in ArcGIS Pro for agricultural and environmental research.',
          ],
        },
      },
      {
        heading: 'Sensors and equipment',
        table: {
          head: ['Sensor or tool', 'Data captured', 'Used for'],
          rows: [
            ['7-band multispectral camera', 'Visible, red-edge and near-infrared reflectance', 'Vegetation indices such as NDVI, crop-health mapping'],
            ['Thermal (IR) camera', 'Canopy surface temperature', 'Post-flight thermal analysis of vines and walnut trees'],
            ['LiDAR sensor', '3D point returns', 'Canopy structure, terrain and elevation models'],
            ['GPS/GNSS with RTK, ground control points', 'Positioning', 'Accurate georeferencing of every product'],
          ],
        },
      },
      {
        heading: 'Flight planning and data acquisition',
        paragraphs: ['Every mission followed the same plan, so each month’s data lined up with the last.'],
        list: {
          ordered: true,
          items: [
            ['Mission planning', 'fixed flight areas over the vineyard rows and walnut trees, with the same flight settings reused each month.'],
            ['Pre-flight checks', 'battery charge and condition, firmware updates for aircraft and sensors, sensor and GNSS/RTK readiness, and site safety.'],
            ['Ground control', 'ground control points placed and surveyed with GPS/GNSS for accurate georeferencing.'],
            ['Capture', 'multispectral, thermal (IR) and LiDAR data collected over the plots.'],
            ['Flight logging', 'each flight recorded in the flight log, with batteries and equipment tracked after landing.'],
            ['Data hand-off', 'raw imagery and LiDAR files organised by date and sensor for processing.'],
          ],
        },
      },
      {
        heading: 'Processing workflow',
        paragraphs: ['Raw captures went through photogrammetry and LiDAR processing first, then into ArcGIS Pro for analysis.'],
        table: {
          head: ['Stage', 'Software', 'Input', 'Output'],
          rows: [
            ['Multispectral processing', 'Agisoft Metashape Professional, DJI Terra', 'Multispectral images, ground control points', 'Reflectance orthomosaics'],
            ['Thermal processing', 'Agisoft Metashape Professional, DJI Terra', 'Thermal (IR) images', 'Thermal orthomosaics'],
            ['LiDAR processing', 'DJI Terra', 'LiDAR returns with GNSS/RTK positions', 'Classified point clouds'],
            ['Surface modelling', 'Agisoft Metashape Professional, DJI Terra', 'Point clouds', 'Elevation and 3D surface models'],
            ['Analysis', 'ArcGIS Pro (ModelBuilder)', 'All of the above', 'Vegetation-index rasters, monthly crop-health layers, maps'],
          ],
        },
        after: 'QA/QC at each stage covered alignment quality, georeferencing against the ground control points, and data gaps.',
      },
      {
        heading: 'Monthly automation with ArcGIS ModelBuilder',
        paragraphs: [
          'The ArcGIS Pro processing was automated with a single ModelBuilder model, because the parameters did not change between monthly surveys. The study area, coordinate system, cell size, band settings and index formulas stayed fixed, so only the input data changed each month.',
        ],
        flow: {
          steps: [
            ['New month’s data', 'Orthomosaics, thermal and LiDAR products'],
            ['ModelBuilder model', 'Fixed parameters, run in ArcGIS Pro'],
            ['Monthly products', 'Index rasters and crop-health layers'],
            ['Compare over time', 'Same settings, so months line up'],
          ],
          highlight: 1,
          loop: 'Next month: point the model at the new data and run it again',
        },
        list: {
          items: [
            ['Consistency', 'identical parameters every month, so changes in the outputs reflect the crop, not the processing.'],
            ['Time saved', 'one run replaces repeating each tool by hand.'],
            ['Fewer errors', 'no settings re-typed, so no month is processed with a mismatched value.'],
            ['Documentation', 'the model itself records the workflow, so others can repeat it.'],
          ],
        },
      },
      {
        heading: 'Products',
        table: {
          head: ['Product', 'Source', 'What it shows'],
          rows: [
            ['Multispectral orthomosaics', '7-band camera', 'Reflectance across the vineyard rows and walnut trees'],
            ['Vegetation-index rasters (e.g. NDVI)', 'Multispectral orthomosaics', 'Relative vigour and crop health'],
            ['Thermal orthomosaics', 'Thermal (IR) camera', 'Canopy temperature, an indicator of water stress'],
            ['Point clouds', 'LiDAR and photogrammetry', '3D structure of vines, trees and terrain'],
            ['Elevation and surface models', 'Point clouds', 'Terrain and canopy height'],
            ['Monthly crop-health layers and maps', 'ArcGIS Pro (ModelBuilder)', 'Change in crop condition between surveys'],
          ],
        },
        after: 'In ArcGIS Pro the products were combined with other spatial data for agricultural and environmental analysis, and shared with research stakeholders as maps and through ArcGIS Online.',
      },
      {
        heading: 'Lessons learned',
        list: {
          items: [
            ['Repeatability matters more than any single flight', 'fixed flight plans, ground control and one ModelBuilder model made month-to-month comparison possible.'],
            ['Field logistics drive data quality', 'battery management, firmware and pre-flight checks decided whether a flight produced usable data.'],
            ['Multi-sensor data needs one positioning frame', 'RTK and ground control points kept multispectral, thermal and LiDAR products aligned.'],
          ],
        },
      },
      {
        heading: 'Next steps',
        list: {
          items: [
            'Extract per-row and per-tree statistics from the monthly layers to build a crop-health time series.',
            'Export the ModelBuilder model to a Python (ArcPy) script so it can run on a schedule.',
            'Add field measurements to test how well NDVI and canopy temperature track vine and tree condition.',
          ],
        },
      },
    ],
  },
};
