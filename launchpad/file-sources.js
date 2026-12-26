// Curated reading and download destinations. No review attestations or availability flags.
const fileSources = [
  {
    "id": "warehouse",
    "title": "Commercial building models",
    "category": "Field work",
    "provider": "U.S. Department of Energy",
    "formats": [
      "ZIP",
      "IDF",
      "XLSX"
    ],
    "skill": "Intermediate",
    "summary": "Explore warehouse layouts, model inputs and energy simulation results by climate zone.",
    "access": "Public downloads. Use a spreadsheet viewer for scorecards and EnergyPlus for simulation inputs.",
    "terms": "Check the model edition and document your assumptions before comparing results.",
    "what": "Scroll to Warehouse (non-refrigerated) in the commercial tables. Each ZIP includes model inputs, simulation output and a scorecard.",
    "project": "Use the warehouse geometry to test a fan layout screen. Use site drawings for actual installations.",
    "keywords": "doe buildings hvac fan layout energy architecture",
    "url": "https://www.energycodes.gov/prototype-building-models"
  },
  {
    "id": "bulb",
    "title": "App Ideas Collection",
    "category": "App ideas",
    "provider": "Florin Pop",
    "formats": [
      "Project briefs",
      "User stories"
    ],
    "skill": "Beginner",
    "summary": "Choose an app to build from a brief with core features and stretch goals.",
    "access": "Read directly on GitHub. Start with the beginner tier.",
    "terms": "Check the repository license before republishing a brief or linked example.",
    "what": "Each idea includes user stories and optional features. Pick one at the difficulty level you want.",
    "project": "Turn a notes app brief into a punch list with an offline photo and a sign-off field.",
    "keywords": "github project ideas inspiration apps beginner",
    "url": "https://github.com/florinpop17/app-ideas"
  },
  {
    "id": "phone",
    "title": "Offline web app examples",
    "category": "Code",
    "provider": "MDN Web Docs",
    "formats": [
      "HTML",
      "JS",
      "Manifest"
    ],
    "skill": "Intermediate",
    "summary": "See how an installable web app saves a page for use without a connection.",
    "access": "Browse the code on GitHub. Run the example on localhost or HTTPS to test its service worker.",
    "terms": "Review the example’s license and keep applicable credit when adapting code.",
    "what": "Open the a2hs folder for a small example with a manifest, icon and service worker.",
    "project": "Prototype a saved job page, then use airplane mode to check whether its contents survive a reload.",
    "keywords": "github pwa iphone offline javascript service worker",
    "url": "https://github.com/mdn/pwa-examples"
  },
  {
    "id": "library",
    "title": "Library of Congress",
    "category": "Books & art",
    "provider": "Library of Congress Labs",
    "formats": [
      "Jupyter",
      "Python"
    ],
    "skill": "Intermediate",
    "summary": "Query historical collections and turn catalog records into a searchable dataset.",
    "access": "Read notebooks on GitHub. Running the examples requires Python and access to the collection APIs.",
    "terms": "Check each item’s rights statement before reusing scans or illustrations.",
    "what": "Scripts and Jupyter notebooks show how to work with digital collections through the Library’s APIs.",
    "project": "Search for historical electrical manuals. Record each title, year, item ID and rights statement for a searchable bookshelf.",
    "keywords": "github history documents books archive scripts",
    "url": "https://github.com/LibraryOfCongress/data-exploration"
  },
  {
    "id": "bolt",
    "title": "Mechanical CAD library",
    "category": "Field work",
    "provider": "McMaster-Carr",
    "formats": [
      "2D CAD",
      "3D CAD"
    ],
    "skill": "Beginner",
    "summary": "Find dimensioned parts for an assembly by matching the supplier’s catalog number.",
    "access": "Browse by part. File formats and download options depend on the selected item.",
    "terms": "Check supplier terms before sharing model files or including them in a public product.",
    "what": "Find a part by catalog number and inspect the CAD formats offered for that item.",
    "project": "Use a fastener model to illustrate scale in an exploded view. Confirm dimensions and reuse terms separately.",
    "keywords": "screws fasteners bolts industrial hardware",
    "url": "https://www.mcmaster.com/cad-models/"
  },
  {
    "id": "plate",
    "title": "Parametric CAD examples",
    "category": "Field work",
    "provider": "CadQuery",
    "formats": [
      "Python",
      "CAD"
    ],
    "skill": "Intermediate",
    "summary": "Turn measurements into editable parts with examples for plates, holes and panels.",
    "access": "Read the examples online. Install CadQuery in a compatible Python environment to generate geometry.",
    "terms": "Review the project license before distributing adapted examples.",
    "what": "Start with Plate with Hole, then examine the connector panel and countersunk hole examples.",
    "project": "Make an adjustable demo plate and redraw the preview when the hole spacing changes.",
    "keywords": "cadquery metal bracket engineering mechanical",
    "url": "https://cadquery.readthedocs.io/en/latest/examples.html"
  },
  {
    "id": "chart",
    "title": "Commercial building survey",
    "category": "Data & maps",
    "provider": "U.S. Energy Information Administration",
    "formats": [
      "CSV",
      "SAS",
      "Codebook"
    ],
    "skill": "Intermediate",
    "summary": "Compare building sizes, energy use and equipment across 6,436 survey records.",
    "access": "Public downloads. Use the codebook to identify variables before importing the CSV.",
    "terms": "Cite the 2018 survey and distinguish individual records from weighted estimates.",
    "what": "Download the 2018 CBECS public file with 6,436 building records and the companion codebook.",
    "project": "Explore warehouse size ranges to build realistic test cases. Use the survey weights for national estimates.",
    "keywords": "data warehouse energy eia cbecs statistics buildings",
    "url": "https://www.eia.gov/consumption/commercial/data/2018/index.php?view=microdata"
  },
  {
    "id": "map",
    "title": "Arizona map extracts",
    "category": "Data & maps",
    "provider": "Geofabrik",
    "formats": [
      "GeoPackage",
      "SHP",
      "PBF"
    ],
    "skill": "Intermediate",
    "summary": "Get Arizona roads, places and boundaries for mapping projects that work offline.",
    "access": "Public downloads. Check the listed file size before downloading on mobile data.",
    "terms": "Follow OpenStreetMap attribution and ODbL requirements when sharing derived data.",
    "what": "Download an Arizona OpenStreetMap extract. GeoPackage is a good starting point for QGIS.",
    "project": "Clip the Prescott Valley area for a small offline service map. Preserve OpenStreetMap attribution and license information.",
    "keywords": "maps gis openstreetmap osm prescott arizona offline",
    "url": "https://download.geofabrik.de/north-america/us/arizona/index.html"
  },
  {
    "id": "steps",
    "title": "Project Based Learning",
    "category": "App ideas",
    "provider": "Practical Tutorials",
    "formats": [
      "Tutorials",
      "Code"
    ],
    "skill": "Beginner",
    "summary": "Pick a language and follow a tutorial to build a working project from scratch.",
    "access": "GitHub lists the guides. Individual authors host the lessons and set access requirements.",
    "terms": "Each linked tutorial has its own terms for code and text.",
    "what": "Browse hands-on project tutorials organized by programming language. Individual tutorials are external.",
    "project": "Pick a JavaScript project and replace its demo data with three sample fan installations.",
    "keywords": "github tutorials javascript python guides",
    "url": "https://github.com/practical-tutorials/project-based-learning"
  },
  {
    "id": "photo",
    "title": "Squoosh",
    "category": "Code",
    "provider": "Google Chrome Labs",
    "formats": [
      "Source code",
      "Image tools"
    ],
    "skill": "Advanced",
    "summary": "Explore how an image editor compares compression settings inside a browser.",
    "access": "Browse the project on GitHub. Follow its build instructions to run the editor locally.",
    "terms": "Review both the project license and the individual codec notices.",
    "what": "Browser image compression source code and a working example of comparing image quality.",
    "project": "Compare file sizes and legibility on a scanned cover before adding an export preset to Image Composer.",
    "keywords": "github compression webp images browser",
    "url": "https://github.com/GoogleChromeLabs/squoosh"
  },
  {
    "id": "museum",
    "title": "The Met collection",
    "category": "Books & art",
    "provider": "The Metropolitan Museum of Art",
    "formats": [
      "CSV",
      "Metadata"
    ],
    "skill": "Beginner",
    "summary": "Search museum records by artist, period or medium using a downloadable table.",
    "access": "Open the GitHub dataset on a desktop for easier handling of the large CSV.",
    "terms": "Check the Open Access designation for individual artworks before using images.",
    "what": "Open MetObjects.csv for collection metadata. The file lists objects rather than bundling all their images.",
    "project": "Filter by date and medium to find visual references for a historical cover. Check the individual artwork’s reuse status.",
    "keywords": "github art archive collection history paintings",
    "url": "https://github.com/metmuseum/openaccess"
  },
  {
    "id": "flow",
    "title": "Workflow templates",
    "category": "Code",
    "provider": "n8n",
    "formats": [
      "Templates",
      "Automation"
    ],
    "skill": "Intermediate",
    "summary": "Trace how a trigger passes data through a chain of connected apps.",
    "access": "Browse templates online. Running one requires an n8n instance and the relevant service credentials.",
    "terms": "Inspect every node and the author’s terms before importing or sharing a workflow.",
    "what": "Browse community automation templates and inspect the services each workflow connects.",
    "project": "Sketch a workflow that turns an estimate request into a local draft. Review credentials and external actions before running anything.",
    "keywords": "automate integration no-code workflow",
    "url": "https://n8n.io/workflows/"
  },
  {
    "id": "cube",
    "title": "FreeCAD examples",
    "category": "Field work",
    "provider": "FreeCAD",
    "formats": [
      "CAD",
      "Project files"
    ],
    "skill": "Intermediate",
    "summary": "Open editable example documents to study how a model is put together.",
    "access": "Download the selected file from GitHub and open it in a compatible FreeCAD release.",
    "terms": "Look for licensing information attached to the individual example.",
    "what": "Browse sample FreeCAD documents and open one compatible with your version.",
    "project": "Inspect how sketches and constraints are organized before drawing your own equipment model.",
    "keywords": "github 3d parts sketch constraints",
    "url": "https://github.com/FreeCAD/Examples"
  },
  {
    "id": "terminal",
    "title": "Build Your Own X",
    "category": "App ideas",
    "provider": "CodeCrafters",
    "formats": [
      "Guides",
      "Code"
    ],
    "skill": "Advanced",
    "summary": "Learn how everyday software works by building a small version yourself.",
    "access": "The GitHub index points to separate tutorials with different language and setup requirements.",
    "terms": "Check licenses on the linked implementations before reusing code.",
    "what": "A collection of walkthroughs for building tools from scratch, with links to the underlying tutorials.",
    "project": "Look for a search engine tutorial and test its approach on 50 book records.",
    "keywords": "github programming build database search engine",
    "url": "https://github.com/codecrafters-io/build-your-own-x"
  },
  {
    "id": "bars",
    "title": "Vega sample datasets",
    "category": "Data & maps",
    "provider": "Vega",
    "formats": [
      "CSV",
      "JSON"
    ],
    "skill": "Beginner",
    "summary": "Test a chart or dashboard with sample data before connecting a live source.",
    "access": "Browse individual files on GitHub. Choose a small table to test the import first.",
    "terms": "Inspect the dataset’s own license and original source.",
    "what": "Browse the data folder for small datasets used in chart examples. Check the license for each dataset.",
    "project": "Test a dashboard with a sample file before connecting it to your actual job data.",
    "keywords": "github visualization graph charts examples",
    "url": "https://github.com/vega/vega-datasets"
  },
  {
    "id": "planet",
    "title": "NASA 3D Resources",
    "category": "Books & art",
    "provider": "NASA Science",
    "formats": [
      "3D models",
      "Textures"
    ],
    "skill": "Beginner",
    "summary": "Browse spacecraft and science models for educational scenes and viewers.",
    "access": "Select a model and check its file type against your 3D viewer before downloading.",
    "terms": "Read the item credits and NASA media guidelines, including rules for insignia.",
    "what": "Browse science models by subject and check the file formats for each object.",
    "project": "Test a rotating model viewer for an educational page. Check NASA usage guidance and item credits.",
    "keywords": "space planets spacecraft astronomy assets",
    "url": "https://science.nasa.gov/3d-resources/"
  },
  {
    "id": "server",
    "title": "Awesome Selfhosted",
    "category": "App ideas",
    "provider": "Awesome Selfhosted",
    "formats": [
      "Directory",
      "Software"
    ],
    "skill": "Intermediate",
    "summary": "Compare software you can run yourself, from photo libraries to document managers.",
    "access": "Browse the GitHub index. Hosting and maintenance requirements vary by project.",
    "terms": "Follow each project’s license and check its current maintenance status.",
    "what": "A categorized software directory with links to individual projects. Each project has its own requirements.",
    "project": "Compare how three document managers handle tags, thumbnails and offline access before designing your own.",
    "keywords": "github server open source tools inspiration",
    "url": "https://github.com/awesome-selfhosted/awesome-selfhosted"
  },
  {
    "id": "books",
    "title": "Standard Ebooks",
    "category": "Books & art",
    "provider": "Standard Ebooks",
    "formats": [
      "Book sources",
      "XHTML"
    ],
    "skill": "Intermediate",
    "summary": "Inspect the text, styles and chapter structure behind individually produced ebooks.",
    "access": "Browse the organization on GitHub and select a title’s source repository.",
    "terms": "Check local copyright status and the edition’s credits before redistributing a book.",
    "what": "Browse the organization’s individual book repositories for source text, styling and publication structure.",
    "project": "Compare the chapter files and table of contents in one title before designing an EPUB reader.",
    "keywords": "github epub reading books public domain",
    "url": "https://github.com/standardebooks"
  },
  {
    "id": "notebook",
    "title": "Claude Cookbooks",
    "category": "Code",
    "provider": "Anthropic",
    "formats": [
      "Jupyter",
      "Python"
    ],
    "skill": "Intermediate",
    "summary": "Explore worked examples for extracting information and building AI workflows.",
    "access": "Read notebooks on GitHub. Running API examples may require an account, key and paid usage.",
    "terms": "Review the code license and use sample data without personal information.",
    "what": "Browse Anthropic’s notebook examples. Pick a recipe, then inspect the inputs and expected output before running it.",
    "project": "Study a structured extraction example and sketch fields for a job survey without uploading client data.",
    "keywords": "github llm prompts claude extraction pdf",
    "url": "https://github.com/anthropics/claude-cookbooks"
  },
  {
    "id": "globe",
    "title": "Natural Earth",
    "category": "Data & maps",
    "provider": "Natural Earth",
    "formats": [
      "Vector",
      "Raster"
    ],
    "skill": "Beginner",
    "summary": "Choose a map scale for a country outline, terrain layer or regional overview.",
    "access": "Download the layer that matches the scale of your map. Open it in a GIS viewer.",
    "terms": "Record the dataset version and source when publishing a map.",
    "what": "Choose a map scale and download boundary or physical features.",
    "project": "Use a simplified state outline for a national installation map.",
    "keywords": "gis maps shape boundaries geography",
    "url": "https://www.naturalearthdata.com/downloads/"
  },
  {
    "id": "sphere",
    "title": "Poly Haven",
    "category": "Books & art",
    "provider": "Poly Haven",
    "formats": [
      "Textures",
      "Models",
      "HDRI"
    ],
    "skill": "Beginner",
    "summary": "Find surface materials and lighting environments for a realistic 3D scene.",
    "access": "Pick a resolution that fits your device and check the download size.",
    "terms": "Check the asset license separately from the site’s API and branding terms.",
    "what": "Browse materials, environments and 3D objects by asset type.",
    "project": "Test concrete flooring and steel materials in a warehouse rendering.",
    "keywords": "3d render blender assets materials concrete",
    "url": "https://polyhaven.com/"
  },
  {
    "id": "database",
    "title": "Hugging Face Datasets",
    "category": "Data & maps",
    "provider": "Hugging Face",
    "formats": [
      "Datasets",
      "Data cards"
    ],
    "skill": "Intermediate",
    "summary": "Search AI datasets by task, language and format, then inspect the dataset card.",
    "access": "Some datasets require an account, permission or agreement to access conditions.",
    "terms": "Check the license, provenance and permitted uses for the selected dataset.",
    "what": "Filter by task and inspect the dataset card, file sizes and license before downloading.",
    "project": "Look for labeled document samples to evaluate OCR on scanned pages.",
    "keywords": "ai models ocr documents training data",
    "url": "https://huggingface.co/datasets"
  }
];
