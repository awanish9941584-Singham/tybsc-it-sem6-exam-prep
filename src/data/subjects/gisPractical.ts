import type { PracticalSubject } from '../../types/syllabus';

export const gisPractical: PracticalSubject = {
  id: 'gis-prac',
  order: 9,
  code: 'GISP',
  shortName: 'GIS Lab',
  name: 'Geographical Information System Practical',
  kind: 'practical',
  vertical: 'Elective Practical',
  credits: 2,
  hours: 60,
  totalMarks: 50,
  internalMarks: 20,
  externalMarks: 30,
  examDuration: '2 Hours',
  paperPattern: 'Practical Slip — Q1: Mod 1 Vector/QGIS (13M) • Q2: Mod 2 Raster/Apps (12M) • Q3: Journal & Viva (5M) • Certified Journal Compulsory',
  accentColor: '#059669',
  badgeColor: '#d1fae5',
  summary: 'Complete 19-practical QGIS 3.40 manual: 12 Vector & Layout labs (installation, navigation, symbology, attributes, labeling, classification, print layouts, choropleth, digitizing, topology, CRS/buffer/network analysis) + 7 Raster & Application labs (DEM styling, slope/aspect/hillshade, clip/merge, polygonize/rasterize, QuickOSM & Georeferencer, base map & forestry NDVI).',
  textbooks: [
    'QGIS 3.40 Official Training Manual — https://docs.qgis.org/3.40/en/docs/training_manual/index.html',
    'Brown University Intro to QGIS Tutorials — https://libguides.brown.edu/gis_data_tutorials/intro_qgis',
  ],
  modules: [
    {
      moduleNumber: 1,
      title: 'Getting Started with QGIS 3.40 & Vector Operations (12 Practicals)',
      subtitle: 'Interface, Symbology, Attributes, Labels, Classification, Layouts, Digitizing, Topology & Spatial Analysis',
      diagrams: [
        {
          id: 'prac-gis-workflow',
          title: 'QGIS 3.40 End-to-End Vector & Raster Spatial Workflow',
          caption: 'From raw shapefiles/DEMs through CRS reprojection, analysis, thematic styling, and A4 PDF print layout export.',
        },
      ],
      items: [
        {
          id: 'gis-lab-1',
          number: 1,
          title: 'QGIS 3.40 Installation & Interface Overview',
          tool: 'QGIS 3.40 LTR',
          aim: 'Install QGIS 3.40, explore Browser, Layers, Map Canvas, and Toolbars, and load sample Vector (`.shp`/`.gpkg`) and Raster (`.tif`) datasets.',
          theoryBrief: 'QGIS organizes geospatial data as stacked **Vector** layers (discrete points, lines, polygons) and **Raster** layers (continuous pixel grids such as satellite imagery or DEM elevation).',
          steps: [
            'Download and install **QGIS 3.40** (OSGeo4W / Standalone MSI) from `qgis.org`.',
            'Launch QGIS Desktop → identify 5 core areas: **Browser Panel**, **Layers Panel**, **Map Canvas**, **Toolbars**, and **Status Bar** (shows Scale, Coordinates, EPSG CRS).',
            'Click **Layer → Add Layer → Add Vector Layer** → browse sample `protected_areas.shp` or `roads.gpkg`.',
            'Click **Layer → Add Layer → Add Raster Layer** → load sample `dem.tif`.',
            'Arrange layer draw order in Layers Panel: Points on top → Lines middle → Polygons → Rasters bottom. Save project as `.qgz`.',
          ],
          codeBlocks: [
            {
              title: 'PyQGIS Console Verification Snippet',
              language: 'python',
              code: `# Open QGIS Python Console (Plugins -> Python Console)
from qgis.core import QgsProject
print("Project CRS:", QgsProject.instance().crs().authid())
print("Loaded Layers:", [lyr.name() for lyr in QgsProject.instance().mapLayers().values()])`,
            },
          ],
          expectedOutput: 'Vector & Raster layers overlay cleanly inside Map Canvas; `.qgz` project file saved.',
          vivaQuestions: [
            { q: 'Name the three basic vector geometry types.', a: 'Point (e.g., ATM), LineString (e.g., road/river), and Polygon (e.g., ward/lake).' },
          ],
        },
        {
          id: 'gis-lab-2',
          number: 2,
          title: 'Navigating Map Canvas & Basic Tools',
          tool: 'QGIS 3.40',
          aim: 'Master Pan, Zoom In/Out, Zoom Full, Identify Features, Feature Selection, Measure Line/Area tools, and Project Properties.',
          theoryBrief: 'Accurate inspection relies on choosing the right measurement units (meters/km²) and inspecting attribute records interactively via the Identify cursor.',
          steps: [
            'Practice **Pan Map** (hand icon), **Zoom In/Out**, **Zoom Full**, and **Zoom to Layer** (right-click layer).',
            'Select **Identify Features (`Ctrl+Shift+I`)** and click polygons/points to open attribute popups.',
            'Use **Select Features by Area / Value** to highlight specific wards or roads in yellow; click **Deselect All** afterward.',
            'Open **Measure Line** (`Ctrl+Shift+M`) and **Measure Area** to measure distances in km and polygon areas in sq.km.',
            'Open **Project → Properties → CRS / General** to set project title, ellipsoid (WGS 84), and measurement units.',
          ],
          codeBlocks: [],
          expectedOutput: 'Measured line distance in km, selected features highlighted clearly, and Identify panel displaying exact attribute key-value pairs.',
          vivaQuestions: [
            { q: 'What is the difference between `.qgz` and `.shp` files?', a: '`.qgz` saves only the project layout, styling, and file links; `.shp` (with `.dbf`, `.shx`, `.prj`) stores actual spatial geometry and attributes.' },
          ],
        },
        {
          id: 'gis-lab-3',
          number: 3,
          title: 'Symbology & Layer Styling (Save .qml Style)',
          tool: 'QGIS 3.40',
          aim: 'Customize Point, Line, and Polygon symbology using fills, SVG markers, dashed strokes, opacity, and Color Ramps, then save reusable `.qml` styles.',
          theoryBrief: 'Effective cartographic symbology conveys hierarchy instantly — e.g., thick red highways, thin gray local lanes, translucent water/park polygons.',
          steps: [
            'Open **Layer Properties → Symbology** (or dock **Layer Styling Panel** via `F7`).',
            'For **Polygons**: apply green fill with subtle border stroke for parks; blue fill for water bodies.',
            'For **Lines**: double-layer stroke (casing) for highways; dashed lines for railways.',
            'For **Points**: switch Marker type to SVG Marker (hospital cross, school, tree icon) and set size in millimeters.',
            'Click **Style → Save Style → QGIS QML Style File** (`my_style.qml`) so another project can reload the identical theme.',
          ],
          codeBlocks: [],
          expectedOutput: 'Clean, layered cartographic map with exported `.qml` reusable style file.',
          vivaQuestions: [
            { q: 'What does a `.qml` file store?', a: 'QGIS layer styling rules (colors, symbols, labels, opacity) separate from the raw geometry data.' },
          ],
        },
        {
          id: 'gis-lab-4',
          number: 4,
          title: 'Working with Vector Attributes (Filter, Field Calculator & Stats)',
          tool: 'QGIS 3.40',
          aim: 'Open Attribute Tables, sort/filter rows using expressions, derive calculated columns (`$area`, density), and view Basic Statistics.',
          theoryBrief: 'GIS power comes from coupling geometry (`WHERE`) with relational attribute tables (`WHAT`). Field Calculator computes new columns dynamically across every feature.',
          steps: [
            'Right-click vector layer → **Open Attribute Table (`F6`)**; click column header to sort ascending/descending.',
            'Open **Select Features Using an Expression** (e.g., `"POPULATION" > 100000`).',
            'Toggle Editing → open **Field Calculator** → create `AREA_SQKM` (Decimal) using `$area / 1000000`.',
            'Create `POP_DENSITY` using `"POPULATION" / "AREA_SQKM"` → Save Edits → Toggle Editing Off.',
            'Run **Vector → Analysis Tools → Basic Statistics for Fields** to view Mean, Sum, Min, Max, and SD.',
          ],
          codeBlocks: [
            {
              title: 'QGIS Field Calculator Expressions',
              language: 'sql',
              code: `-- Compute Polygon Area in sq. km
$area / 1000000

-- Compute Population Density (people / sq. km)
"POPULATION" / ("$area" / 1000000)

-- Filter expression (Mumbai wards > 500k)
"POPULATION" >= 500000 AND "CITY" = 'Mumbai'`,
            },
          ],
          expectedOutput: 'New `AREA_SQKM` and `POP_DENSITY` columns populated accurately; summary stats dialog showing exact totals.',
          vivaQuestions: [
            { q: 'Why does `$area` give nonsense values in EPSG:4326?', a: 'Always calculate area in a projected CRS (meters, e.g., UTM Zone 43N `EPSG:32643`) or use ellipsoidal area mode.' },
          ],
        },
        {
          id: 'gis-lab-5',
          number: 5,
          title: 'Labeling Vector Data (Single & Rule-Based + Buffer Halo)',
          tool: 'QGIS 3.40',
          aim: 'Apply readable Single Labels and Rule-Based Labels with white text halos (buffers) and smart curved/centroid placement.',
          theoryBrief: 'Adding a 1 mm white **text buffer (halo)** keeps map labels razor-sharp over colorful polygons, roads, and satellite basemaps.',
          steps: [
            'Open **Layer Properties → Labels** → change `No Labels` to **Single Labels**.',
            'Pick `NAME` column as Value; set readable sans-serif font, 9–10 pt Bold.',
            'Select **Buffer** tab → check **Draw text buffer** (1.0 mm, white) for sharp contrast.',
            'Select **Placement** tab → choose `Curved` / `Parallel` for lines (roads/rivers), `Around Point` for points.',
            'Switch to **Rule-based Labeling** to label Major Cities only when zoomed out (`"POP" > 500000`) and small towns only below 1:100,000.',
          ],
          codeBlocks: [],
          expectedOutput: 'Collision-free crisp labels with white halos following roads and centering cleanly inside wards.',
          vivaQuestions: [
            { q: 'Why use Rule-Based Labeling instead of Single Labels?', a: 'To prevent cluttered overlapping labels by styling/showing features conditionally using attributes or scale limits.' },
          ],
        },
        {
          id: 'gis-lab-6',
          number: 6,
          title: 'Vector Data Classification (Categorized & Graduated: Jenks, Quantile)',
          tool: 'QGIS 3.40',
          aim: 'Classify categorical land-use polygons using **Categorized** styling and numeric data using **Graduated** styling comparing Natural Breaks (Jenks), Quantile, and Equal Interval.',
          theoryBrief: 'Classification turns numeric distributions into legible choropleth color bands — picking the right mode avoids distorting skewed data.',
          steps: [
            'Duplicate the layer twice in Layers Panel to compare methods side by side.',
            'Symbology → **Categorized** → Value = `LANDUSE` → click **Classify** → assign intuitive colors (Water=Blue, Forest=Green, Urban=Gray).',
            'Symbology → **Graduated** → Value = `POP_DENSITY` → Color Ramp = `YlOrRd` → 5 Classes.',
            'Compare Mode outputs: **Natural Breaks (Jenks)** (minimizes within-class variance), **Quantile** (equal feature count per bin), and **Equal Interval** (equal numeric span).',
          ],
          codeBlocks: [],
          expectedOutput: 'Distinct classified maps showing clear visual contrast between Jenks clustering, Quantile balance, and Equal Interval.',
          vivaQuestions: [
            { q: 'Which classification mode works best for skewed population densities with outliers?', a: 'Natural Breaks (Jenks) or Quantile — Equal Interval puts almost every ward into one pale class.' },
          ],
        },
        {
          id: 'gis-lab-7',
          number: 7,
          title: 'Creating a Static Print Layout (Title, Legend, Scale Bar, North Arrow)',
          tool: 'QGIS 3.40 Print Layout',
          aim: 'Design a publication-ready A4 map containing all mandatory cartographic elements.',
          theoryBrief: 'Every formal GIS map requires five standard elements: Map Frame, Title, Legend, Scale Bar, and North Arrow (plus Data Source/Author credit).',
          steps: [
            'Click **Project → New Print Layout (`Ctrl+P`)** → name `Lab7_Map`.',
            'Set Page Properties to **A4 Landscape/Portrait**.',
            'Use **Add Map** to draw the main frame; adjust exact scale under Item Properties.',
            'Add **Title Label**, **Legend** (uncheck Auto-Update to rename messy layer filenames cleanly), **Scale Bar** (km), **North Arrow**, and **Grids** (lat/lon tick marks).',
            'Add small footer noting CRS (e.g., `EPSG:32643`) & Author/College Name.',
          ],
          codeBlocks: [],
          expectedOutput: 'Balanced, clean A4 cartographic layout with zero overlapping elements.',
          vivaQuestions: [
            { q: 'Why add a map grid (graticule)?', a: 'Provides exact latitude/longitude coordinate references along map borders.' },
          ],
        },
        {
          id: 'gis-lab-8',
          number: 8,
          title: 'Dynamic Print Layout (Multiple Map Views, Overview Map) & Export',
          tool: 'QGIS 3.40 Print Layout',
          aim: 'Build a multi-frame layout featuring a zoomed main map plus a locked **Overview Inset Map**, then export high-res PDF and PNG.',
          theoryBrief: 'Overview inset maps orient readers geographically by drawing a shaded box inside a regional map marking the zoomed map’s exact extent.',
          steps: [
            'In Print Layout, add Main Map (`Map 1`) zoomed into one specific district/ward.',
            'Lock `Map 1` layers & styles under Item Properties.',
            'Add a second smaller Map frame (`Map 2` — Country/State overview) in the corner.',
            'Select `Map 2` → **Overviews → Add (`+`)** → set `Map frame = Map 1` with translucent red highlight fill.',
            'Export via **Layout → Export as PDF** (300 DPI) and **Export as Image (PNG)**.',
          ],
          codeBlocks: [],
          expectedOutput: 'Two-frame dynamic map layout exported sharply at 300 DPI to PDF and PNG.',
          vivaQuestions: [
            { q: 'Why click "Lock layers" on Map 1 when adding an Overview map?', a: 'So changing visible layers for Map 2 does not accidentally alter Map 1’s rendered view.' },
          ],
        },
        {
          id: 'gis-lab-9',
          number: 9,
          title: 'Thematic Mapping — Normalized Choropleth Map',
          tool: 'QGIS 3.40',
          aim: 'Create an accurate Choropleth thematic map using **normalized** attribute ratios (e.g., Population Density or Literacy %) rather than raw counts.',
          theoryBrief: 'Cartography rule: never map raw totals (like total population) inside unequal-sized polygons — always normalize by area or denominator (`%`, `per sq.km`)!',
          steps: [
            'Load administrative boundary polygon shapefile joined with census CSV (Layer Properties → Joins).',
            'Compute normalized field (`LITERACY_PCT` or `POP_DENSITY`) in Field Calculator.',
            'Apply **Graduated** symbology (`Blues` or `Viridis` sequential ramp, 5 Natural Breaks classes).',
            'Add crisp labels + Legend showing exact units + Print Layout export.',
          ],
          codeBlocks: [],
          expectedOutput: 'Color-shaded Choropleth map accurately displaying regional density/literacy variations with formatted Legend.',
          vivaQuestions: [
            { q: 'Why is a raw-count choropleth misleading?', a: 'Physically large rural districts look deceptively "dense" purely because of larger polygon area.' },
          ],
        },
        {
          id: 'gis-lab-10',
          number: 10,
          title: 'Creating New Vector Layers & Manual Digitizing (GeoPackage)',
          tool: 'QGIS 3.40',
          aim: 'Create new Point, Line, and Polygon layers inside a GeoPackage (`.gpkg`), digitize features over a reference map, and run basic Spatial Operations.',
          theoryBrief: 'GeoPackage (`.gpkg`) is the modern single-file SQLite-based open standard replacing multi-file legacy Shapefiles (no 10-character field limit!).',
          steps: [
            'Click **Layer → Create Layer → New GeoPackage Layer** (`campus.gpkg`).',
            'Create 3 layers: `Buildings` (Polygon), `Paths` (LineString), and `Trees` (Point), adding fields `Name` (Text) & `Type` (Text) using project CRS.',
            'Select layer → **Toggle Editing** → **Add Feature** → digitize shapes (right-click closes polygon) → enter attribute values → Save Layer Edits.',
            'Run simple **Buffer** or **Centroid** spatial operation verifying new geometry output.',
          ],
          codeBlocks: [],
          expectedOutput: 'Single `campus.gpkg` containing digitized building polygons, footpath lines, and tree points with populated attributes.',
          vivaQuestions: [
            { q: 'List two advantages of GeoPackage (`.gpkg`) over Shapefile (`.shp`).', a: 'Single portable file, no 10-character column-name limit, no 2 GB file limit, stores multiple layers + styles together.' },
          ],
        },
        {
          id: 'gis-lab-11',
          number: 11,
          title: 'Feature Topology Rules & Snapping Options',
          tool: 'QGIS 3.40 Topology Checker',
          aim: 'Enable Snapping Options during digitization and validate polygon integrity using the **Topology Checker** plugin (no overlaps, no gaps, no invalid geometries).',
          theoryBrief: 'Clean spatial topology guarantees adjacent parcel boundaries share exact edges without sliver gaps or overlapping double-counted areas.',
          steps: [
            'Enable **Snapping Toolbar** (`View → Toolbars → Snapping Toolbar`) → toggle magnet ON → set Vertex & Segment, 12 px tolerance.',
            'Check **Enable Topological Editing** and **Avoid Overlap**.',
            'Enable plugin **Topology Checker** → Panel → Configure Rules: e.g., `Buildings` → `must not overlap`, `must not have invalid geometries`, `must not have gaps`.',
            'Click **Validate All** → inspect flagged red errors → fix vertices using **Vertex Tool** and re-validate until 0 errors.',
          ],
          codeBlocks: [],
          expectedOutput: 'Topology Checker reports **0 errors** across all digitized polygon boundaries.',
          vivaQuestions: [
            { q: 'What is a "sliver polygon"?', a: 'A tiny unintended gap or overlap strip created when adjacent boundaries are digitized without snapping.' },
          ],
        },
        {
          id: 'gis-lab-12',
          number: 12,
          title: 'Vector Analysis (Reprojection, Buffer/Clip/Intersect, Network & Spatial Stats)',
          tool: 'QGIS 3.40 Processing Toolbox',
          aim: 'Reproject layers to UTM (`EPSG:32643`), execute geoprocessing (Buffer, Clip, Intersect), compute Shortest Path network route, and calculate Mean Coordinate / Distance Matrix.',
          theoryBrief: 'Distance-based buffers and shortest-path calculations MUST run in a projected metric CRS (meters) — never raw lat/lon degrees.',
          steps: [
            'Reproject vector layers via **Vector → Data Management Tools → Reproject Layer** to `EPSG:32643` (WGS 84 / UTM Zone 43N for Mumbai).',
            'Run **Buffer** (e.g., 500 m around schools), **Clip** (crop roads inside city boundary), and **Intersect** (find buildings inside flood zone).',
            'Network Analysis: **Processing Toolbox → Network Analysis → Shortest Path (Point to Point)** clicking start & end nodes along road layer.',
            'Spatial Statistics: run **Mean Coordinate(s)** and **Nearest Neighbour Analysis** to measure clustering.',
          ],
          codeBlocks: [
            {
              title: 'PyQGIS Quick Buffer Example',
              language: 'python',
              code: `import processing
# Buffer schools layer by 500 meters (requires UTM projected CRS!)
result = processing.run("native:buffer", {
    'INPUT': 'schools_utm43n',
    'DISTANCE': 500,
    'SEGMENTS': 10,
    'DISSOLVE': True,
    'OUTPUT': 'memory:school_buffer_500m'
})
QgsProject.instance().addMapLayer(result['OUTPUT'])`,
            },
          ],
          expectedOutput: '500 m buffer polygons, clipped roads, intersected hazard buildings, shortest-path red route line, and NNI spatial statistic report.',
          vivaQuestions: [
            { q: 'Which UTM EPSG code covers Mumbai / Western Maharashtra?', a: 'WGS 84 / UTM Zone 43N (`EPSG:32643`).' },
          ],
        },
      ],
    },
    {
      moduleNumber: 2,
      title: 'Raster Data & GIS Applications (7 Practicals — Syllabus 13–19)',
      subtitle: 'DEM Styling, Terrain Analysis, Clip/Merge, Vectorize/Rasterize, QuickOSM/Georeferencer, Base Map & Forestry NDVI',
      items: [
        {
          id: 'gis-lab-13',
          number: 13,
          title: 'Loading & Styling Raster Data (DEM & Satellite Imagery)',
          tool: 'QGIS 3.40',
          aim: 'Load a single-band DEM (`.tif`) and multi-band satellite image, apply Singleband Pseudocolor elevation ramps and True/False Color RGB band combinations.',
          theoryBrief: 'DEM rasters store elevation values per pixel (meters). Multi-band satellite imagery (Landsat/Sentinel) maps Spectral Bands (`R, G, B, NIR`) to visualize vegetation in vibrant red (False Color Composite).',
          steps: [
            'Load `dem.tif` → Layer Properties → Symbology → change `Singleband gray` to **Singleband pseudocolor**.',
            'Choose ramp `Terrain` / `RdYlGn` → set Min/Max → Click **Classify** → Apply.',
            'Load multi-band Sentinel/Landsat GeoTIFF → Render Type: **Multiband color**.',
            'Set True Color (Red=B4, Green=B3, Blue=B2) and False Color Infrared (Red=NIR B8/B5, Green=Red, Blue=Green) to highlight vegetation cleanly.',
          ],
          codeBlocks: [],
          expectedOutput: 'DEM colored intuitively (green lowlands → brown peaks) and satellite False Color map highlighting healthy green cover in bright crimson.',
          vivaQuestions: [
            { q: 'In a False Color Composite (FCC), why does healthy vegetation appear bright red?', a: 'Chlorophyll strongly reflects Near-Infrared (NIR), which FCC maps to the Red display channel.' },
          ],
        },
        {
          id: 'gis-lab-14',
          number: 14,
          title: 'Terrain Analysis (Slope, Aspect & Hillshade from DEM)',
          tool: 'QGIS 3.40 Raster / GDAL',
          aim: 'Derive Slope (steepness in degrees), Aspect (compass direction facing), and Hillshade (3D shaded relief) rasters from a DEM.',
          theoryBrief: 'Terrain derivatives guide landslide risk mapping, road routing, solar-panel site selection, and watershed drainage modeling.',
          steps: [
            'Ensure DEM is in a projected metric CRS (meters) so horizontal/vertical units match.',
            'Run **Raster → Analysis → Slope** (save `slope.tif`; inspect steepness in degrees 0–90°).',
            'Run **Raster → Analysis → Aspect** (`aspect.tif`; 0°=N, 90°=E, 180°=S, 270°=W).',
            'Run **Raster → Analysis → Hillshade** (Azimuth `315°`, Altitude `45°`) → overlay colored DEM on top at `Multiply` blending mode (50% opacity) for stunning 3D relief.',
          ],
          codeBlocks: [],
          expectedOutput: 'Three derived GeoTIFFs (`slope.tif`, `aspect.tif`, `hillshade.tif`) with crisp 3D relief visualization.',
          vivaQuestions: [
            { q: 'What is the difference between Slope and Aspect?', a: 'Slope measures HOW STEEP the terrain is (degrees/%), while Aspect measures which compass direction the slope faces.' },
          ],
        },
        {
          id: 'gis-lab-15',
          number: 15,
          title: 'Raster Operations (Clip Raster by Mask/Extent & Merge/Mosaic)',
          tool: 'QGIS 3.40 GDAL Raster',
          aim: 'Mosaic multiple adjacent raster tiles using **Merge** and crop them strictly to a district/study polygon using **Clip Raster by Mask Layer**.',
          theoryBrief: 'Satellite tiles often split a district across 2–4 files. Merging stitches them seamlessly; Clipping discards outer pixels to save disk space and speed processing.',
          steps: [
            'Load two adjacent DEM tiles (`tile1.tif`, `tile2.tif`).',
            'Run **Raster → Miscellaneous → Merge** → select both tiles → save `merged_dem.tif`.',
            'Run **Raster → Extraction → Clip Raster by Mask Layer** → Input = `merged_dem.tif`, Mask = `study_boundary.shp`, set NoData = `-9999`, save `clipped_dem.tif`.',
          ],
          codeBlocks: [],
          expectedOutput: 'Single seamless `merged_dem.tif` cleanly cropped to the exact boundary shape of `study_boundary.shp`.',
          vivaQuestions: [
            { q: 'Why assign a NoData value (like `-9999`) during Raster Clip?', a: 'To mark rectangular border pixels outside the polygon mask as transparent/ignored instead of real elevation zero.' },
          ],
        },
        {
          id: 'gis-lab-16',
          number: 16,
          title: 'Raster to Vector Conversion (Polygonize & Rasterize)',
          tool: 'QGIS 3.40 GDAL',
          aim: 'Convert classified raster pixels into editable vector polygons (**Polygonize**) and convert vector shapes back into raster pixels (**Rasterize**).',
          theoryBrief: 'Polygonize groups contiguous identically valued pixels into polygon geometries (great for vectorizing flood masks). Rasterize burns vector attributes onto pixel grids (needed for raster calculator overlays).',
          steps: [
            'Run **Raster → Conversion → Polygonize (Raster to Vector)** on a classified land-cover raster; field name `DN` → saves `landcover.gpkg`.',
            'Inspect attribute table and dissolve/style by `DN` class value.',
            'Run **Raster → Conversion → Rasterize (Vector to Raster)** choosing Burn field (`CLASS_ID`), pixel resolution (`30 × 30 m`), Output Extent matching layer.',
          ],
          codeBlocks: [],
          expectedOutput: 'Editable polygon shapefile generated from raster classes and aligned GeoTIFF produced by Rasterize.',
          vivaQuestions: [
            { q: 'When should you reclassify a continuous DEM before running Polygonize?', a: 'Always — polygonizing raw continuous float elevations creates millions of tiny single-pixel polygons.' },
          ],
        },
        {
          id: 'gis-lab-17',
          number: 17,
          title: 'Installing & Using Essential Plugins (QuickOSM & Georeferencer)',
          tool: 'QGIS 3.40 Plugins',
          aim: 'Install **QuickOSM** to download live OpenStreetMap vectors and use **Georeferencer** with Ground Control Points (GCPs) to align a scanned paper map.',
          theoryBrief: 'Georeferencing assigns real-world coordinates (latitude/longitude or UTM) to raw scanned images/JPG maps using at least 4 well-spread GCPs and verifying low RMS error.',
          steps: [
            'Open **Plugins → Manage and Install Plugins** → search & install **QuickOSM** and **QuickMapServices**.',
            'Launch QuickOSM → Query Key = `amenity`, Value = `hospital`, In = `Malad, Mumbai` → Run Query → loads live hospital points!',
            'Open **Layer → Georeferencer** (built-in in 3.40) → load scanned image map.',
            'Add 4+ corner **Ground Control Points (GCPs)** using known lat/lon ticks or reference map clicks.',
            'Transformation Settings: `Polynomial 1` or `Thin Plate Spline`, CRS `EPSG:4326`, inspect residual **RMS error (< 1–2 px)** → Start Georeferencing.',
          ],
          codeBlocks: [],
          expectedOutput: 'Live OSM hospital layer downloaded AND scanned map accurately aligned over OSM basemap.',
          vivaQuestions: [
            { q: 'What does a low RMS error indicate in Georeferencing?', a: 'Strong alignment accuracy between entered GCP pixels and their true geographic coordinates.' },
          ],
        },
        {
          id: 'gis-lab-18',
          number: 18,
          title: 'Creating a Base Map, Analyzing & Printing the Final Map',
          tool: 'QGIS 3.40 + QuickMapServices',
          aim: 'Combine a reference Base Map (OpenStreetMap / Satellite) with analyzed vector overlays (e.g., 500 m transit buffers) and export a final printed PDF map.',
          theoryBrief: 'Base maps supply vital geographic context (roads, coastlines, locality names) beneath analytical overlays so stakeholders orient themselves effortlessly.',
          steps: [
            'Load OpenStreetMap or Satellite base map via **QuickMapServices** (or XYZ Tiles URL).',
            'Overlay analyzed vectors (e.g., Railway Stations + 500 m walkable buffers + Hospitals).',
            'Set buffer polygon opacity to ~45% so street names stay readable beneath.',
            'Design final A4 Print Layout with Title, Legend, Scale Bar, North Arrow, Copyright `"© OpenStreetMap contributors"` → Export PDF.',
          ],
          codeBlocks: [],
          expectedOutput: 'Complete contextual final analytical map ready for physical printing or stakeholder report.',
          vivaQuestions: [
            { q: 'Why include OSM attribution text on a final printed map?', a: 'OpenStreetMap’s ODbL license legally requires visible attribution (`© OpenStreetMap contributors`).' },
          ],
        },
        {
          id: 'gis-lab-19',
          number: 19,
          title: 'Forestry Application with GIS (Forest Cover Mapping & NDVI)',
          tool: 'QGIS 3.40 Raster Calculator',
          aim: 'Calculate the **NDVI (Normalized Difference Vegetation Index)** from Satellite Red & NIR bands to map dense forest cover, detect deforestation risk, and buffer protected sanctuaries (e.g., Sanjay Gandhi National Park).',
          theoryBrief: 'Healthy green vegetation absorbs Red light for photosynthesis and strongly reflects Near-Infrared (NIR). NDVI ranges from `−1` (water/urban) to `+1` (dense tropical forest).',
          formulas: [
            { label: 'Normalized Difference Vegetation Index (NDVI)', latex: '\\text{NDVI} = \\frac{\\text{NIR} - \\text{RED}}{\\text{NIR} + \\text{RED}} \\in [-1, +1]' },
          ],
          steps: [
            'Load Sentinel-2 / Landsat bands (`B04 = Red`, `B08 = NIR` for Sentinel-2; `B4 = Red`, `B5 = NIR` for Landsat 8/9).',
            'Open **Raster → Raster Calculator** → run formula `("B08@1" - "B04@1") / ("B08@1" + "B04@1")` → save `ndvi.tif`.',
            'Style `ndvi.tif` using `RdYlGn` Singleband Pseudocolor: `< 0.1` Water/Built-up, `0.2–0.4` Sparse/Grass, `> 0.5` Dense Forest.',
            'Create a **1 km ecological buffer zone** around forest boundary polygon (`EPSG:32643`) to identify encroachment hotspots.',
            'Compare multi-year NDVI (`NDVI_2026 − NDVI_2020`) to quantify forest gain or loss.',
          ],
          codeBlocks: [
            {
              title: 'QGIS Raster Calculator Expressions (Sentinel-2)',
              language: 'text',
              code: `-- NDVI calculation (Sentinel-2: NIR = B08, Red = B04)
("B08@1" - "B04@1") / ("B08@1" + "B04@1")

-- Reclassify Dense Forest mask (1 = Dense Forest, 0 = Non-Forest)
("ndvi@1" >= 0.5) * 1

-- Change Detection (Negative values = Vegetation Loss)
"ndvi_2026@1" - "ndvi_2020@1"`,
            },
          ],
          expectedOutput: 'Classified NDVI forest-cover map distinguishing SGNP dense canopy (`>0.5`, deep green) from urban concrete (`<0.15`, red/gray) plus 1 km eco-sensitive buffer.',
          vivaQuestions: [
            { q: 'What NDVI range indicates dense healthy forest canopy?', a: 'Values between roughly `+0.5` and `+0.9` (water is negative, bare rock/concrete near `0.0–0.1`).' },
          ],
        },
      ],
    },
  ],
  cheatSheet: [
    { term: 'Vector vs Raster', category: 'Mod 1', definition: 'Vector = points/lines/polygons (discrete); Raster = pixel grid (continuous DEM/satellite).' },
    { term: 'GeoPackage (.gpkg)', category: 'Mod 1', definition: 'Modern single-file open GIS database replacing legacy multi-file Shapefiles.' },
    { term: 'EPSG:4326 vs 32643', category: 'Mod 1', definition: '4326 = WGS 84 lat/lon degrees; 32643 = UTM Zone 43N meters (use for Mumbai buffers/area!).' },
    { term: 'Jenks vs Quantile', category: 'Mod 1', definition: 'Jenks groups natural clusters; Quantile puts equal feature count in each bin.' },
    { term: 'Choropleth Rule', category: 'Mod 1', definition: 'Always normalize polygon data (density or %) — never shade raw totals.' },
    { term: '5 Map Layout Elements', category: 'Mod 1', definition: 'Map Frame, Title, Legend, Scale Bar, North Arrow (+ Attribution/CRS).' },
    { term: 'Slope / Aspect / Hillshade', category: 'Mod 2', definition: 'Steepness (deg), compass facing direction, 3D shaded relief.' },
    { term: 'Polygonize / Rasterize', category: 'Mod 2', definition: 'Polygonize = Raster → Vector polygons; Rasterize = Vector → Raster pixels.' },
    { term: 'GCP & RMS Error', category: 'Mod 2', definition: 'Ground Control Points align scanned maps; low RMS error proves tight accuracy.' },
    { term: 'NDVI Formula', category: 'Formula', definition: 'Forest/vegetation index in [-1, +1]; dense forest > 0.5.', formulaLatex: '\\text{NDVI} = \\frac{\\text{NIR} - \\text{RED}}{\\text{NIR} + \\text{RED}}' },
  ],
  quiz: [
    { id: 'gis-q1', module: 1, question: 'Which modern open file format stores multiple vector/raster layers inside ONE portable file without 10-char field limits?', options: ['Shapefile (.shp)', 'GeoPackage (.gpkg)', 'Bitmap (.bmp)', 'TXT'], correctIndex: 1, explanation: 'GeoPackage (SQLite-based) overcomes legacy Shapefile limits.' },
    { id: 'gis-q2', module: 1, question: 'Which CRS must you reproject to before calculating a 500-meter buffer accurately around Mumbai schools?', options: ['EPSG:4326 (degrees)', 'EPSG:32643 (UTM Zone 43N meters)', 'Unprojected pixel', 'No CRS'], correctIndex: 1, explanation: 'Buffers in meters require a projected metric CRS like UTM Zone 43N.' },
    { id: 'gis-q3', module: 1, question: 'Which file extension stores saved QGIS layer symbology and styling rules separately from geometry?', options: ['.qml', '.doc', '.exe', '.mp4'], correctIndex: 0, explanation: '`.qml` saves layer style definitions for reuse across projects.' },
    { id: 'gis-q4', module: 1, question: 'Which classification method places an EQUAL number of features into each color class?', options: ['Equal Interval', 'Quantile', 'Single Symbol', 'Unique'], correctIndex: 1, explanation: 'Quantile splits sorted counts evenly across bins.' },
    { id: 'gis-q5', module: 1, question: 'What cartographic rule applies when creating a Choropleth thematic map?', options: ['Always use neon rainbow', 'Always normalize data (density or %) instead of raw counts', 'Omit the legend', 'Use only black & white'], correctIndex: 1, explanation: 'Normalization prevents big empty polygons from visually dominating maps.' },
    { id: 'gis-q6', module: 1, question: 'Which tool prevents tiny gap/sliver errors while manually digitizing adjacent polygons?', options: ['Snapping Options', 'Hillshade', 'QuickOSM', 'Field Calculator'], correctIndex: 0, explanation: 'Snapping locks cursor vertices cleanly to existing polygon edges.' },
    { id: 'gis-q7', module: 1, question: 'Which QGIS panel shows files on your computer, GeoPackages, and PostGIS connections?', options: ['Browser Panel', 'Print Frame', 'Label Buffer', 'Scale Box'], correctIndex: 0, explanation: 'Browser Panel navigates drives and databases for drag-and-drop loading.' },
    { id: 'gis-q8', module: 1, question: 'Adding a white 1 mm halo behind map text labels is configured under:', options: ['Labels → Buffer', 'Layer Delete', 'Topology Checker', 'Merge'], correctIndex: 0, explanation: 'Text Buffer draws a high-contrast halo around label glyphs.' },
    { id: 'gis-q9', module: 2, question: 'Which terrain derivative outputs the compass direction (0°–360°) that a mountain slope faces?', options: ['Slope', 'Aspect', 'NDVI', 'Buffer'], correctIndex: 1, explanation: 'Aspect measures direction faced; Slope measures steepness.' },
    { id: 'gis-q10', module: 2, question: 'Which operation converts a classified raster grid into editable vector polygons?', options: ['Rasterize', 'Polygonize', 'Merge', 'Snapping'], correctIndex: 1, explanation: 'Polygonize groups contiguous matching pixels into polygon features.' },
    { id: 'gis-q11', module: 2, question: 'In Georeferencer, what does a VERY LOW RMS error signify?', options: ['Wrong projection', 'Accurate alignment between GCPs and real-world coordinates', 'Missing raster file', 'Corrupt PNG'], correctIndex: 1, explanation: 'Low Root Mean Square error means tight geometric fit.' },
    { id: 'gis-q12', module: 2, question: 'Which plugin downloads live OpenStreetMap vectors (roads, hospitals, parks) straight into QGIS?', options: ['QuickOSM', 'VLOOKUP', 'TestNG', 'Nmap'], correctIndex: 0, explanation: 'QuickOSM queries Overpass API directly inside QGIS.' },
    { id: 'gis-q13', module: 2, question: 'What is the exact formula for NDVI used in Forestry GIS applications?', options: ['(RED + NIR) / (RED − NIR)', '(NIR − RED) / (NIR + RED)', 'NIR × RED', 'Slope / Aspect'], correctIndex: 1, explanation: 'NDVI = (NIR − RED) / (NIR + RED), ranging from −1 to +1.' },
    { id: 'gis-q14', module: 2, question: 'An NDVI value of `+0.78` on a Sentinel-2 satellite map most likely represents:', options: ['Deep ocean water', 'Concrete highway', 'Dense healthy forest cover', 'Snow'], correctIndex: 2, explanation: 'Healthy forests strongly reflect NIR and absorb Red, yielding high positive NDVI.' },
    { id: 'gis-q15', module: 2, question: 'Why assign a NoData value (like `-9999`) when clipping a DEM by a curved district polygon?', options: ['Increases color saturation', 'Marks empty corner pixels outside the boundary as ignored/transparent', 'Rotates the north arrow', 'Adds labels'], correctIndex: 1, explanation: 'Prevents empty border pixels from skewing terrain stats or rendering black boxes.' },
    { id: 'gis-q16', module: 2, question: 'In a False Color Composite (FCC) satellite image, healthy green vegetation displays as:', options: ['Bright Red', 'Pure Black', 'Deep Blue', 'White'], correctIndex: 0, explanation: 'Mapping NIR reflectance to the Red channel lights up vegetation vividly in red.' },
  ],
};
