// =========================================================================
// Project map content: Sharath Srinivasan's work as 50 linked cards.
// Data model and glyphs from Helios by Sun Chuánqí (MIT licence, see LICENSE).
// =========================================================================

// Phones in portrait get a two-column layout that scrolls; wider screens get three columns.
export const IS_NARROW =
  typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(max-width: 600px), (max-height: 520px)").matches;
export const WORLD_W = IS_NARROW ? 440 : 720;

export const LAYOUTS = ["constellation", "sunburst", "grid", "spectra"];
export const LAYOUT_NAMES = {
  constellation: "STELLAR",
  sunburst: "ORBIT",
  grid: "MATRIX",
  spectra: "SPECTRA",
};

export const TOUR_PATH = ["EC-01", "EC-03", "PC-01", "RB-04", "RB-01", "RB-03", "AG-04", "AG-01", "DM-01", "EN-01", "RB-06"];

export const BASIS = [
  { sym: "R", code: "ROBOT", name: "Robotics" },
  { sym: "V", code: "VISION", name: "Perception" },
  { sym: "M", code: "ML", name: "Machine learning" },
  { sym: "D", code: "DATA", name: "Data engineering" },
  { sym: "A", code: "AGENT", name: "AI agents" },
];

export const KIND_GLYPHS = {
  PLATFORM:
    '<svg class="kind-glyph" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.25"><circle cx="6" cy="6" r="4.5"/><circle cx="6" cy="6" r="1.6" fill="currentColor"/></svg>',
  RESEARCH:
    '<svg class="kind-glyph" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.25"><polygon points="6,1.2 10.8,6 6,10.8 1.2,6"/><line x1="6" y1="3.6" x2="6" y2="8.4"/></svg>',
  ALGORITHM:
    '<svg class="kind-glyph" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.25"><circle cx="2.6" cy="6" r="1.6"/><circle cx="9.4" cy="6" r="1.6"/><line x1="4.2" y1="6" x2="7.8" y2="6"/></svg>',
  PIPELINE:
    '<svg class="kind-glyph" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M4.2 1.8 H1.8 V10.2 H4.2 M7.8 1.8 H10.2 V10.2 H7.8"/><line x1="4.2" y1="6" x2="7.8" y2="6"/></svg>',
  MODEL:
    '<svg class="kind-glyph" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.25"><circle cx="6" cy="6" r="4.5" stroke-dasharray="2.5 2"/><circle cx="6" cy="6" r="1.2" fill="currentColor"/></svg>',
  APP:
    '<svg class="kind-glyph" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.25"><polygon points="6,1.6 10.5,9.8 1.5,9.8"/></svg>',
};

const DOMAINS = [
  { id: "D1", deck: 0, label: "Robots", short: "Robots", x: 150, y: 28 },
  { id: "D2", deck: 1, label: "Perception", short: "Perception", x: 150, y: 240 },
  { id: "D3", deck: 2, label: "Estimation", short: "Estimation and control", x: 150, y: 406 },
  { id: "D4", deck: 3, label: "Data and ML", short: "Data and ML", x: 150, y: 572 },
  { id: "D5", deck: 4, label: "Agents", short: "AI agents", x: 150, y: 858 },
  { id: "D6", deck: 5, label: "Energy", short: "Energy markets", x: 150, y: 692 },
  { id: "D7", deck: 6, label: "Apps", short: "Apps", x: 150, y: 1024 },
];

