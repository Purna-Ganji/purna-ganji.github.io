// Cartography gallery. One entry per map image in public/images/maps/.
// `sections` is the write-up shown beside the enlarged map.

export const maps = [
  {
    title: "Spatial & Temporal Evolution of September Air Temperature, China (1854–2014)",
    image: "/images/maps/china-september-temperature-1854-2014.gif",
    subtitle: "Animated GeoVisualization · Temporal evolution · Interpolated climate surfaces",
    tags: ["GIF", "Temporal", "Climate", "ArcGIS Pro"],
    summary: "Animated map showing long-term September air temperature patterns across China from 1854 to 2014.",
    sections: [
      {
        heading: "Overall Objective",
        paragraphs: [
          "Model, visualize, and animate the long-term spatial and temporal patterns of September air temperature across China from 1854 to 2014 using kriging interpolation and consistent symbology parameters, enabling clear communication of historical climate trends through geospatial animation.",
        ],
      },
      {
        heading: "1) Data Processing & Preparation",
        items: [
          "Collected point temperature data spanning 160 years (1854-2014) for September months",
          "Processed and organized temporal data into decadal intervals in ArcGIS Pro",
          "Applied uniform coordinate system (WGS 1984 Web Mercator Auxiliary Sphere) for spatial consistency",
        ],
      },
      {
        heading: "2) Spatial Interpolation & Surface Generation",
        paragraphs: [
          "Applied geostatistical analysis to create continuous temperature surfaces:",
        ],
        items: [
          "Ordinary Kriging:",
          "Used Spatial Analyst Toolbox for optimal interpolation of point temperature data",
          "Raster Generation:",
          "Created 17 individual raster surfaces representing each time period",
          "Quality Control:",
          "Validated interpolation results against original point data",
        ],
      },
      {
        heading: "3) Cartographic Standardization",
        items: [
          "Applied consistent symbology range (273 K – 308 K) across all 17 raster maps",
          "Overlaid China and neighboring country boundaries for geographic context",
          "Exported all maps as high-resolution PNG images at 300 DPI",
        ],
      },
      {
        heading: "4) Animation Production",
        items: [
          "Compiled 17 raster maps into sequential animation using Python-based automation",
          "Configured one-second display per frame with smooth fade transitions",
          "Produced final animated visualization showing spatial and temporal temperature evolution",
        ],
      },
      {
        heading: "Data Sources",
        items: [
          "Historical Temperature Records: Point temperature data for China (1854-2014)",
          "Administrative Boundaries: China and neighboring country polygons for map context",
          "Base Cartography: Reference layers for geographic orientation",
        ],
      },
      {
        heading: "Coordinate Systems / Projections",
        items: [
          "Primary Projection: WGS 1984 Web Mercator Auxiliary Sphere",
          "Rationale: Ensured spatial consistency across all temporal outputs",
          "Standardization: Uniform coordinate reference for accurate temporal comparison",
        ],
      },
      {
        heading: "Assumptions & QA/QC",
        items: [
          "Interpolation Method: Ordinary Kriging provided optimal surface estimation",
          "Temporal Resolution: Decadal intervals adequately captured climate trends",
          "Data Consistency: Measurement methods consistent across 160-year period",
          "Visual Validation: Manual verification of interpolation results against source data",
        ],
      },
      {
        heading: "Results (Findings)",
        items: [
          "Successfully generated 17 temporally sequential temperature surfaces",
          "Revealed persistent north–south temperature gradient across all time periods",
          "Detected northward shift of warmer zones over the decades",
          "Identified progressive warming trend consistent with observed climate change patterns",
          "Produced compelling animated visualization bridging scientific analysis and visual storytelling",
        ],
      },
      {
        heading: "Conclusion",
        paragraphs: [
          "The spatiotemporal animation successfully visualized 160 years of September temperature patterns across China, clearly demonstrating both spatial gradients and temporal warming trends. The methodology combining kriging interpolation with standardized cartography and animation techniques proved effective for communicating complex climate data through intuitive visual storytelling.",
        ],
      },
      {
        heading: "Implications / Next Steps",
        items: [
          "Climate Communication: Enhanced tools for communicating climate change impacts to diverse audiences",
          "Educational Applications: Valuable resource for climate science education and public awareness",
          "Methodological Expansion: Apply similar techniques to other climate variables and geographic regions",
          "Higher Temporal Resolution: Explore monthly or seasonal patterns beyond September data",
          "Interactive Development: Create web-based interactive versions for broader accessibility",
        ],
      },
      {
        heading: "Workflow",
        items: [
          "Data collection and temporal organization",
          "Coordinate system standardization",
          "Ordinary Kriging interpolation",
          "Cartographic standardization",
          "High-resolution export",
        ],
      },
      {
        heading: "Key Parameters",
        items: [
          "Time period: 1854-2014 (160 years)",
          "Temporal resolution: Decadal intervals",
          "Symbology range: 273 K – 308 K",
          "Output format: 300 DPI PNG sequences",
          "Animation: 1 second per frame with fades",
        ],
      },
      {
        heading: "Tools & Techniques",
        items: [
          "ArcGIS Pro: Spatial Analyst Toolbox",
          "Ordinary Kriging Interpolation",
          "Python Automation",
          "Temporal Visualization",
          "Cartographic Standardization",
        ],
      },
      {
        heading: "Deliverables",
        items: [
          "17 interpolated temperature surfaces",
          "Standardized cartographic series",
          "Animated temperature visualization",
          "Temporal trend analysis",
        ],
      },
    ],
  },
  {
    title: "Bivariate Choropleth: Hispanic Population & Number of Farms (U.S. Counties, 1997)",
    image: "/images/maps/bivariate-hispanic-farms-us-counties-1997.jpg",
    subtitle: "GeoVisualization · 3×3 quantile bivariate choropleth · County-level comparison",
    tags: ["Bivariate", "Choropleth", "Demographics", "Agriculture"],
    summary: "A bivariate choropleth showing how Hispanic population and farm counts overlap across U.S. counties in 1997.",
    sections: [
      {
        heading: "Map Type",
        paragraphs: [
          "This is a bivariate choropleth map, which simultaneously represents two variables across the same geographic units (counties). In this case:",
          "By combining both variables using a 3×3 quantile classification, the final colors represent low-to-high pairings of demographic intensity and agricultural activity.",
        ],
        items: [
          "Hispanic Population (1997) — shown in shades of pink/purple.",
          "Number of Farms (1997) — shown in shades of blue.",
        ],
      },
      {
        heading: "Findings",
        items: [
          "Regional Patterns: Southwest (Texas, New Mexico, Arizona, California): high Hispanic populations with varying farm densities; counties often appear in darker magenta/purple blends; Midwest & Great Plains (Iowa, Nebraska, Kansas, Dakotas): high farm counts but relatively low Hispanic populations; many counties trend toward deeper blues; Southeast (Mississippi, Alabama, Georgia, Carolinas): moderate farm counts with low Hispanic populations; lighter mixed shades are common.",
          "Urban vs. Rural Contrast: Urban counties (e.g., Los Angeles, Miami, Houston) show high Hispanic populations but fewer farms (strong pink/magenta); Rural agricultural counties (especially Midwest belts) show high farm numbers but lower Hispanic representation (deeper blue).",
          "City vs. Non-City Counties: City counties tend to have larger Hispanic populations and fewer farms; Non-city counties tend to be farm-intensive with lower Hispanic presence.",
          "Large vs. Small Hispanic Population Counties: Large Hispanic population counties (California’s Central Valley, South Texas, parts of Florida) show mixed agricultural intensity; Small Hispanic population counties (Midwest and interior Northeast) tend to have strong farming activity with limited Hispanic presence in 1997.",
        ],
      },
      {
        heading: "Classification Method",
        paragraphs: [
          "The map uses quantile classification in a 3×3 grid. Quantiles ensure an approximately equal number of counties in each class for both variables. This balances representation in bivariate mapping, but can slightly exaggerate differences where values cluster tightly.",
        ],
      },
      {
        heading: "Conclusion",
        paragraphs: [
          "The bivariate analysis highlights distinct regional overlap between demographic distribution and agricultural activity:",
          "Overall, this visualization provides a nuanced view of how demographic and agricultural patterns interacted across U.S. counties in the late 20th century.",
        ],
        items: [
          "Southwest & West Coast: Hispanic communities often coincide with agricultural hubs.",
          "Midwest: farming dominates but Hispanic presence was low in 1997.",
          "Urban areas: high Hispanic populations but fewer farms.",
        ],
      },
    ],
  },
  {
    title: "Bivariate Map: Hispanic Population & Renter Occupancy Rate (Texas Cities)",
    image: "/images/maps/bivariate-hispanic-renter-texas.jpg",
    subtitle: "GeoVisualization · Choropleth (counties) + Proportional Symbols (cities) · Quantiles (5 classes)",
    tags: ["Texas", "Bivariate", "Choropleth", "Proportional Symbols", "Quantiles"],
    summary: "Combined county-level renter occupancy (choropleth) with city-level Hispanic percentage (scaled circles) to examine spatial relationships across Texas.",
    sections: [
      {
        heading: "Map Design",
        paragraphs: [
          "This design supports simultaneous interpretation of a county-level housing characteristic (renting) and city-level demographic concentration (Hispanic %), helping reveal where both variables co-occur spatially.",
        ],
        items: [
          "Choropleth (counties): Renter Occupancy Rate, classified using Quantiles (5 classes).",
          "Proportional Symbols (cities): Pct_Hispanic displayed as scaled circles (raw percentages).",
        ],
      },
      {
        heading: "Relationship & Spatial Pattern",
        items: [
          "South Texas border region (e.g., McAllen, Laredo, Brownsville, El Paso) tends to combine large Hispanic population symbols with higher renter occupancy (darker choropleth classes).",
          "Northern and western Texas cities (e.g., Amarillo, Lubbock, Abilene) commonly show smaller Hispanic symbols and lower renter occupancy (lighter choropleth classes).",
          "Large metropolitan cores (Houston, Dallas, San Antonio) show both high Hispanic percentages and high renter rates, consistent with urban housing demand and immigrant community settlement patterns.",
        ],
      },
      {
        heading: "City vs. Non-City Areas",
        items: [
          "City areas generally exhibit higher renter occupancy than rural counties, reflecting urban rental markets.",
          "Non-city / rural areas tend to show lower Hispanic percentages and lower renter occupancy, often dominated by owner-occupied housing.",
        ],
      },
      {
        heading: "Small vs. Large Hispanic Population Cities",
        items: [
          "Smaller Hispanic population cities (often in North Texas suburbs) generally align with lower renter rates.",
          "Larger Hispanic population cities (South Texas border region and major urban cores) show a stronger co-occurrence with higher renter occupancy.",
        ],
      },
      {
        heading: "Classification & Symbology Choices",
        items: [
          "Choropleth (Renter Occupancy Rate): Quantiles (5 classes) were selected to ensure an even distribution of counties across classes. This is helpful for demographic variables that are often skewed between urban and rural areas and improves regional comparison.",
          "Proportional Symbols (Pct_Hispanic): Raw percentages were preserved and mapped with circle size to avoid distortion from classification. A clear size range (e.g., 4–30 pt) supports readability across the state.",
        ],
      },
      {
        heading: "Summary",
        paragraphs: [
          "Overall, the map suggests a positive spatial association in Texas where cities with higher Hispanic population percentages frequently coincide with counties exhibiting higher renter occupancy—especially in the South Texas border region and major metropolitan areas—while northern/western cities and rural counties generally show lower values for both.",
        ],
      },
    ],
  },
  {
    title: "Interpolated Elevation of Missouri (2010): Kriging Surface & Contours",
    image: "/images/maps/kriging-contour-missouri.jpg",
    subtitle: "GeoVisualization · Isometric (Isarithmic) Map · Kriging interpolation · Continuous elevation surface",
    tags: ["Missouri", "Elevation", "Kriging", "Isarithmic", "Contours"],
    summary: "Kriging-based elevation interpolation from spring point data, visualized as an isometric (isarithmic) surface with contours across Missouri.",
    sections: [
      {
        heading: "Is this an Isometric or Isopleth Map? Why?",
        paragraphs: [
          "The map generated in this study is an isometric (isarithmic) map. This is because the elevation surface was created using Kriging interpolation, which represents a continuous surface of absolute elevation values derived from point-based spring elevation data. The contour lines connect locations of equal elevation, which are isarithms.",
          "In contrast, isopleth maps are typically used for ratio or density variables (e.g., population density, yield per hectare). Since this project maps absolute elevation, the correct classification is isometric/isarithmic.",
        ],
      },
      {
        heading: "Findings Using Kriging (Geostatistical Interpolation)",
        items: [
          "Kriging is a geostatistical interpolation method that considers both distance and spatial autocorrelation (statistical similarity across space).",
          "The Kriging elevation surface produces a smoother, more continuous representation of Missouri’s terrain, capturing regional topographic trends rather than isolated local artifacts.",
          "The derived contour map shows gradual, natural-looking transitions between elevation zones, which visually aligns with real-world terrain patterns.",
          "By modeling the underlying spatial structure of the elevation data, Kriging provides a more reliable surface for state-scale mapping and interpretation.",
        ],
      },
      {
        heading: "Conclusion",
        paragraphs: [
          "Kriging successfully generated a realistic elevation surface for Missouri by accounting for spatial autocorrelation and broader regional trends in spring elevation measurements. The resulting isometric (isarithmic) map offers a clear visualization of statewide elevation patterns, with contours that better reflect natural topography. Overall, Kriging is well-suited for regional-scale terrain interpolation and cartographic presentation.",
        ],
      },
    ],
  },
  {
    title: "U.S. Solar Potential and Existing Solar Generation",
    report: "/Reports/US-Solar-Infrastructure.html",
    image: "/images/maps/usa-solar.jpg",
    subtitle: "Multi-layer geovisualization · PV kWh/m²/day · Graduated solar plant capacity · Transmission voltage classes",
    tags: ["Renewable Energy", "Solar Potential", "Graduated Symbols", "Transmission Lines", "ArcGIS Pro", "Esri Living Atlas"],
    summary: "A national-scale geovisualization of the contiguous United States combining untapped photovoltaic (PV) solar potential (PV kWh/m²/day), existing solar power plants symbolized by net summer capacity (MW), and electric transmission lines classified by voltage (kV).",
    sections: [
      {
        heading: "Project Objective",
        paragraphs: [
          "This map provides a national-scale overview of where solar resources are strongest, where utility-scale solar facilities currently exist, and how these patterns relate to the high-voltage transmission network. The goal is to support a broad understanding of solar opportunity and infrastructure context across the contiguous United States.",
        ],
      },
      {
        heading: "Data & Preparation",
        items: [
          "Untapped Solar Potential (PV kWh/m²/day) obtained from Esri Living Atlas (derived from NREL solar resource modeling).",
          "Solar Power Plants sourced from EIA data via Living Atlas, using Net Summer Capacity (MW) for solar generators.",
          "Transmission Lines sourced from U.S. EIA/Esri Living Atlas and categorized by voltage (kV).",
          "Alaska and Hawaii were excluded to maintain a consistent projection and map readability.",
        ],
      },
      {
        heading: "Symbology & Design",
        paragraphs: [
          "The solar potential raster is presented as a continuous surface to communicate geographic gradients in PV resource. Solar plants are symbolized with graduated symbols using Natural Breaks (Jenks) to emphasize the skewed capacity distribution (many small facilities and fewer very large ones). Transmission lines are displayed using voltage classes to provide infrastructure context without dominating the map.",
        ],
      },
      {
        heading: "Projection Choice",
        paragraphs: [
          "The map uses USA Contiguous Albers Equal Area Conic, a standard projection for national thematic mapping that preserves area, supporting fair visual comparison across large regions in the lower 48.",
        ],
      },
      {
        heading: "Interpretation",
        paragraphs: [
          "The visualization highlights strong solar resource patterns across the western and southwestern United States and shows how clusters of high-capacity facilities align with major transmission corridors. Together, these layers reveal where resource potential and infrastructure co-occur and where gaps may exist.",
        ],
      },
    ],
  },
  {
    title: "California Solar Generation Capacity by County",
    report: "/Reports/US-Solar-Infrastructure.html",
    image: "/images/maps/california-solar.jpg",
    subtitle: "County choropleth · Spatial Join aggregation · Net Summer Capacity (MW) · Reference overlays",
    tags: ["California", "Choropleth", "Spatial Join", "Solar Capacity", "ArcGIS Pro", "Renewable Energy"],
    summary: "A regional-scale county choropleth map of California summarizing total solar generation capacity using plant-level Net Summer Capacity (MW) aggregated to counties via Spatial Join, with reference overlays for major cities and clipped transmission lines.",
    sections: [
      {
        heading: "Regional Geovisualization Objective",
        paragraphs: [
          "This map shifts from national patterns to a regional, county-scale perspective in California. The objective is to show how installed solar generation capacity is distributed across counties, highlighting areas where solar development is most concentrated.",
        ],
      },
      {
        heading: "Data & Preparation",
        items: [
          "Solar power plants (point features) include a capacity attribute measured as Net Summer Capacity (MW).",
          "County boundaries provide the aggregation geography for summarizing capacity.",
          "Datasets were clipped to California for clean regional focus and faster rendering.",
        ],
      },
      {
        heading: "Method: Aggregating Plant Capacity to Counties",
        paragraphs: [
          "A Spatial Join was used to attach solar plants to counties using an INTERSECT relationship. Field mapping was configured so that plant capacity values were summed, producing county totals (e.g., Solar_MW_Sum). This transforms individual facility attributes into a county-level measure suitable for choropleth mapping.",
        ],
      },
      {
        heading: "Symbology & Design",
        paragraphs: [
          "Counties are symbolized using graduated colors (choropleth) with Natural Breaks (Jenks) to reflect the uneven distribution of solar capacity across the state. Major cities are included as reference points to support interpretation of spatial patterns. Transmission lines are included as a contextual layer when needed, but the primary theme is county-level solar capacity.",
        ],
      },
      {
        heading: "Projection Choice",
        paragraphs: [
          "The map uses NAD 1983 (2011) California (Teale) Albers (EPSG: 3310), a statewide equal-area projection well suited for thematic comparison across California counties.",
        ],
      },
      {
        heading: "Interpretation",
        paragraphs: [
          "The choropleth pattern highlights counties with the highest aggregated solar capacity and reveals how solar development is concentrated in specific regions rather than being evenly distributed statewide. This regional product complements the national map by providing a more detailed scale of analysis.",
        ],
      },
    ],
  },
  {
    title: "Gastner–Newman Cartogram of White Population (U.S. States, 2010)",
    image: "/images/maps/gastner-newman-cartogram.jpg",
    subtitle: "Cartogram · Gastner–Newman method · Population-scaled state areas",
    tags: ["Cartogram", "Demographics", "Population", "Gastner–Newman"],
    summary: "A density-equalizing cartogram showing the distribution of White population across U.S. states, where state areas are scaled by population rather than land size.",
    sections: [
      {
        heading: "Project Overview",
        paragraphs: [
          "This project visualizes the spatial distribution of the White population across U.S. states using a density-equalizing cartogram. Instead of representing true land area, each state’s area is resized to be proportional to its White population, revealing demographic dominance more clearly than a conventional map.",
        ],
      },
      {
        heading: "Data & Method",
        items: [
          "Dataset: StateCart (WHITE population attribute)",
          "Tool: go-cart.io online cartogram generator",
          "Input: Three-column CSV (State name, total population, White population)",
          "Algorithm: Gastner–Newman diffusion method, which preserves neighborhood relationships while distorting shapes to equalize population density.",
        ],
      },
      {
        heading: "Outputs",
        items: [
          "SVG: high-resolution cartogram export",
          "GeoJSON: GIS-ready output for ArcGIS Pro",
          "PNG: final layout image for reporting and portfolio display",
        ],
      },
      {
        heading: "How to Read the Map",
        items: [
          "Reference panel: true state shapes for geographic context",
          "Cartogram panel: distorted shapes where area = White population",
          "State adjacency is preserved, but outlines are intentionally reshaped.",
        ],
      },
      {
        heading: "Key Observations",
        items: [
          "Expanded states: California, Texas, Florida, and New York increase significantly due to large White populations.",
          "Shrunken states: Alaska, Wyoming, Vermont, and North Dakota contract sharply.",
          "Northeast distortion: small, densely populated states become compact and less recognizable.",
          "Alaska effect: appears much smaller despite large land area because population values drive size.",
          "Hawaii: remains very small, reflecting its relatively low population.",
        ],
      },
      {
        heading: "Effectiveness",
        paragraphs: [
          "This cartogram is highly effective for communicating relative population magnitude and highlighting demographic imbalance across the U.S. However, because shape distortion reduces geographic recognizability, the map is best interpreted alongside a reference map or traditional choropleth.",
        ],
      },
    ],
  },
  {
    title: "Flow-Based Contiguous Cartogram of White Population (U.S. States)",
    image: "/images/maps/flow-based-cartogram.jpg",
    subtitle: "Cartogram · ArcGIS Pro Generate Contiguous Cartogram · Flow-Based (Gastner, 2018)",
    tags: ["Cartogram", "ArcGIS Pro", "Flow-Based", "Contiguous", "Demographics"],
    summary: "A contiguous, flow-based cartogram created in ArcGIS Pro where state areas are resized in proportion to White population while preserving adjacency and improving recognizability.",
    sections: [
      {
        heading: "Project Overview",
        paragraphs: [
          "This cartogram was created in ArcGIS Pro using a Flow-Based contiguous approach to resize state polygons so that area represents White population. The method preserves contiguity (neighbors remain neighbors and no gaps are introduced) while maintaining more recognizable state outlines than diffusion-style cartograms.",
        ],
      },
      {
        heading: "Data & Method",
        items: [
          "Dataset: StateCart (WHITE population attribute)",
          "Software: ArcGIS Pro",
          "Tool path: Analysis → Tools → Cartography Tools → Generate Contiguous Cartogram",
          "Method: Flow-Based (Gastner, 2018)",
          "Design choice: 5-class sequential symbology for clear comparison across states and regions",
        ],
      },
      {
        heading: "Results",
        paragraphs: [
          "The output distorts state boundaries in proportion to White population. Large-population states expand (e.g., California, Texas, Florida, New York), while smaller-population states shrink (e.g., Alaska, Vermont, Wyoming). The cartogram retains visible internal boundaries, improving interpretability in dense regions such as the Northeast.",
        ],
      },
      {
        heading: "Key Observations",
        items: [
          "Dominant states: California, Texas, Florida, New York (and other high-population states) occupy the greatest visual space, highlighting where most White residents are concentrated.",
          "Reduced states: Alaska, Vermont, Wyoming, North Dakota shrink sharply and can become harder to recognize due to their comparatively low population.",
          "Northeast compression: the corridor tightens, but boundaries remain readable, making it easier to distinguish states than in more extreme diffusion cartograms.",
          "Recognizability: distortions are noticeable, but familiar shapes (e.g., Texas and Florida) remain partially recognizable, improving map readability for general audiences.",
        ],
      },
      {
        heading: "Effectiveness",
        paragraphs: [
          "This Flow-Based contiguous cartogram balances statistical accuracy with geographic recognizability. It emphasizes the uneven distribution of White population while keeping state shapes more interpretable than diffusion-based density-equalizing cartograms, making it especially useful for broader, non-technical audiences.",
        ],
      },
    ],
  },
  {
    title: "Prism Cartogram of White Population (U.S. States, 3D)",
    image: "/images/maps/prism-cartogram-3d.jpg",
    subtitle: "3D GeoVisualization · ArcGIS Pro Local Scene · Extrusion by WHITE population",
    tags: ["3D", "Prism Map", "Extrusion", "Cartogram", "Demographics", "ArcGIS Pro"],
    summary: "A 3D prism (extruded) cartogram where state footprints remain geographically accurate while prism height is extruded by White population to emphasize magnitude differences.",
    sections: [
      {
        heading: "Project Overview",
        paragraphs: [
          "This project presents a 3D prism (extruded) cartogram of the United States where each state’s geographic footprint remains accurate, but its height is extruded according to the WHITE population. The result is a skyline-style visualization that emphasizes magnitude differences using vertical dimension rather than area distortion.",
        ],
      },
      {
        heading: "Data & Method",
        items: [
          "Dataset: StateCart (WHITE population attribute)",
          "Software: ArcGIS Pro",
          "Scene type: 3D Local Scene",
          "Symbology: Feature Layer → Extrusion → Base Height, using WHITE as the controlling field",
          "Scaling: No multiplier applied (raw values in the millions already produced strong extrusion height)",
          "Design: Sequential color ramp + oblique camera perspective to highlight prism height variation",
        ],
      },
      {
        heading: "Results",
        paragraphs: [
          "The final 3D scene shows the U.S. as a surface of vertical prisms. Taller prisms represent states with larger White populations. California, Texas, Florida, and New York rise dramatically above the rest, while states such as Vermont, Wyoming, Alaska, and North Dakota appear much shorter.",
        ],
      },
      {
        heading: "Key Observations",
        items: [
          "Dominant prisms: California, Texas, Florida, and New York create the tallest skyline features.",
          "Small prisms: Vermont, Wyoming, Alaska, and North Dakota remain short, reflecting lower totals.",
          "Extreme contrast: using raw values creates dramatic height differences that strongly emphasize population disparities.",
          "Occlusion: some smaller states become hard to see when visually overshadowed by taller neighbors, depending on viewing angle.",
          "Tradeoff: the method communicates magnitude very clearly but can reduce geographic interpretability in dense regions.",
        ],
      },
      {
        heading: "Effectiveness",
        paragraphs: [
          "The prism cartogram is highly effective for emphasizing population magnitude through striking vertical differences, making disparities immediately visible. However, because extrusion height is based on raw population values, the scene can become visually overwhelming and smaller states may be lost. For improved balance, a scaled or normalized height expression could preserve impact while improving readability.",
        ],
      },
    ],
  },
  {
    title: "Dorling Cartogram of White Population (U.S. States)",
    image: "/images/maps/dorling-cartogram.png",
    subtitle: "Cartogram · GeoDa · Proportional circles with quantile classification",
    tags: ["Dorling Cartogram", "GeoDa", "Population", "Demographics"],
    summary: "A Dorling cartogram created in GeoDa where U.S. states are represented as non-overlapping circles sized and colored by White population to emphasize relative magnitude over geographic shape.",
    sections: [
      {
        heading: "Project Overview",
        paragraphs: [
          "This project visualizes the distribution of the White population across U.S. states using a Dorling cartogram generated in GeoDa. In this approach, each state polygon is replaced by a non-overlapping circle positioned near its geographic location. Circle size and color both encode population magnitude, prioritizing statistical comparison over geographic fidelity.",
        ],
      },
      {
        heading: "Data & Method",
        items: [
          "Dataset: StateCart (WHITE population attribute)",
          "Software: GeoDa",
          "Cartogram type: Dorling (polygon-to-circle replacement)",
          "Circle size: proportional to White population",
          "Circle color: White population, classified using quantiles (5 classes)",
          "Design choice: exact state shapes and adjacency removed to reduce visual clutter",
        ],
      },
      {
        heading: "Results",
        paragraphs: [
          "The Dorling cartogram presents the United States as a field of circles whose size and color correspond to White population totals. Large, dark-red circles represent high-population states, while smaller, lighter-colored circles represent states with lower populations.",
        ],
      },
      {
        heading: "Key Observations",
        items: [
          "Dominant states: California, Texas, Florida, and New York stand out clearly with the largest, darkest circles.",
          "Low-population states: Vermont, Wyoming, North Dakota, and Hawaii appear as small, light-colored circles.",
          "Improved comparison: relative population differences are easier to compare than in contiguous cartograms, as large land-area states no longer dominate visually.",
          "Geographic distortion: state boundaries and exact adjacency are lost, though approximate regional positioning remains visible.",
          "Regional patterns: broad clusters such as the Northeast corridor and Midwest region remain recognizable despite simplification.",
        ],
      },
      {
        heading: "Effectiveness",
        paragraphs: [
          "The Dorling cartogram is highly effective for comparing relative population magnitudes without the distraction of land area. By removing shape and adjacency constraints, it prevents large but sparsely populated states from overshadowing denser ones. However, because geographic accuracy is sacrificed, this cartogram is best used as a complement to traditional maps or contiguous cartograms rather than as a standalone geographic reference.",
        ],
      },
    ],
  },
  {
    title: "Hexagonal Cartogram vs Choropleth: White Population (U.S. States)",
    image: "/images/maps/hexagonal-cartogram.jpg",
    subtitle: "Cartogram comparison · ArcGIS Pro · Equal-area projections · Same classes & color ramp",
    tags: ["Hex Cartogram", "Choropleth", "Comparison", "ArcGIS Pro", "Demographics"],
    summary: "A side-by-side comparison showing how a hexagonal cartogram reduces state-size bias while a traditional choropleth preserves real geography—both mapped with the same classes and color ramp.",
    sections: [
      {
        heading: "Project Overview",
        paragraphs: [
          "This project compares two ways of mapping the WHITE population across U.S. states: a hexagonal cartogram (equal-sized hexagons) and a traditional choropleth (true state boundaries). Both maps use the same attribute, class breaks, and sequential color ramp so differences are driven by geometry rather than styling.",
        ],
      },
      {
        heading: "Data & Method",
        items: [
          "Dataset: StateCart (WHITE population attribute)",
          "Hexagonal cartogram: ArcGIS Online USA Hexagonal Cartogram template joined with StateCart, then symbolized in ArcGIS Pro using Graduated Colors.",
          "Traditional choropleth: Baseline thematic map using the same attribute with the same class breaks and same sequential color ramp.",
          "Projections: Mainland USA — USA Contiguous Albers Equal Area Conic; Alaska — Alaska Albers Equal Area Conic; Hawaii — Hawaii Albers Equal Area Conic.",
        ],
      },
      {
        heading: "Outputs",
        items: [
          "Figure 1: Traditional choropleth (true state geometry shaded by WHITE population)",
          "Figure 2: Hexagonal cartogram (uniform state hexagons shaded by WHITE population)",
        ],
      },
      {
        heading: "Key Observations",
        items: [
          "High-value states stand out in both maps: California, Texas, Florida, New York, and Pennsylvania appear in the top classes. The hex map shows them as the darkest hexes, while the choropleth places them in the same darkest bins on the true-geometry map.",
          "Low-value states are consistently downplayed: Alaska, Hawaii, Wyoming, Vermont, North Dakota, South Dakota, and DC appear in the lightest classes. Alaska/Hawaii insets help prevent geographic size bias.",
          "Pattern readability differs by geometry: the hex cartogram removes irregular state size/shape, so regional gradients and clusters read cleanly (e.g., strong values across CA–TX–FL and the Northeast corridor). The choropleth preserves real geography and provides familiar spatial context.",
        ],
      },
      {
        heading: "Effectiveness",
        paragraphs: [
          "The hexagonal cartogram is effective for comparing relative intensity without the distraction of large state areas, which can visually overemphasize large but less-populated regions on a choropleth. The traditional thematic map remains valuable as a baseline reference because it preserves real geography and supports intuitive location-based interpretation. Together, they complement each other: the choropleth grounds the data in familiar shapes, while the hex map strengthens proportional comparison across states.",
        ],
      },
    ],
  },
  {
    title: "Distribution of Federal Education Tax Dollars (U.S. States, 2024)",
    image: "/images/maps/education-dollars-flow-2024.jpg",
    subtitle: "Distributive Flow Map · ArcGIS Pro · Distributive Flow Lines Tool · Equal-area projection",
    tags: ["Flow Map", "Distributive", "Education", "ArcGIS Pro", "EPSG:102003"],
    summary: "Distributive flow map showing how federal education dollars (2024) converge from Washington, D.C. to state capitals, with line thickness representing allocated amounts (in millions USD).",
    sections: [
      {
        heading: "Objective",
        paragraphs: [
          "Create a distributive flow map showing how federal education dollars (2024, in millions USD) are allocated to U.S. states. Flows terminate at Washington, D.C., while each state’s capital serves as a destination node with an education-dollar attribute.",
        ],
      },
      {
        heading: "Data & Inputs",
        items: [
          "Source point: Washington, D.C. (DCpoint).",
          "Destination points: 50 state capitals (StateCaps) with an Edu_Dollars field (2024 values).",
          "Basemap/context: states polygon layer + Alaska and Hawaii inset frames.",
        ],
      },
      {
        heading: "Method (How the flow lines were created)",
        paragraphs: [
          "The map was generated using the Distributive Flow Lines tool in ArcGIS Pro. The tool builds a branching network where nearby paths merge as they approach the termination point, producing a cleaner, “stream-network-like” distributive structure rather than 50 separate straight lines.",
        ],
        items: [
          "Source Feature: DCpoint",
          "Destination Features: StateCaps",
          "Distributed quantity field: Edu_Dollars",
          "Important note: Behind the scenes, the tool uses ArcGIS hydrology logic; the flow network behaves like drainage to a mouth at the source node (Washington, D.C.), which is why flows visually converge there.",
        ],
      },
      {
        heading: "Projection",
        paragraphs: [
          "USA Contiguous Albers Equal Area Conic (EPSG: 102003) was used for the contiguous U.S. to preserve area relationships in thematic mapping and avoid visually biasing regions by projection distortion. Alaska and Hawaii are shown as insets for readability.",
        ],
      },
      {
        heading: "Symbology (Line width classes)",
        paragraphs: [
          "Flow thickness represents the education dollar amount (in millions USD) using the following classes:",
        ],
        items: [
          "0–250",
          "250–500",
          "500–1,000",
          "1,000–1,500",
          "1,500–2,500",
        ],
      },
      {
        heading: "Deliverable",
        items: [
          "Final distributive flow map layout with legend, scale, projection note, and AK/HI insets.",
        ],
      },
      {
        heading: "Key Takeaway",
        paragraphs: [
          "The distributive flow design makes national allocation patterns easier to interpret by merging routes as they approach Washington, D.C., reducing clutter compared to straight OD lines while still preserving state-level differences through line-width encoding.",
        ],
      },
    ],
  },
  {
    title: "Nonstop Flight Routes to Springfield–Branson Airport (Weekly Flights)",
    image: "/images/maps/sgf-flights-weekly.jpg",
    subtitle: "Radial flow map · Geodesic routes · Weekly flight frequencies",
    tags: ["Radial Flow Map", "Airline Routes", "Geodesic", "ArcGIS Pro"],
    summary: "A radial flow map illustrating nonstop airline routes converging on Springfield–Branson National Airport (SGF), with line width representing weekly flight frequency.",
    sections: [
      {
        heading: "Radial Flow Mapping Objective",
        paragraphs: [
          "This map was designed to visualize nonstop airline routes converging on a single destination, Springfield–Branson National Airport (SGF). Radial flow maps are ideal for hub-based transportation systems, such as airline networks, because they emphasize directional connectivity and route intensity.",
        ],
      },
      {
        heading: "Data & Methodology",
        items: [
          "Airport locations derived from a U.S. Airports point dataset.",
          "A custom CSV was created containing origin and destination coordinates for 14 nonstop routes to SGF.",
          "Flowlines were generated using the XY to Line tool in ArcGIS Pro.",
        ],
      },
      {
        heading: "Line Type Selection",
        paragraphs: [
          "Geodesic lines were selected as the most appropriate representation for airline routes. Geodesic lines model the shortest path between two points on the Earth’s ellipsoid, closely matching real-world flight paths. Compared to rhumb lines or normal sections, geodesics minimize distortion over long distances and remain accurate regardless of map projection.",
        ],
      },
      {
        heading: "Projection Choice",
        paragraphs: [
          "The map uses a custom Azimuthal Equidistant projection centered on SGF. This projection preserves both distance and direction from the hub, making it ideal for radial flow maps where spatial relationships relative to a central point are critical.",
        ],
      },
      {
        heading: "Cartographic Outcome",
        paragraphs: [
          "The resulting visualization clearly highlights SGF’s national connectivity, emphasizing both the geographic reach and relative importance of each route through line thickness. This design mirrors professional airline route maps while maintaining geographic accuracy.",
        ],
      },
    ],
  },
  {
    title: "Nonstop Flight Routes to Springfield–Branson Airport (Seats)",
    image: "/images/maps/sgf-flights-seats.jpg",
    subtitle: "Radial flow map · Seats per flight · Great-circle airline routes",
    tags: ["Radial Flow Map", "Air Transportation", "Seat Capacity", "ArcGIS Pro"],
    summary: "A radial flow map showing nonstop airline routes converging on Springfield–Branson National Airport (SGF), where flow-line thickness represents the number of seats per flight.",
    sections: [
      {
        heading: "Radial Flow Mapping Objective",
        paragraphs: [
          "This map visualizes nonstop airline routes to Springfield–Branson National Airport (SGF), emphasizing differences in aircraft seating capacity rather than flight frequency. Radial flow maps are well suited for transportation networks where multiple origins converge on a single hub.",
        ],
      },
      {
        heading: "Data & Preparation",
        items: [
          "Airport locations obtained from a U.S. Airports point dataset.",
          "A custom CSV file was created listing nonstop destinations to SGF, including seat capacity per aircraft.",
          "Flowlines were generated using the XY to Line tool in ArcGIS Pro.",
        ],
      },
      {
        heading: "Line Type Selection",
        paragraphs: [
          "Great-circle (geodesic) lines were used to represent airline routes. These lines approximate the shortest path over the Earth’s surface, closely matching real-world flight trajectories and minimizing distortion across long distances.",
        ],
      },
      {
        heading: "Projection Choice",
        paragraphs: [
          "The map uses a custom Azimuthal Equidistant projection centered on SGF. This projection preserves both distance and direction from the hub, making it ideal for radial flow maps where spatial relationships relative to a central airport are critical.",
        ],
      },
      {
        heading: "Interpretation",
        paragraphs: [
          "Thicker flow lines indicate routes served by larger aircraft with higher seating capacity, such as flights to major hubs in Florida, Texas, and the western United States. Thinner lines represent routes served by smaller regional aircraft. This design highlights not just connectivity, but the relative passenger-carrying capacity of SGF’s nonstop routes.",
        ],
      },
      {
        heading: "Cartographic Outcome",
        paragraphs: [
          "By scaling flow width to seat capacity, the map provides a clear visual comparison of route importance while maintaining geographic accuracy. This complements the frequency-based radial map by revealing a different dimension of airline service intensity.",
        ],
      },
    ],
  },
  {
    title: "Health Insurance Estimates & Uncertainty, Florida (ACS 2016–2020)",
    image: "/images/maps/florida-health-insurance-uncertainty.jpg",
    subtitle: "Proportional symbols · Reliability via transparency (CV %) · Uninsured age 75+",
    tags: ["ACS", "Health Insurance", "Uncertainty", "Coefficient of Variation", "ArcGIS Pro", "Florida"],
    summary: "County-level visualization of uninsured percentage (age 75+) in Florida using proportional symbols, with transparency driven by coefficient of variation (CV) to communicate estimate reliability—more transparent symbols indicate higher uncertainty.",
    sections: [
      {
        heading: "What this map shows",
        paragraphs: [
          "This map displays Florida county-level health insurance estimates from the American Community Survey (ACS) 2016–2020. The mapped variable is the percent uninsured for the civilian noninstitutionalized population aged 75+.",
        ],
      },
      {
        heading: "How to read the symbology",
        items: [
          "Circle size represents the estimate value (percent uninsured).",
          "Transparency represents reliability using the coefficient of variation (CV %): More solid (less transparent) → higher reliability / lower uncertainty; More transparent → lower reliability / higher uncertainty.",
        ],
      },
      {
        heading: "Why transparency is used",
        paragraphs: [
          "ACS estimates are sample-based and include a margin of error (MOE). CV summarizes uncertainty as a percentage of the estimate:",
          "Encoding CV as transparency makes uncertainty visible without hiding the estimate— reliable counties “stand out” while uncertain counties visually recede.",
        ],
      },
      {
        heading: "Key takeaways",
        items: [
          "Counties with larger, more opaque symbols represent stronger (more reliable) uninsured estimates for the 75+ population.",
          "Counties where symbols appear faint indicate higher sampling uncertainty and should be interpreted cautiously.",
          "This design helps communicate both the mapped value and the trustworthiness of that value in one view.",
        ],
      },
      {
        heading: "Technical notes",
        items: [
          "Data: U.S. Census Bureau ACS 2016–2020, Table S2701",
          "Geography: Florida counties",
          "Projection: NAD 1983 HARN Florida Albers (Meters)",
          "Method: Proportional symbols (unclassed) + transparency driven by CV (%)",
        ],
      },
    ],
  },
  {
    title: "Health Insurance Margin-of-Error Bounds, Florida (ACS 2016–2020)",
    image: "/images/maps/florida-health-insurance-moe.jpg",
    subtitle: "Estimate, lower bound, and upper bound · MOE visualization · Uninsured age 75+",
    tags: ["ACS", "Margins of Error", "Uncertainty Mapping", "Health Insurance", "Coefficient of Variation", "ArcGIS Pro", "Florida"],
    summary: "County-level visualization of uninsured percentage (age 75+) in Florida that explicitly displays margins of error using overlapping proportional symbols for the estimate, lower bound, and upper bound, with transparency driven by coefficient of variation (CV).",
    sections: [
      {
        heading: "Purpose of this map",
        paragraphs: [
          "This map demonstrates how margins of error (MOE) can be visualized directly alongside ACS estimates, rather than hidden in tables. The mapped variable is the percentage of uninsured residents aged 75+ at the county level in Florida.",
        ],
      },
      {
        heading: "How uncertainty is shown",
        items: [
          "Green circles represent the ACS estimate.",
          "White rings represent the lower bound (Estimate − MOE).",
          "Magenta rings represent the upper bound (Estimate + MOE).",
          "Transparency reflects reliability using the coefficient of variation (CV %) — more transparent symbols indicate higher uncertainty.",
        ],
      },
      {
        heading: "Why unclassed proportional symbols were used",
        paragraphs: [
          "All three layers use the same symbol sizes and scale. This ensures that when the estimate and bounds are close, the green estimate dominates visually. When margins of error are large, the white and magenta bounds visually overpower the estimate.",
        ],
      },
      {
        heading: "Spatial patterns",
        items: [
          "Urban counties generally show tight overlap between estimate and bounds, indicating high reliability.",
          "Rural and northern counties exhibit wide halos, reflecting larger MOEs and lower reliability.",
          "The map makes uncertainty immediately visible without requiring numeric lookup.",
        ],
      },
      {
        heading: "Technical details",
        items: [
          "Data source: ACS 2016–2020, Table S2701",
          "Geography: Florida counties",
          "Projection: NAD 1983 HARN Florida Albers (Meters)",
          "Reliability metric: CV = (MOE / (1.645 × Estimate)) × 100",
        ],
      },
    ],
  },
];
