// Online project reports, shown at #/project/<slug>.
// Keyed by the project's slug in projects.js. A project with an entry here gets a
// "Read report" button on its card instead of an external document link.
//
// Each section can have any of: paragraphs, flow, list (ordered or not), table, after.
// List items are plain strings, or [label, text] to show a bold label first.

export const reports = {
  'vineyard-uav-acquisition': {
    lede: 'Repeated drone surveys of vineyard rows and walnut trees, turned into georeferenced multispectral, thermal and LiDAR products for crop-health and canopy-structure analysis, with the monthly GIS processing automated in ArcGIS ModelBuilder.',
    facts: [
      ['Site', 'Fruit Experiment Station, Mountain Grove, Missouri'],
      ['Sensors', '7-band multispectral, thermal (IR), LiDAR, GNSS/RTK'],
      ['Processing', 'DJI Terra, Agisoft Metashape Professional'],
      ['Analysis', 'ArcGIS Pro (ModelBuilder, Spatial Analyst, Image Analyst), ArcGIS Online'],
    ],
    sections: [
      {
        heading: 'Summary',
        image: { src: '/images/projects/vineyard-point-cloud.jpg', caption: 'Point cloud of the vineyard rows from a UAV survey.' },
        paragraphs: [
          'Each survey was processed into orthomosaics, point clouds and elevation models in DJI Terra and Agisoft Metashape Professional, then analysed in ArcGIS Pro.',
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
            ['Thermal (IR) camera', 'Canopy surface temperature', 'Thermal analysis of vines and walnut trees'],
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
            ['LiDAR processing', 'DJI Terra', 'LiDAR returns with GNSS/RTK positions', 'Cleaned, classified point clouds'],
            ['Surface modelling', 'Agisoft Metashape Professional, DJI Terra', 'Point clouds', 'DEM, DSM, DTM, contours and 3D surface models'],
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
        heading: 'GIS products created',
        table: {
          head: ['Product', 'Source', 'What it shows'],
          rows: [
            ['Multispectral orthomosaics', '7-band camera', 'Reflectance across the vineyard rows and walnut trees'],
            ['Vegetation-index rasters (e.g. NDVI)', 'Multispectral orthomosaics', 'Relative vigour and crop health'],
            ['Thermal orthomosaics', 'Thermal (IR) camera', 'Canopy temperature, an indicator of water stress'],
            ['Classified point clouds', 'LiDAR and photogrammetry', '3D structure of vines, trees and terrain'],
            ['DEM / DSM / DTM and contours', 'Point clouds', 'Terrain and canopy height'],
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
        level: 3,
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
  'vine-trunk-detection': {
    lede: 'Finding every vine in a vineyard from drone photos, including the ones the canopy hides: I compared three deep-learning detectors for visible trunks, then built a camera-projection pipeline that places hidden trunks to within about 10 cm.',
    stats: [
      ['3 model families', 'YOLO11, DINOv3 and RT-DETR fine-tuned and compared on one split'],
      ['~70% lower error', 'median hidden-trunk position error at 39 ft, from 29.5 cm to 9.1 cm'],
      ['~17,000', 'estimated vine positions generated across 285 photos'],
      ['22,615', 'trunk labels across 855 high-resolution UAV photos'],
    ],
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'Mapping individual vines from the air is hard: trunks are small, repeat every 1.4 m along the row and are often hidden by the canopy. In the August photos, 66–79% of vines had no visible trunk label. The work had two linked parts: detecting the trunks that are visible, and locating the ones that are not.',
        ],
      },
      {
        heading: 'Data',
        list: {
          items: [
            '855 RGB drone photos (4056 × 3040 px) from three seasons (August 2024, March 2025 and July 2025), flown at 39, 65 and 100 ft.',
            '22,615 trunk labels, plus an RTK GPS survey of 120 vines and 60 row posts.',
            'A leakage-reduced split of 709 samples into training, validation and test sets. Neighbouring photos overlap by 75–82%, so a random split would put near-copies of test images into training and inflate the scores.',
          ],
        },
      },
      {
        heading: '1. Trunk detection',
        paragraphs: ['I fine-tuned and compared three model families on the same split:'],
        table: {
          head: ['Model', 'Type', 'Role'],
          rows: [
            ['YOLO11n-seg', 'Single-stage CNN detector / segmenter (Ultralytics)', 'Baseline'],
            ['DINOv3 ViT-S', 'Self-supervised vision transformer backbone (LightlyTrain)', 'Foundation-model comparison'],
            ['RT-DETR-l', 'Real-time detection transformer', 'Best model; trained at 1024 and 1536 px'],
          ],
        },
        after: 'RT-DETR clearly outperformed the YOLO11 baseline, and a higher input resolution (1536 px) helped further. RT-DETR-l is about 11× larger than YOLO11n, so this compares specific models rather than architectures.',
      },
      {
        heading: 'Box metrics understate localisation',
        level: 3,
        paragraphs: [
          'In a sample of March validation photos, most trunks counted as “missed” had a prediction centred within 0.3 m: the model found the trunk, but its box shape didn’t match the label. For mapping vines, the trunk’s position matters more than its box outline, so I evaluated held-out test results by matching predicted centres to labels within 0.3 m, per season.',
        ],
      },
      {
        heading: 'Fixing a failed training run',
        level: 3,
        paragraphs: [
          'RT-DETR first stayed near zero accuracy. A 16-image overfit test showed the training setup was at fault, not the data. I traced it to two YOLO-oriented defaults: gradient accumulation and the warmup bias learning rate. After the fix, the model fitted those 16 check images almost perfectly, confirming the setup, and full training worked.',
        ],
      },
      {
        heading: '2. Locating hidden trunks',
        paragraphs: ['I projected the GPS-surveyed vines into each August photo to estimate where every trunk should appear, visible or not.'],
        flow: {
          steps: [
            ['Replace the camera model', 'Photogrammetry-solved positions, rotations and lens distortion'],
            ['Find the error source', 'Errors shared across whole photos: survey vs 3D model'],
            ['Correct each flight', 'One six-parameter transform per flight'],
            ['Add terrain height', 'Each vine’s surveyed ground height'],
          ],
          highlight: 2,
        },
        table: {
          head: ['Flight altitude', 'Median error before', 'After per-flight correction', 'With per-vine height'],
          rows: [
            ['39 ft', '29.5 cm', '12.3 cm', '9.1 cm'],
            ['65 ft', '35.7 cm', '16.3 cm', 'Not tested'],
            ['100 ft', '43.0 cm', '18.0 cm', 'Not tested'],
          ],
        },
        after: 'Measured on visible, labelled trunks, matched within 0.7 m. Assuming the camera pointed straight down had put posts about 0.5 m off. The pipeline produced about 17,000 estimated vine positions across 285 photos. As an independent check, 72–94% of hidden points fell inside labelled vine rows when projected at canopy height, against 9–14% by chance.',
      },
      {
        heading: '3. Multi-frame fusion',
        paragraphs: [
          'I aligned neighbouring photos with SIFT features and RANSAC to test whether combining detections across frames would remove false positives. It didn’t help: the same false detections appeared at the same ground spots in neighbouring photos, so cross-frame confirmation couldn’t filter them out. That points the next improvements at the model and the labels rather than at post-processing.',
        ],
      },
      {
        heading: 'Limitations',
        list: {
          items: [
            'Held-out test results cover the 39 ft flights only.',
            'Hidden-trunk positions cover August only, because the other flights lack solved camera data.',
            'Position along the row isn’t independently verified for hidden trunks.',
          ],
        },
        after: 'Ongoing, unpublished research. Detailed model metrics are available on request.',
      },
    ],
  },
  'neon-plant-diversity': {
    lede: 'An automated Python/ArcPy pipeline that turns National Ecological Observatory Network (NEON) plant field surveys from California sites into analysis-ready GIS layers, explored through interactive ArcGIS dashboards.',
    stats: [
      ['5-stage', 'Python / ArcPy processing pipeline'],
      ['40%', 'less manual processing effort'],
      ['50,000+', 'records explorable in ArcGIS dashboards'],
    ],
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'NEON’s plant presence data is rich, but summarizing it by site by hand is slow and hard to repeat. The goal was a repeatable workflow that prepares the field data for spatial analysis and makes plant diversity across sites easy to explore.',
        ],
      },
      {
        heading: 'Data',
        paragraphs: [
          'NEON plant presence and percent-cover field surveys from multiple California sites. NEON is a continental-scale ecological monitoring program funded by the U.S. National Science Foundation.',
        ],
      },
      {
        heading: 'Processing pipeline',
        paragraphs: ['I wrote a 5-stage Python and ArcPy pipeline to replace manual GIS steps.'],
        flow: {
          steps: [
            ['Clean', 'Raw field records'],
            ['Reproject', 'Common coordinate system'],
            ['Clip', 'To the study sites'],
            ['Transform', 'Diversity metrics per site'],
            ['Publish', 'Hosted layers on ArcGIS Online'],
          ],
          highlight: 3,
        },
        after: 'Running these steps as one scripted pipeline cut manual processing effort by about 40% and makes the analysis repeatable.',
      },
      {
        heading: 'Interactive dashboard',
        paragraphs: [
          'The published layers feed ArcGIS dashboards covering more than 50,000 records across the California sites, so plant diversity can be compared and filtered by site without re-running any analysis.',
        ],
      },
    ],
  },
  'wichita-auto-theft': {
    lede: 'A one-page tactical product built from the Wichita Police Department’s public crime feed: where and when auto thefts concentrate, and which patrol and prevention steps follow.',
    stats: [
      ['36% in 13%', 'of auto thefts (152 of 420) fell in 13% of the active urban area (82 of 627 hexagons)'],
      ['27,589', 'duplicate records found and removed from the public feed (55,481 → 27,892)'],
      ['420', 'auto thefts analyzed, from 314 distinct cases'],
      ['4 iterations', 'of the hot spot analysis to reach a patrol-scale answer'],
    ],
    sections: [
      {
        heading: 'The brief',
        image: { src: '/images/projects/wichita-auto-theft.jpg', caption: 'The final one-page brief (ANSI landscape letter), exported from an ArcGIS Pro layout. Click to enlarge.', zoom: true },
        paragraphs: ['Bottom line: 36% of auto thefts (152 of 420 vehicles) occurred in 13% of Wichita’s active urban area.'],
        list: {
          items: [
            ['Two significant clusters', 'a large central cluster (beats 12, 21, 22, 23, 31, 43 and neighbors) and a smaller east cluster (beats 33 and 35), at 95–99% confidence.'],
            ['Six beats', '(12, 43, 21, 31, 23, 22) hold 58% of hot-spot thefts; beats 12 and 43 lead with 18 and 17.'],
            ['Residences', '64% of hot-spot thefts were from residences, mostly single-family homes (47%); only 7% from city streets.'],
          ],
        },
      },
      {
        heading: 'Data',
        list: {
          items: [
            ['Source', 'City of Wichita open-data ArcGIS FeatureServer, layer “Wichita Crimes 90 Days”, the public version of WPD’s crime records.'],
            ['Coverage', 'the last 90 days only, with locations generalized to the 100 block. Snapshot taken for Aug 30 – Nov 28, 2026: 55,481 raw records.'],
            ['Snapshot', 'the live layer changes daily, so I copied it into a file geodatabase (Copy Features) to get a fixed, reproducible dataset. The service returns at most 2,000 records per request; ArcGIS Pro pages through them automatically.'],
            ['Coordinate system', 'served in Web Mercator; analysis done in NAD 1983 StatePlane Kansas South (FIPS 1502, US feet), so distances and hexagon sizes are in true feet.'],
          ],
        },
        table: {
          head: ['Field', 'Meaning', 'Use in the project'],
          rows: [
            ['INCREPORT', 'Case / report number', 'Duplicate key; distinct case count'],
            ['PBADDRESS', '100-block address', 'Duplicate key'],
            ['STARTDATETIME', 'Reported start date and time', 'Duplicate key; date range; time-of-day analysis'],
            ['OFFENSE_CO / OFFENSE_DE', 'Offense code / description', 'Duplicate key (keeps multi-offense cases)'],
            ['CATEGORY', 'Offense group', 'Choosing and filtering the offense'],
            ['BEAT', 'Patrol beat', 'Beat counts for hot-spot thefts'],
            ['PLACEDESC', 'Place type', 'Residence vs street vs commercial'],
            ['LATITUDE / LONGITUDE', 'Coordinates', 'Finding missing or invalid locations'],
          ],
        },
      },
      {
        heading: 'Data quality and cleaning',
        list: {
          items: [
            ['Missing locations', '139 raw rows had null coordinates and plotted at 0,0 (“Null Island” off Africa). They were excluded from mapping.'],
            ['Duplicated feed', 'nearly every row appeared twice. A count query against the service itself also returned 55,481, confirming the duplicates are in the city’s public feed, not my export.'],
            ['Careful de-duplication', 'Delete Identical on case number + offense code + start time + address removed 27,589 rows, leaving 27,892. Matching on case number alone would have deleted real multi-offense cases (for example, one case with both a drug and a DUI offense).'],
            ['Audit trail', 'a mapping table records every removed ID, so the cleaning can be checked.'],
          ],
        },
      },
      {
        heading: 'Choosing the offense',
        level: 3,
        paragraphs: ['Summary Statistics by category showed the mix of the 27,892 deduplicated records (561 had a blank category):'],
        bars: {
          items: [
            ['Misc. reports', 3526], ['Misc. offenses', 3131], ['Simple assault', 2665], ['Traffic', 2511], ['Larceny', 2129],
            ['Vandalism', 1524], ['Drugs', 1415], ['Auto theft', 425], ['Residential burglary', 246],
          ],
          highlight: 'Auto theft',
        },
        after: 'I chose auto theft: enough points for a reliable hot spot analysis, a priority of WPD’s Property Crimes Reduction Task Force, and a low clearance rate (about 22% in WPD’s 2025 annual report). Larceny was too broad and residential burglary too thin. Auto thefts with a valid location gave 420 records from 314 distinct cases (some cases list several vehicles).',
      },
      {
        heading: 'Hot spot analysis: four iterations',
        paragraphs: [
          'Optimized Hot Spot Analysis (Getis-Ord Gi*) on hexagons. The first three runs each produced a statistically valid but operationally useless answer, so I changed one thing at a time until the result worked at patrol scale.',
        ],
        table: {
          head: ['Run', 'Setup', 'Result', 'Problem'],
          rows: [
            ['v1', 'Hexagons (~0.5 mi), no study area', 'Only the 220 hexagons with ≥1 theft analyzed; 31 significant', 'Zero-theft areas ignored'],
            ['v2', 'Bounded by a convex hull of in-city records', '1,622 hexagons; 1,303 significant', 'Farmland and nearby towns made it “city vs countryside”'],
            ['v3', 'Active urban footprint: 627 hexagons with ≥5 crimes of any type', '466 of 627 significant', 'One citywide blob (default band ~3.6 mi)'],
            ['v4 (final)', 'Same footprint, distance band set to 1 mile (5,280 ft), FDR correction', '94 significant hexagons; 82 at 95–99%', 'Patrol-scale clusters'],
          ],
        },
        after: 'Building the study area exposed the Null Island problem a second time: the first convex hull included the 0,0 points and stretched to Africa, so I limited it to records inside a Wichita coordinate window (excluding 129 deduplicated records, ~0.5%). The urban footprint came from Generate Tessellation (5,000,000 sq ft hexagons) and Summarize Within. No cold spots appeared, because most hexagons hold 0–1 thefts (mean 0.66).',
      },
      {
        heading: 'Where: two clusters',
        list: {
          items: [
            ['Large central cluster', 'north part (beats 41–44, 48), core (12, 14, 21, 22, 31) and south part (13, 23, 24, 25, 26), roughly 13th St N to 31st St S.'],
            ['Smaller east cluster', 'beats 33 and 35 (edges 32, 36), around Kellogg east of I-35.'],
          ],
        },
      },
      {
        heading: 'Hot-spot thefts by beat (152 thefts in the 95–99% hexagons)',
        level: 3,
        bars: { items: [['Beat 12', 18], ['Beat 43', 17], ['Beat 21', 15], ['Beat 31', 15], ['Beat 23', 12], ['Beat 22', 11]] },
        after: 'These six beats hold 88 of the 152 hot-spot thefts (58%); beats 12 and 43 alone hold 35 (23%).',
      },
      {
        heading: 'From what kind of place',
        level: 3,
        bars: { items: [['Single-family home', 47], ['Apartment', 14], ['City street', 7]], unit: '%' },
        after: 'All residence types together account for 97 of 152 hot-spot thefts (64%), so prevention belongs on residential streets.',
      },
      {
        heading: 'When: auto thefts by hour of day (all 420)',
        level: 3,
        columns: {
          values: [23, 18, 17, 12, 16, 19, 13, 5, 18, 18, 5, 5, 26, 17, 16, 11, 15, 23, 20, 18, 25, 36, 25, 19],
          highlightFrom: 17,
          highlightTo: 23,
          legend: ['5 PM – midnight', 'Other hours'],
        },
        after: '166 thefts (40%) happened between 5 PM and midnight, peaking at 36 at 9 PM; another 105 (25%) between midnight and 5 AM. A day × hour heat chart showed Monday, Friday and Sunday evenings as the busiest. The noon and midnight spikes may partly reflect default or rounded report times.',
      },
      {
        heading: 'Recommendations',
        list: {
          items: [
            ['Directed patrol', 'in beats 12, 43, 21, 31 and 33/35 from 5 PM to midnight, especially Monday, Friday and Sunday evenings, on residential streets inside the hot-spot hexagons.'],
            ['Residential prevention outreach', '(lock vehicles, take keys) in hot-spot neighborhoods, plus case linkage of the 152 hot-spot cases to support investigators, given auto theft clearance of about 22%.'],
          ],
        },
      },
      {
        heading: 'Caveats',
        list: {
          items: [
            'Locations are generalized to the 100 block; results are reported at hexagon and beat level only.',
            'STARTDATETIME is a reported time, so the actual theft time is uncertain and may lag.',
            'Public data is unofficial and may differ from KBI/UCR figures.',
            '90 days only: no seasonality or year-over-year comparison.',
            'Data-quality issues in the feed: duplicated records, records without usable locations, blank or unusual beat values and blank categories.',
            'The brief’s hour-of-day chart counts only thefts visible in the map frame (~300 of 420); full-city figures are given above.',
          ],
        },
      },
      {
        heading: 'Tools and methods',
        pills: ['ArcGIS Pro', 'Optimized Hot Spot Analysis (Getis-Ord Gi*)', 'FDR correction', 'Generate Tessellation', 'Summarize Within', 'Delete Identical', 'Summary Statistics', 'Minimum Bounding Geometry', 'Select By Location', 'Arcade (Calculate Field)', 'ArcGIS REST query', 'Layout & charts'],
      },
    ],
  },
};