const RAW_NODES = [
  // Robots
  { id: "RB-01", deck: 0, short: "AV Stack", title: "Autonomous Vehicle Platform", kind: "PLATFORM", tension: false, x: 118, y: 60, v: [0.96, 0.42, 0.3, 0.22, 0.1], claim: "One autonomy stack that made tow trucks, forklifts, golf carts and warehouse robots drive themselves on real sites.", factors: [["Laser-scan localisation", 0.4], ["Route planning and steering", 0.35], ["Fleet management link", 0.25]], precedent: "Infosys, 2017 to 2023 · ★ Award for Excellence", badges: ["Infosys Award for Excellence"] },
  { id: "RB-02", deck: 0, short: "Farm Robots", title: "Field Robots over Private 5G", kind: "RESEARCH", tension: false, x: 357, y: 55, v: [0.9, 0.62, 0.42, 0.2, 0.12], claim: "Two potato harvesters and a supply vehicle that swap crates in a test field, with a camera that sorts the crop.", factors: [["Multi-master ROS over 5G", 0.45], ["Vehicle coordination", 0.3], ["Crop-sorting camera model", 0.25]], precedent: "Infosys, 2022 to 2023" },
  { id: "RB-03", deck: 0, short: "ROS 2 Rover", title: "Research Rover on ROS 2", kind: "RESEARCH", tension: false, x: 566, y: 53, v: [0.94, 0.5, 0.46, 0.1, 0.5], claim: "A rover built from scratch on ROS 2 and Jetson, tried in Isaac Sim first, that takes spoken instructions.", factors: [["Mapping and localisation", 0.4], ["Simulation first in Isaac Sim", 0.35], ["Voice instructions", 0.25]], precedent: "Infosys Strategic Technology Group, 2025 to 2026" },
  { id: "RB-04", deck: 0, short: "Hybrid A*", title: "Hybrid A* Path Planner", kind: "ALGORITHM", tension: false, x: 171, y: 105, v: [0.92, 0.12, 0.2, 0.08, 0.06], claim: "Paths a car can drive, forwards and in reverse, and a planner for a truck with up to five trailers.", factors: [["Search over heading and position", 0.4], ["Trailers behind the truck", 0.35], ["Collision check of the whole sweep", 0.25]], precedent: "Path-Planning-For-Autonomous-Vehicles", url: "https://github.com/sharathsrini/Path-Planning-For-Autonomous-Vehicles", links: [["Path-Planning-For-Autonomous-Vehicles", "https://github.com/sharathsrini/Path-Planning-For-Autonomous-Vehicles"], ["Try it live", "https://sharathsrini.github.io/tow-train/"]] },
  { id: "RB-05", deck: 0, short: "Capstone", title: "Capstone: ROS on a Real Car", kind: "PLATFORM", tension: false, x: 397, y: 103, v: [0.88, 0.6, 0.38, 0.06, 0.08], claim: "With team Auto.io: waypoint following, traffic light detection and drive-by-wire, as ROS nodes on a real car.", factors: [["Waypoint following", 0.35], ["Traffic light classifier", 0.35], ["Drive-by-wire control", 0.3]], precedent: "Capstone-Project", url: "https://github.com/sharathsrini/Capstone-Project" },
  { id: "RB-06", deck: 0, short: "Humanoids", title: "Humanoid Robots in Isaac Sim", kind: "RESEARCH", tension: false, x: 613, y: 98, v: [0.95, 0.5, 0.55, 0.05, 0.35], claim: "Physical AI research: humanoid and mobile robots on ROS 2, built and tested in Isaac Sim before they run on hardware.", factors: [["ROS 2 integration", 0.35], ["Isaac Sim scenes", 0.35], ["Simulation to hardware", 0.3]], precedent: "Infosys Strategic Technology Group, 2025 to 2026" },
  { id: "RB-07", deck: 0, short: "Robot Policy", title: "Fine-tuning a Robot Policy", kind: "RESEARCH", tension: false, x: 129, y: 150, v: [0.85, 0.7, 0.85, 0.05, 0.3], claim: "Fine-tuning a small vision-language-action model so a robot follows plain instructions, written up as a 2026 paper.", factors: [["Demonstration data", 0.35], ["Fine-tuning", 0.4], ["Task evaluation", 0.25]], precedent: "Paper submitted, 2026" },
  { id: "RB-08", deck: 0, short: "Hannover", title: "Hannover Messe 2026", kind: "RESEARCH", tension: false, x: 343, y: 151, v: [0.8, 0.2, 0.1, 0.05, 0.2], claim: "Showed our warehouse robots and their Isaac Sim copies at the booth, and wrote up what other robot makers are shipping.", factors: [["Live robot demos", 0.4], ["Simulation copies", 0.3], ["Field report", 0.3]], precedent: "Hannover Messe, 2026" },
  { id: "RB-09", deck: 0, short: "Planners", title: "Path Planner Drafts", kind: "ALGORITHM", tension: false, x: 573, y: 145, v: [0.9, 0.05, 0.15, 0.05, 0.04], claim: "Early drafts of the Hybrid A* planner, kept for reference.", factors: [["Hybrid A* drafts", 0.6], ["ROS nodes", 0.4]], precedent: "Expirements", url: "https://github.com/sharathsrini/Expirements" },
  { id: "RB-10", deck: 0, short: "Safety Case", title: "Functional Safety Case", kind: "PIPELINE", tension: false, x: 176, y: 193, v: [0.8, 0.3, 0.05, 0.1, 0.04], claim: "An ISO 26262 safety case for a lane assistance feature, from hazard analysis to software requirements.", factors: [["Hazard analysis", 0.35], ["Safety concepts", 0.35], ["Software requirements", 0.3]], precedent: "Functional-Safety-", url: "https://github.com/sharathsrini/Functional-Safety-" },
  // Perception
  { id: "PC-01", deck: 1, short: "Lane Lines", title: "Lane Finding", kind: "ALGORITHM", tension: false, x: 130, y: 270, v: [0.36, 0.92, 0.18, 0.08, 0.04], claim: "Canny edges and Hough lines find both lane lines in every frame of the test videos.", factors: [["Edge detection", 0.35], ["Region of interest", 0.3], ["Line averaging", 0.35]], precedent: "Lane-Detection-Using-Computer-Vision", url: "https://github.com/sharathsrini/Lane-Detection-Using-Computer-Vision" },
  { id: "PC-02", deck: 1, short: "Find Cars", title: "Vehicle Detection", kind: "MODEL", tension: false, x: 339, y: 264, v: [0.34, 0.9, 0.56, 0.06, 0.04], claim: "HOG and colour features with a linear SVM, and a heat map that keeps real cars and drops one-off hits.", factors: [["HOG features", 0.4], ["Linear SVM", 0.3], ["Heat-map filtering", 0.3]], precedent: "Vehicle-Detection", url: "https://github.com/sharathsrini/Vehicle-Detection" },
  { id: "PC-03", deck: 1, short: "Road Signs", title: "Traffic Sign Classifier", kind: "MODEL", tension: false, x: 578, y: 268, v: [0.22, 0.88, 0.8, 0.06, 0.04], claim: "A multi-scale CNN that reads 43 kinds of German road sign with 97.7% test accuracy.", factors: [["Multi-scale CNN", 0.45], ["Contrast equalisation", 0.25], ["Augmenting rare signs", 0.3]], precedent: "Traffic-Sign-Classifier", url: "https://github.com/sharathsrini/Traffic-Sign-Classifier" },
  { id: "PC-04", deck: 1, short: "Road Pixels", title: "Road Segmentation on KITTI", kind: "MODEL", tension: false, x: 173, y: 318, v: [0.3, 0.9, 0.78, 0.08, 0.04], claim: "A fully convolutional network on VGG16 that labels every road pixel in a front-camera image.", factors: [["VGG16 encoder", 0.35], ["Skip connections", 0.35], ["Pixel-wise loss", 0.3]], precedent: "Semantic-Segmentation-for-Kitti-Dataset", url: "https://github.com/sharathsrini/Semantic-Segmentation-for-Kitti-Dataset" },
  { id: "PC-05", deck: 1, short: "Steer by CNN", title: "Behavioural Cloning", kind: "MODEL", tension: false, x: 382, y: 311, v: [0.6, 0.72, 0.82, 0.06, 0.04], claim: "A CNN that learned to steer by watching laps driven in a simulator, then drove the track itself.", factors: [["NVIDIA-style CNN", 0.4], ["Side-camera recovery data", 0.35], ["Simulator testing", 0.25]], precedent: "Behavioral-Clonning", url: "https://github.com/sharathsrini/Behavioral-Clonning" },
  { id: "PC-06", deck: 1, short: "Curved Lanes", title: "Advanced Lane Finding", kind: "ALGORITHM", tension: false, x: 631, y: 312, v: [0.35, 0.92, 0.2, 0.06, 0.04], claim: "Camera calibration, colour and gradient thresholds and a bird's-eye warp to fit curved lanes and measure their radius.", factors: [["Camera calibration", 0.3], ["Perspective warp", 0.35], ["Polynomial fit", 0.35]], precedent: "Advance-Lane-Detection", url: "https://github.com/sharathsrini/Advance-Lane-Detection" },
  { id: "PC-07", deck: 1, short: "City Scenes", title: "Semantic Segmentation for Roads", kind: "MODEL", tension: false, x: 120, y: 364, v: [0.28, 0.9, 0.8, 0.08, 0.04], claim: "Road segmentation with a fully convolutional network in TensorFlow for KITTI, and a multi-class Cityscapes version alongside.", factors: [["FCN in TensorFlow", 0.4], ["KITTI roads", 0.3], ["Cityscapes classes", 0.3]], precedent: "Semantic-Segmentation-for-Roads", url: "https://github.com/sharathsrini/Semantic-Segmentation-for-Roads" },
  { id: "PC-08", deck: 1, short: "Sensor Talk", title: "Sensors for Small Robots", kind: "RESEARCH", tension: false, x: 338, y: 359, v: [0.75, 0.7, 0.05, 0.05, 0.04], claim: "An Engineer's Day talk comparing lidar, radar, depth and stereo cameras, RTK GPS and flight controllers.", factors: [["Lidar and radar", 0.35], ["Depth and stereo cameras", 0.35], ["GPS and flight control", 0.3]], precedent: "Engineer-s-Day", url: "https://github.com/sharathsrini/Engineer-s-Day" },
  // Estimation and control
  { id: "EC-01", deck: 2, short: "Kalman", title: "Kalman Filter for Sensor Fusion", kind: "PLATFORM", tension: false, x: 115, y: 432, v: [0.76, 0.16, 0.42, 0.18, 0.04], claim: "An eight-chapter course and a tested Python package that fuse wheels, IMU and GPS, and know when they are lost.", factors: [["Wheels, IMU and GPS", 0.4], ["Refusing bad readings", 0.3], ["Honest confidence", 0.3]], precedent: "Kalman-Filter-for-Sensor-Fusion", url: "https://github.com/sharathsrini/Kalman-Filter-for-Sensor-Fusion" },
  { id: "EC-02", deck: 2, short: "EKF Fusion", title: "Extended Kalman Filter", kind: "ALGORITHM", tension: false, x: 341, y: 431, v: [0.8, 0.3, 0.26, 0.1, 0.04], claim: "An extended filter for lidar and radar, and a page that shows where its straight line stops matching radar's arc.", factors: [["Radar slopes", 0.4], ["Lidar update", 0.25], ["Honest confidence", 0.35]], precedent: "Extended-Kalman-Filter-for-Sensor-Fusion", url: "https://github.com/sharathsrini/Extended-Kalman-Filter-for-Sensor-Fusion", links: [["Extended-Kalman-Filter-for-Sensor-Fusion", "https://github.com/sharathsrini/Extended-Kalman-Filter-for-Sensor-Fusion"], ["Try it live", "https://sharathsrini.github.io/radar/"]] },
  { id: "EC-03", deck: 2, short: "Particles", title: "Particle Filter", kind: "ALGORITHM", tension: false, x: 590, y: 438, v: [0.88, 0.24, 0.24, 0.08, 0.04], claim: "A cloud of guesses that finds a truck after it was picked up and moved, next to a Kalman filter that cannot.", factors: [["Motion prediction", 0.3], ["Landmark matching", 0.4], ["Fresh guesses", 0.3]], precedent: "Particle-Filter", url: "https://github.com/sharathsrini/Particle-Filter", links: [["Particle-Filter", "https://github.com/sharathsrini/Particle-Filter"], ["Try it live", "https://sharathsrini.github.io/lost/"]] },
  { id: "EC-04", deck: 2, short: "PID Control", title: "PID Control", kind: "ALGORITHM", tension: false, x: 155, y: 481, v: [0.86, 0.08, 0.12, 0.06, 0.04], claim: "A PID controller with the parts real ones need, and three rounds in which you tune it yourself.", factors: [["Proportional", 0.35], ["Damping", 0.35], ["An integral that waits", 0.3]], precedent: "PID-Control", url: "https://github.com/sharathsrini/PID-Control", links: [["PID-Control", "https://github.com/sharathsrini/PID-Control"], ["Try it live", "https://sharathsrini.github.io/pid/"]] },
  { id: "EC-05", deck: 2, short: "Python EKF", title: "All About Filters", kind: "ALGORITHM", tension: false, x: 394, y: 476, v: [0.78, 0.12, 0.3, 0.12, 0.04], claim: "A Python EKF that fuses odometry with noisy position fixes and beats raw GPS.", factors: [["Motion model", 0.35], ["Noisy GPS fixes", 0.3], ["Covariance tuning", 0.35]], precedent: "All-About-Filters", url: "https://github.com/sharathsrini/All-About-Filters" },
  { id: "EC-06", deck: 2, short: "Radar Drone", title: "Radar-Inertial Drone Landing", kind: "RESEARCH", tension: false, x: 633, y: 482, v: [0.82, 0.4, 0.18, 0.06, 0.04], claim: "A drone that fuses radar with inertial sensors to take off and land without GPS.", factors: [["Radar ranging", 0.4], ["Inertial fusion", 0.4], ["Embedded C", 0.2]], precedent: "Research internship, Tomsk University" },
  { id: "EC-07", deck: 2, short: "GPS Frames", title: "GPS to Local Frames", kind: "ALGORITHM", tension: false, x: 106, y: 529, v: [0.8, 0.1, 0.1, 0.2, 0.04], claim: "GPS to local metres, and poses that refuse to be combined the wrong way round.", factors: [["GPS to local metres", 0.4], ["Named frames", 0.35], ["Rotation checks", 0.25]], precedent: "GPS_to_Local_Coordinates", url: "https://github.com/sharathsrini/GPS_to_Local_Coordinates", links: [["GPS_to_Local_Coordinates", "https://github.com/sharathsrini/GPS_to_Local_Coordinates"], ["Try it live", "https://sharathsrini.github.io/frames/"]] },
  { id: "EC-08", deck: 2, short: "Localisation", title: "Localisation Revision", kind: "RESEARCH", tension: false, x: 355, y: 522, v: [0.85, 0.3, 0.15, 0.05, 0.04], claim: "Revision questions on particle filters, GPS and RTK, and lidar localisation with landmarks, ICP and NDT.", factors: [["Particle filters", 0.35], ["GPS and RTK", 0.3], ["ICP and NDT", 0.35]], precedent: "Self-Driving-Car---Revision", url: "https://github.com/sharathsrini/Self-Driving-Car---Revision" },
  // Data and ML
  { id: "DM-03", deck: 3, short: "Forecasting", title: "Time Series Analysis", kind: "MODEL", tension: false, x: 107, y: 596, v: [0.02, 0.04, 0.84, 0.6, 0.04], claim: "Forecasts scored against a copy of last year, which is harder to beat than it looks.", factors: [["Lazy baseline", 0.35], ["Holt-Winters seasonality", 0.35], ["Honest ranges", 0.3]], precedent: "Time-Series-Analysis", url: "https://github.com/sharathsrini/Time-Series-Analysis", links: [["Time-Series-Analysis", "https://github.com/sharathsrini/Time-Series-Analysis"], ["Try it live", "https://sharathsrini.github.io/forecast/"]] },
  { id: "DM-04", deck: 3, short: "Cell Images", title: "Human Protein Atlas", kind: "MODEL", tension: false, x: 359, y: 601, v: [0.02, 0.7, 0.88, 0.12, 0.04], claim: "Multi-label classification of where proteins sit in cells, from four-channel microscope images.", factors: [["Transfer learning", 0.4], ["Multi-label output", 0.35], ["Four-channel input", 0.25]], precedent: "Human-Protein-Atlas", url: "https://github.com/sharathsrini/Human-Protein-Atlas" },
  { id: "DM-05", deck: 3, short: "PyTorch Lab", title: "PyTorch Projects", kind: "MODEL", tension: false, x: 575, y: 603, v: [0.02, 0.58, 0.86, 0.06, 0.04], claim: "From tensors and autograd to neural style transfer, kept as runnable notebooks.", factors: [["Autograd", 0.3], ["CNN classifier", 0.3], ["Style transfer", 0.4]], precedent: "Pytorch_Projects", url: "https://github.com/sharathsrini/Pytorch_Projects" },
  { id: "DM-06", deck: 3, short: "Tokenizer", title: "BPE Tokenizer from Scratch", kind: "ALGORITHM", tension: false, x: 158, y: 643, v: [0.02, 0.02, 0.85, 0.2, 0.3], claim: "Byte-pair encoding written from scratch, to see how language models split text into tokens.", factors: [["Merge rules", 0.4], ["Vocabulary building", 0.3], ["Encode and decode", 0.3]], precedent: "Learning exercise" },
  { id: "DM-07", deck: 3, short: "Hackathon", title: "Hackathon Job Counts", kind: "PIPELINE", tension: false, x: 406, y: 644, v: [0.02, 0.02, 0.3, 0.85, 0.04], claim: "A hackathon notebook that groups and counts jobs by product and month with pandas.", factors: [["pandas grouping", 0.4], ["Monthly counts", 0.3], ["Charts", 0.3]], precedent: "Hackathon", url: "https://github.com/sharathsrini/Hackathon" },
  { id: "DM-08", deck: 3, short: "Blockchain", title: "How Blockchains Work", kind: "RESEARCH", tension: false, x: 615, y: 650, v: [0.02, 0.02, 0.1, 0.6, 0.1], claim: "A slide deck on blocks, hashing, consensus and where blockchains are used.", factors: [["Blocks and hashing", 0.4], ["Consensus", 0.35], ["Where they are used", 0.25]], precedent: "BlockChain-Resources", url: "https://github.com/sharathsrini/BlockChain-Resources" },
  // Energy markets
  { id: "DM-01", deck: 5, short: "Data Checks", title: "Daily Market Data Checks", kind: "PIPELINE", tension: false, x: 128, y: 721, v: [0.04, 0.06, 0.78, 0.9, 0.36], claim: "Checks that read energy market data every day, flag values that look wrong and say why in plain words.", factors: [["Median and z-score rules", 0.4], ["Isolation forests", 0.3], ["Review app for analysts", 0.3]], precedent: "Infosys Strategic Technology Group · Snowflake" },
  { id: "DM-02", deck: 5, short: "Snowflake", title: "Oracle to Snowflake Migration", kind: "PIPELINE", tension: false, x: 336, y: 723, v: [0.02, 0.02, 0.24, 0.96, 0.12], claim: "A large reporting database moved from Oracle to Snowflake and dbt, with the reports checked line by line.", factors: [["SQL conversion", 0.4], ["dbt models", 0.35], ["Report reconciliation", 0.25]], precedent: "Infosys Strategic Technology Group" },
  { id: "EN-01", deck: 5, short: "Scenarios", title: "Portfolio Scenario Browser", kind: "APP", tension: false, x: 584, y: 717, v: [0.02, 0.04, 0.5, 0.9, 0.2], claim: "A Streamlit app on Snowflake for modelling an energy portfolio and comparing what-if scenarios side by side.", factors: [["Portfolio model", 0.4], ["Scenario inputs", 0.3], ["Streamlit views", 0.3]], precedent: "Infosys Strategic Technology Group · Snowflake" },
  { id: "EN-02", deck: 5, short: "PnL Agent", title: "PnL Adjustment Agent", kind: "PLATFORM", tension: false, x: 168, y: 765, v: [0.02, 0.02, 0.4, 0.85, 0.9], claim: "A Snowflake Cortex agent that helps analysts prepare and check manual profit-and-loss adjustments.", factors: [["Cortex agent", 0.4], ["Data checks", 0.35], ["Analyst review", 0.25]], precedent: "Infosys Strategic Technology Group · Snowflake Cortex" },
  { id: "EN-03", deck: 5, short: "Deal Files", title: "Deal-File Pipeline", kind: "PIPELINE", tension: false, x: 383, y: 770, v: [0.02, 0.02, 0.2, 0.95, 0.1], claim: "A pipeline on Azure DevOps and Snowflake that turns trading data into deal files.", factors: [["Azure DevOps pipelines", 0.35], ["Snowflake SQL", 0.4], ["File generation", 0.25]], precedent: "Infosys Strategic Technology Group" },
  { id: "EN-04", deck: 5, short: "EU Forwards", title: "European Forward Analytics", kind: "MODEL", tension: false, x: 635, y: 765, v: [0.02, 0.04, 0.75, 0.85, 0.1], claim: "Analysis of forward energy prices across several European markets.", factors: [["Forward curves", 0.4], ["Market comparison", 0.3], ["Statistical models", 0.3]], precedent: "Infosys Strategic Technology Group" },
  { id: "EN-05", deck: 5, short: "Market Sim", title: "Energy Market Simulator", kind: "MODEL", tension: false, x: 114, y: 809, v: [0.02, 0.02, 0.6, 0.5, 0.6], claim: "A Python market where coal, gas, hydro, wind and solar producers bid against each other, to see how prices form.", factors: [["Producer models", 0.4], ["Market clearing", 0.35], ["Price outcomes", 0.25]], precedent: "Built in Python" },
  // AI agents
  { id: "AG-01", deck: 4, short: "Invoices", title: "Agentic Invoice Auditor", kind: "PLATFORM", tension: false, x: 124, y: 883, v: [0.02, 0.3, 0.46, 0.56, 0.96], claim: "Agents that check invoices, and a public test of 300 made-up ones that shows what a checker misses.", factors: [["Multi-agent graph", 0.35], ["300-case test", 0.4], ["Human review step", 0.25]], precedent: "Agentic-Invoice-Auditor", url: "https://github.com/sharathsrini/Agentic-Invoice-Auditor", links: [["Agentic-Invoice-Auditor", "https://github.com/sharathsrini/Agentic-Invoice-Auditor"], ["Try it live", "https://sharathsrini.github.io/invoices/"]] },
  { id: "AG-02", deck: 4, short: "Temi + SAP", title: "Temi SAP Control", kind: "APP", tension: false, x: 352, y: 890, v: [0.72, 0.06, 0.06, 0.4, 0.66], claim: "SAP tells a service robot where to go. The app remembers what is done and carries on after a restart.", factors: [["SAP HANA OData", 0.3], ["Errand logic with tests", 0.4], ["temi navigation", 0.3]], precedent: "Temi-Sap-Control", url: "https://github.com/sharathsrini/Temi-Sap-Control", links: [["Temi-Sap-Control", "https://github.com/sharathsrini/Temi-Sap-Control"], ["Try it live", "https://sharathsrini.github.io/temi/"]] },
  { id: "AG-03", deck: 4, short: "SAP Agents", title: "Agents for Business Systems", kind: "PLATFORM", tension: false, x: 567, y: 886, v: [0.04, 0.06, 0.34, 0.62, 0.94], claim: "Agents that look things up in SAP, ServiceNow and company files, with a person approving anything that costs money.", factors: [["Tool use across systems", 0.4], ["Retrieval", 0.3], ["Approval steps", 0.3]], precedent: "Infosys Strategic Technology Group" },
  { id: "AG-04", deck: 4, short: "ROS Tuner", title: "Agents that Tune ROS 2", kind: "RESEARCH", tension: false, x: 175, y: 928, v: [0.84, 0.18, 0.4, 0.08, 0.86], claim: "Research on agents that adjust a robot's ROS 2 settings, submitted as a paper in 2026.", factors: [["Robot configuration", 0.4], ["Agent reasoning", 0.35], ["Evaluation in simulation", 0.25]], precedent: "Paper submitted, 2026" },
  { id: "AG-05", deck: 4, short: "Text to SQL", title: "Questions to SQL and Charts", kind: "APP", tension: false, x: 391, y: 934, v: [0.02, 0.04, 0.3, 0.84, 0.86], claim: "Plain questions turned into SQL and charts, built for an internal makeathon.", factors: [["Question to SQL", 0.45], ["Chart choice", 0.3], ["Answer checks", 0.25]], precedent: "Infosys STG Makeathon, 2025" },
  { id: "AG-06", deck: 4, short: "Futures AI", title: "Commodity Futures Agent", kind: "PLATFORM", tension: false, x: 618, y: 934, v: [0.02, 0.04, 0.5, 0.6, 0.9], claim: "A Gemini-powered agent that analyses commodity futures markets.", factors: [["Market data tools", 0.4], ["Gemini reasoning", 0.35], ["Written analysis", 0.25]], precedent: "Built with Gemini" },
  { id: "AG-07", deck: 4, short: "Azure Agents", title: "Azure AI Foundry Agents", kind: "PLATFORM", tension: false, x: 130, y: 974, v: [0.02, 0.1, 0.3, 0.4, 0.92], claim: "Agent demos on Azure AI Foundry for enterprise teams: tools, retrieval and hand-offs between agents.", factors: [["Agent Service tools", 0.4], ["Retrieval", 0.3], ["Hand-offs between agents", 0.3]], precedent: "Infosys internal initiative" },
  { id: "AG-08", deck: 4, short: "Stock Picks", title: "Indian Markets Agent", kind: "APP", tension: false, x: 339, y: 978, v: [0.02, 0.02, 0.55, 0.6, 0.9], claim: "A personal agent that follows Indian stock markets and writes weekly picks and a newsletter.", factors: [["Market data", 0.35], ["Screening rules", 0.35], ["Weekly newsletter", 0.3]], precedent: "Personal project" },
  { id: "AG-09", deck: 4, short: "Scala 3", title: "Scala 2 to 3 Migration", kind: "PIPELINE", tension: false, x: 579, y: 982, v: [0.02, 0.02, 0.2, 0.5, 0.6], claim: "Helped move a quant team's code from Scala 2 to 3, with GitHub Copilot demos to speed up the work.", factors: [["Code migration", 0.4], ["Copilot workflows", 0.35], ["Testing", 0.25]], precedent: "Infosys Strategic Technology Group" },
  // Apps
  { id: "AP-01", deck: 6, short: "Health App", title: "Personal Health App", kind: "APP", tension: false, x: 110, y: 1056, v: [0.05, 0.1, 0.3, 0.6, 0.2], claim: "An iOS app on HealthKit that brings my own health data into one place, built for personal use.", factors: [["HealthKit data", 0.45], ["Daily summaries", 0.3], ["iOS app", 0.25]], precedent: "Personal project, in progress" },
  { id: "AP-02", deck: 6, short: "iOS Apps", title: "iPhone Apps in Swift", kind: "APP", tension: false, x: 347, y: 1052, v: [0.02, 0.2, 0.05, 0.4, 0.04], claim: "Five iPhone apps: saved restaurants, a meme editor, a voice changer, Flickr photos by map pin, and a classmate map.", factors: [["Swift and UIKit", 0.4], ["Core Data", 0.3], ["Maps and networking", 0.3]], precedent: "Five repos", url: "https://github.com/sharathsrini/Food-Pin", links: [["Food-Pin", "https://github.com/sharathsrini/Food-Pin"], ["MeMe", "https://github.com/sharathsrini/MeMe"], ["Pitch-Perfect", "https://github.com/sharathsrini/Pitch-Perfect"], ["Virtual-Tourist", "https://github.com/sharathsrini/Virtual-Tourist"], ["I-m-Here", "https://github.com/sharathsrini/I-m-Here"]] },
];

const EDGES = [
  ["RB-04", "RB-01", "feeds", 0.82, "planning ideas behind the platform"],
  ["RB-05", "RB-01", "led to", 0.74, "first real car before real fleets"],
  ["RB-01", "RB-02", "grew into", 0.8, "same stack, farm vehicles"],
  ["RB-01", "RB-03", "grew into", 0.72, "rebuilt on ROS 2"],
  ["RB-03", "AG-04", "tested by", 0.78, "agents tune the rover"],
  ["RB-02", "PC-02", "uses", 0.6, "camera model sorts the crop"],
  ["PC-01", "RB-05", "feeds", 0.62, "lanes and lights on the car"],
  ["PC-02", "PC-04", "shares", 0.58, "from boxes to pixels"],
  ["PC-03", "PC-05", "shares", 0.66, "CNN training habits"],
  ["PC-03", "RB-05", "feeds", 0.7, "traffic light classifier"],
  ["PC-04", "DM-04", "shares", 0.55, "pixel-level labelling"],
  ["PC-05", "EC-04", "contrasts", 0.5, "learned versus hand-tuned steering"],
  ["EC-01", "EC-02", "extends", 0.88, "same maths, lidar and radar"],
  ["EC-02", "EC-03", "contrasts", 0.7, "Gaussian versus samples"],
  ["EC-01", "EC-05", "extends", 0.72, "same loop, Python EKF"],
  ["EC-03", "RB-01", "feeds", 0.84, "localisation on real sites"],
  ["EC-04", "RB-01", "feeds", 0.76, "smooth steering"],
  ["EC-06", "EC-01", "led to", 0.6, "first fusion problem"],
  ["EC-02", "RB-04", "feeds", 0.52, "state for the planner"],
  ["DM-03", "DM-01", "feeds", 0.74, "forecasts as a baseline"],
  ["DM-02", "DM-01", "enables", 0.82, "clean data in Snowflake"],
  ["DM-01", "AG-03", "feeds", 0.62, "flags explained by agents"],
  ["DM-05", "DM-04", "shares", 0.6, "deep learning practice"],
  ["DM-02", "AG-05", "enables", 0.7, "questions over the warehouse"],
  ["AG-01", "AG-03", "grew into", 0.84, "same agent pattern at work"],
  ["AG-02", "RB-01", "connects", 0.66, "business system to robot"],
  ["AG-03", "AG-02", "shares", 0.64, "SAP as a tool"],
  ["AG-05", "AG-03", "feeds", 0.6, "data questions in agents"],
  ["AG-04", "AG-01", "shares", 0.58, "agent graphs"],
  ["DM-04", "PC-03", "shares", 0.5, "transfer learning"],
  ["RB-03", "RB-06", "grew into", 0.78, "rover to humanoids"],
  ["RB-06", "RB-07", "feeds", 0.7, "simulation for policy tests"],
  ["RB-08", "RB-06", "shows", 0.6, "robots and their simulation copies"],
  ["RB-09", "RB-04", "led to", 0.74, "drafts before the final planner"],
  ["RB-10", "PC-01", "shares", 0.5, "safety case for lane assist"],
  ["PC-01", "PC-06", "extends", 0.82, "straight to curved lanes"],
  ["PC-04", "PC-07", "extends", 0.78, "roads to whole street scenes"],
  ["PC-08", "RB-03", "feeds", 0.55, "picking sensors for a robot"],
  ["EC-07", "RB-01", "feeds", 0.6, "GPS waypoints for vehicles"],
  ["EC-08", "EC-03", "shares", 0.66, "localisation methods"],
  ["DM-06", "DM-05", "shares", 0.5, "model internals"],
  ["DM-07", "DM-03", "shares", 0.45, "time-based counts"],
  ["DM-08", "DM-07", "shares", 0.35, "data basics"],
  ["EN-01", "DM-01", "shares", 0.7, "same Snowflake data"],
  ["EN-02", "DM-01", "feeds", 0.72, "fixes for flagged values"],
  ["EN-02", "AG-03", "shares", 0.66, "same agent pattern"],
  ["EN-03", "DM-02", "shares", 0.68, "Snowflake pipelines"],
  ["EN-04", "DM-03", "shares", 0.6, "forecasting methods"],
  ["EN-05", "EN-01", "feeds", 0.55, "prices for scenarios"],
  ["AG-06", "EN-04", "shares", 0.58, "market analysis"],
  ["AG-07", "AG-03", "shares", 0.7, "enterprise agents"],
  ["AG-08", "AG-06", "shares", 0.66, "market agents"],
  ["AG-09", "AG-07", "shares", 0.5, "AI tools for developers"],
  ["AP-02", "AP-01", "led to", 0.6, "iOS skills"],
  ["AP-02", "AG-02", "shares", 0.45, "mobile apps"],
];

function layoutForNarrow() {
  const cols = [112, 328];
  const ROW = 46;
  const HEAD = 28;
  let y = 28;
  const bands = [...DOMAINS].sort((a, b) => a.y - b.y);
  for (const d of bands) {
    d.x = 120;
    d.y = y;
    y += HEAD;
    const members = RAW_NODES.filter((n) => n.deck === d.deck);
    members.forEach((n, k) => {
      const r = Math.floor(k / 2);
      const c = k % 2;
      n.x = Math.round(cols[c] + 10 * Math.sin(k * 2.3 + d.deck * 1.7));
      n.y = Math.round(y + r * ROW + 3 * Math.cos(k * 1.9 + d.deck));
    });
    y += Math.ceil(members.length / 2) * ROW;
  }
  return y + 6;
}

export const WORLD_H = IS_NARROW ? layoutForNarrow() : 1104;

export function createGraphData() {
  const nodes = RAW_NODES.map((raw) => ({
    ...raw,
    homeX: raw.x,
    homeY: raw.y,
    customX: raw.x,
    customY: raw.y,
    att: 0,
    detail: 0,
    surge: 0,
    sx: 0,
    sy: 0,
    curW: 104,
    curH: 24,
    inited: false,
  }));

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const inDeg = new Map(nodes.map((n) => [n.id, 0]));
  const outDeg = new Map(nodes.map((n) => [n.id, 0]));
  const neighbors = new Map(nodes.map((n) => [n.id, new Set()]));
  const adjList = new Map(nodes.map((n) => [n.id, []]));

  for (const [a, b] of EDGES) {
    outDeg.set(a, outDeg.get(a) + 1);
    inDeg.set(b, inDeg.get(b) + 1);
    neighbors.get(a).add(b);
    neighbors.get(b).add(a);
    adjList.get(a).push(b);
    adjList.get(b).push(a);
  }

  let maxDeg = 1;
  for (const n of nodes) maxDeg = Math.max(maxDeg, inDeg.get(n.id) + outDeg.get(n.id));

  for (const n of nodes) {
    const deg = inDeg.get(n.id) + outDeg.get(n.id);
    const normV = Math.hypot(...n.v);
    n.sigma = Math.min(0.99, 0.36 + 0.56 * (deg / maxDeg) + (n.kind === "SYNTHESIS" ? 0.06 : 0));
    n.domIdx = n.v.indexOf(Math.max(...n.v));
    const ranked = n.v.map((val, idx) => ({ val: val / normV, idx })).sort((a, b) => b.val - a.val);
    n.basisEq = `${ranked[0].val.toFixed(2)}${BASIS[ranked[0].idx].sym} + ${ranked[1].val.toFixed(2)}${BASIS[ranked[1].idx].sym}`;
  }

  const edgeCosines = EDGES.map(([a, b]) => cosineSim(nodeMap.get(a).v, nodeMap.get(b).v));

  return { nodes, edges: EDGES, domains: DOMAINS, nodeMap, inDeg, outDeg, neighbors, adjList, edgeCosines };
}

export function cosineSim(va, vb) {
  let dot = 0;
  let ma = 0;
  let mb = 0;
  for (let i = 0; i < va.length; i++) {
    dot += va[i] * vb[i];
    ma += va[i] * va[i];
    mb += vb[i] * vb[i];
  }
  return dot / Math.max(1e-6, Math.sqrt(ma * mb));
}
