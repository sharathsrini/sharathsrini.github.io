// =========================================================================
// Project map content: Sharath Srinivasan's work as 26 linked cards.
// Data model and glyphs from Helios by Sun Chuánqí (MIT licence, see LICENSE).
// =========================================================================

export const WORLD_W = 480;
export const WORLD_H = 780;

export const LAYOUTS = ["constellation", "sunburst", "grid", "spectra"];
export const LAYOUT_NAMES = {
  constellation: "STELLAR",
  sunburst: "ORBIT",
  grid: "MATRIX",
  spectra: "SPECTRA",
};

export const TOUR_PATH = ["EC-01", "EC-03", "PC-01", "RB-04", "RB-01", "RB-03", "AG-04", "AG-01", "DM-01"];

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
  { id: "D1", deck: 0, label: "Robots", short: "Robots and vehicles", x: 145, y: 34 },
  { id: "D2", deck: 1, label: "Perception", short: "Seeing the road", x: 365, y: 128 },
  { id: "D3", deck: 2, label: "Estimation", short: "Estimation and control", x: 235, y: 312 },
  { id: "D4", deck: 3, label: "Data and ML", short: "Data and machine learning", x: 132, y: 522 },
  { id: "D5", deck: 4, label: "Agents", short: "AI agents", x: 346, y: 626 },
];

const GH = "https://github.com/sharathsrini/";

const RAW_NODES = [
  // Robots and vehicles
  {
    id: "RB-01", deck: 0, short: "AV Platform", title: "Autonomous Vehicle Platform", kind: "PLATFORM", tension: false,
    x: 134, y: 78, v: [0.96, 0.42, 0.3, 0.22, 0.1],
    claim: "One autonomy stack that made tow trucks, forklifts, golf carts and warehouse robots drive themselves on real sites.",
    factors: [["Laser-scan localisation", 0.4], ["Route planning and steering", 0.35], ["Fleet management link", 0.25]],
    precedent: "Infosys, 2017 to 2023 · Award for Excellence",
  },
  {
    id: "RB-02", deck: 0, short: "5G Farm Robots", title: "Field Robots over Private 5G", kind: "RESEARCH", tension: false,
    x: 64, y: 146, v: [0.9, 0.62, 0.42, 0.2, 0.12],
    claim: "Two potato harvesters and a supply vehicle that swap crates in a test field, with a camera that sorts the crop.",
    factors: [["Multi-master ROS over 5G", 0.45], ["Vehicle coordination", 0.3], ["Crop-sorting camera model", 0.25]],
    precedent: "Infosys, 2022 to 2023",
  },
  {
    id: "RB-03", deck: 0, short: "ROS 2 Rover", title: "Research Rover on ROS 2", kind: "RESEARCH", tension: false,
    x: 196, y: 158, v: [0.94, 0.5, 0.46, 0.1, 0.5],
    claim: "A rover built from scratch on ROS 2 and Jetson, tried in Isaac Sim first, that takes spoken instructions.",
    factors: [["Mapping and localisation", 0.4], ["Simulation first in Isaac Sim", 0.35], ["Voice instructions", 0.25]],
    precedent: "Infosys Strategic Technology Group, 2025 to 2026",
  },
  {
    id: "RB-04", deck: 0, short: "Hybrid A*", title: "Hybrid A* Path Planner", kind: "ALGORITHM", tension: false,
    x: 92, y: 224, v: [0.92, 0.12, 0.2, 0.08, 0.06],
    claim: "Drivable paths for a car-like robot around walls, checked against its full footprint on every push.",
    factors: [["Search over heading and position", 0.45], ["Bicycle-model motion", 0.3], ["Footprint collision check", 0.25]],
    precedent: "Path-Planning-For-Autonomous-Vehicles", url: GH + "Path-Planning-For-Autonomous-Vehicles",
  },
  {
    id: "RB-05", deck: 0, short: "ROS Capstone", title: "Capstone: ROS on a Real Car", kind: "PLATFORM", tension: false,
    x: 244, y: 72, v: [0.88, 0.6, 0.38, 0.06, 0.08],
    claim: "With team Auto.io: waypoint following, traffic light detection and drive-by-wire, as ROS nodes on a real car.",
    factors: [["Waypoint following", 0.35], ["Traffic light classifier", 0.35], ["Drive-by-wire control", 0.3]],
    precedent: "Capstone-Project", url: GH + "Capstone-Project",
  },
  // Perception
  {
    id: "PC-01", deck: 1, short: "Lane Finding", title: "Lane Finding", kind: "ALGORITHM", tension: false,
    x: 374, y: 76, v: [0.36, 0.92, 0.18, 0.08, 0.04],
    claim: "Canny edges and Hough lines find both lane lines in every frame of the test videos.",
    factors: [["Edge detection", 0.35], ["Region of interest", 0.3], ["Line averaging", 0.35]],
    precedent: "Lane-Detection-Using-Computer-Vision", url: GH + "Lane-Detection-Using-Computer-Vision",
  },
  {
    id: "PC-02", deck: 1, short: "Car Detection", title: "Vehicle Detection", kind: "MODEL", tension: false,
    x: 336, y: 174, v: [0.34, 0.9, 0.56, 0.06, 0.04],
    claim: "HOG and colour features with a linear SVM, and a heat map that keeps real cars and drops one-off hits.",
    factors: [["HOG features", 0.4], ["Linear SVM", 0.3], ["Heat-map filtering", 0.3]],
    precedent: "Vehicle-Detection", url: GH + "Vehicle-Detection",
  },
  {
    id: "PC-03", deck: 1, short: "Road Signs", title: "Traffic Sign Classifier", kind: "MODEL", tension: false,
    x: 422, y: 236, v: [0.22, 0.88, 0.8, 0.06, 0.04],
    claim: "A multi-scale CNN that reads 43 kinds of German road sign with 97.7% test accuracy.",
    factors: [["Multi-scale CNN", 0.45], ["Contrast equalisation", 0.25], ["Augmenting rare signs", 0.3]],
    precedent: "Traffic-Sign-Classifier", url: GH + "Traffic-Sign-Classifier",
  },
  {
    id: "PC-04", deck: 1, short: "Road Pixels", title: "Road Segmentation on KITTI", kind: "MODEL", tension: false,
    x: 312, y: 258, v: [0.3, 0.9, 0.78, 0.08, 0.04],
    claim: "A fully convolutional network on VGG16 that labels every road pixel in a front-camera image.",
    factors: [["VGG16 encoder", 0.35], ["Skip connections", 0.35], ["Pixel-wise loss", 0.3]],
    precedent: "Semantic-Segmentation-for-Kitti-Dataset", url: GH + "Semantic-Segmentation-for-Kitti-Dataset",
  },
  {
    id: "PC-05", deck: 1, short: "Learn to Steer", title: "Behavioural Cloning", kind: "MODEL", tension: false,
    x: 406, y: 326, v: [0.6, 0.72, 0.82, 0.06, 0.04],
    claim: "A CNN that learned to steer by watching laps driven in a simulator, then drove the track itself.",
    factors: [["NVIDIA-style CNN", 0.4], ["Side-camera recovery data", 0.35], ["Simulator testing", 0.25]],
    precedent: "Behavioral-Clonning", url: GH + "Behavioral-Clonning",
  },
  // Estimation and control
  {
    id: "EC-01", deck: 2, short: "Kalman Course", title: "Kalman Filter for Sensor Fusion", kind: "PLATFORM", tension: false,
    x: 78, y: 314, v: [0.76, 0.16, 0.42, 0.18, 0.04],
    claim: "Predict, measure, correct: notebooks from 1D intuition to IMU plus GPS fusion. 156 stars.",
    factors: [["1D Gaussian intuition", 0.3], ["2D tracking", 0.35], ["IMU plus GPS fusion", 0.35]],
    precedent: "Kalman-Filter-for-Sensor-Fusion", url: GH + "Kalman-Filter-for-Sensor-Fusion",
  },
  {
    id: "EC-02", deck: 2, short: "EKF Fusion", title: "Extended Kalman Filter", kind: "ALGORITHM", tension: false,
    x: 204, y: 356, v: [0.8, 0.3, 0.26, 0.1, 0.04],
    claim: "Lidar and radar fused in C++ to track a moving object, every error under its target.",
    factors: [["Radar Jacobian", 0.35], ["Lidar update", 0.3], ["Error against ground truth", 0.35]],
    precedent: "Extended-Kalman-Filter-for-Sensor-Fusion", url: GH + "Extended-Kalman-Filter-for-Sensor-Fusion",
  },
  {
    id: "EC-03", deck: 2, short: "Particle Filter", title: "Particle Filter", kind: "ALGORITHM", tension: false,
    x: 112, y: 408, v: [0.88, 0.24, 0.24, 0.08, 0.04],
    claim: "A cloud of weighted guesses that localises a car on a landmark map within a metre.",
    factors: [["Motion prediction", 0.3], ["Landmark matching", 0.4], ["Resampling", 0.3]],
    precedent: "Particle-Filter", url: GH + "Particle-Filter",
  },
  {
    id: "EC-04", deck: 2, short: "PID Steering", title: "PID Control", kind: "ALGORITHM", tension: false,
    x: 298, y: 398, v: [0.86, 0.08, 0.12, 0.06, 0.04],
    claim: "Two PID loops that steer a car round a track and hold its speed, tuned by hand term by term.",
    factors: [["Proportional", 0.4], ["Derivative damping", 0.4], ["Small integral", 0.2]],
    precedent: "PID-Control", url: GH + "PID-Control",
  },
  {
    id: "EC-05", deck: 2, short: "EKF Playground", title: "All About Filters", kind: "ALGORITHM", tension: false,
    x: 388, y: 454, v: [0.78, 0.12, 0.3, 0.12, 0.04],
    claim: "A Python EKF that fuses odometry with noisy position fixes and beats raw GPS.",
    factors: [["Motion model", 0.35], ["Noisy GPS fixes", 0.3], ["Covariance tuning", 0.35]],
    precedent: "All-About-Filters", url: GH + "All-About-Filters",
  },
  {
    id: "EC-06", deck: 2, short: "Radar Drone", title: "Radar-Inertial Drone Landing", kind: "RESEARCH", tension: false,
    x: 72, y: 482, v: [0.82, 0.4, 0.18, 0.06, 0.04],
    claim: "A drone that fuses radar with inertial sensors to take off and land without GPS.",
    factors: [["Radar ranging", 0.4], ["Inertial fusion", 0.4], ["Embedded C", 0.2]],
    precedent: "Research internship, Tomsk University",
  },
  // Data and machine learning
  {
    id: "DM-01", deck: 3, short: "Market Checks", title: "Daily Market Data Checks", kind: "PIPELINE", tension: false,
    x: 198, y: 478, v: [0.04, 0.06, 0.78, 0.9, 0.36],
    claim: "Checks that read energy market data every day, flag values that look wrong and say why in plain words.",
    factors: [["Median and z-score rules", 0.4], ["Isolation forests", 0.3], ["Review app for analysts", 0.3]],
    precedent: "Infosys Strategic Technology Group · Snowflake",
  },
  {
    id: "DM-02", deck: 3, short: "Warehouse Move", title: "Oracle to Snowflake Migration", kind: "PIPELINE", tension: false,
    x: 278, y: 536, v: [0.02, 0.02, 0.24, 0.96, 0.12],
    claim: "A large reporting database moved from Oracle to Snowflake and dbt, with the reports checked line by line.",
    factors: [["SQL conversion", 0.4], ["dbt models", 0.35], ["Report reconciliation", 0.25]],
    precedent: "Infosys Strategic Technology Group",
  },
  {
    id: "DM-03", deck: 3, short: "Forecasting", title: "Time Series Analysis", kind: "MODEL", tension: false,
    x: 148, y: 574, v: [0.02, 0.04, 0.84, 0.6, 0.04],
    claim: "From a naive guess to SARIMAX on daily ridership, each model scored on held-out months.",
    factors: [["Smoothing models", 0.3], ["Holt-Winters seasonality", 0.3], ["SARIMAX", 0.4]],
    precedent: "Time-Series-Analysis", url: GH + "Time-Series-Analysis",
  },
  {
    id: "DM-04", deck: 3, short: "Protein Atlas", title: "Human Protein Atlas", kind: "MODEL", tension: false,
    x: 74, y: 636, v: [0.02, 0.7, 0.88, 0.12, 0.04],
    claim: "Multi-label classification of where proteins sit in cells, from four-channel microscope images.",
    factors: [["Transfer learning", 0.4], ["Multi-label output", 0.35], ["Four-channel input", 0.25]],
    precedent: "Human-Protein-Atlas", url: GH + "Human-Protein-Atlas",
  },
  {
    id: "DM-05", deck: 3, short: "PyTorch Lab", title: "PyTorch Projects", kind: "MODEL", tension: false,
    x: 196, y: 666, v: [0.02, 0.58, 0.86, 0.06, 0.04],
    claim: "From tensors and autograd to neural style transfer, kept as runnable notebooks.",
    factors: [["Autograd", 0.3], ["CNN classifier", 0.3], ["Style transfer", 0.4]],
    precedent: "Pytorch_Projects", url: GH + "Pytorch_Projects",
  },
  // AI agents
  {
    id: "AG-01", deck: 4, short: "Invoice Agents", title: "Agentic Invoice Auditor", kind: "PLATFORM", tension: false,
    x: 406, y: 552, v: [0.02, 0.3, 0.46, 0.56, 0.96],
    claim: "LangGraph agents that read, translate and check invoices against an ERP, and hand doubtful ones to a person.",
    factors: [["Multi-agent graph", 0.4], ["Retrieval over invoices", 0.3], ["Human review step", 0.3]],
    precedent: "Agentic-Invoice-Auditor", url: GH + "Agentic-Invoice-Auditor",
  },
  {
    id: "AG-02", deck: 4, short: "Temi + SAP", title: "Temi SAP Control", kind: "APP", tension: false,
    x: 332, y: 604, v: [0.72, 0.06, 0.06, 0.4, 0.66],
    claim: "SAP tells a service robot where to go; an Android app drives it there and speaks its progress.",
    factors: [["SAP HANA OData", 0.35], ["Temi navigation", 0.4], ["Speech status", 0.25]],
    precedent: "Temi-Sap-Control", url: GH + "Temi-Sap-Control",
  },
  {
    id: "AG-03", deck: 4, short: "Business Agents", title: "Agents for Business Systems", kind: "PLATFORM", tension: false,
    x: 414, y: 666, v: [0.04, 0.06, 0.34, 0.62, 0.94],
    claim: "Agents that look things up in SAP, ServiceNow and company files, with a person approving anything that costs money.",
    factors: [["Tool use across systems", 0.4], ["Retrieval", 0.3], ["Approval steps", 0.3]],
    precedent: "Infosys Strategic Technology Group",
  },
  {
    id: "AG-04", deck: 4, short: "ROS 2 Tuning", title: "Agents that Tune ROS 2", kind: "RESEARCH", tension: false,
    x: 312, y: 696, v: [0.84, 0.18, 0.4, 0.08, 0.86],
    claim: "Research on agents that adjust a robot's ROS 2 settings, submitted as a paper in 2026.",
    factors: [["Robot configuration", 0.4], ["Agent reasoning", 0.35], ["Evaluation in simulation", 0.25]],
    precedent: "Paper submitted, 2026",
  },
  {
    id: "AG-05", deck: 4, short: "Ask in English", title: "Questions to SQL and Charts", kind: "APP", tension: false,
    x: 236, y: 742, v: [0.02, 0.04, 0.3, 0.84, 0.86],
    claim: "Plain questions turned into SQL and charts, built for an internal makeathon.",
    factors: [["Question to SQL", 0.45], ["Chart choice", 0.3], ["Answer checks", 0.25]],
    precedent: "Infosys STG Makeathon, 2025",
  },
];

const EDGES = [
  ["RB-04", "RB-01", "feeds", +0.82, "planning ideas behind the platform"],
  ["RB-05", "RB-01", "led to", +0.74, "first real car before real fleets"],
  ["RB-01", "RB-02", "grew into", +0.8, "same stack, farm vehicles"],
  ["RB-01", "RB-03", "grew into", +0.72, "rebuilt on ROS 2"],
  ["RB-03", "AG-04", "tested by", +0.78, "agents tune the rover"],
  ["RB-02", "PC-02", "uses", +0.6, "camera model sorts the crop"],
  ["PC-01", "RB-05", "feeds", +0.62, "lanes and lights on the car"],
  ["PC-02", "PC-04", "shares", +0.58, "from boxes to pixels"],
  ["PC-03", "PC-05", "shares", +0.66, "CNN training habits"],
  ["PC-03", "RB-05", "feeds", +0.7, "traffic light classifier"],
  ["PC-04", "DM-04", "shares", +0.55, "pixel-level labelling"],
  ["PC-05", "EC-04", "contrasts", +0.5, "learned versus hand-tuned steering"],
  ["EC-01", "EC-02", "extends", +0.88, "linear to nonlinear"],
  ["EC-02", "EC-03", "contrasts", +0.7, "Gaussian versus samples"],
  ["EC-01", "EC-05", "extends", +0.72, "same loop, Python EKF"],
  ["EC-03", "RB-01", "feeds", +0.84, "localisation on real sites"],
  ["EC-04", "RB-01", "feeds", +0.76, "smooth steering"],
  ["EC-06", "EC-01", "led to", +0.6, "first fusion problem"],
  ["EC-02", "RB-04", "feeds", +0.52, "state for the planner"],
  ["DM-03", "DM-01", "feeds", +0.74, "forecasts as a baseline"],
  ["DM-02", "DM-01", "enables", +0.82, "clean data in Snowflake"],
  ["DM-01", "AG-03", "feeds", +0.62, "flags explained by agents"],
  ["DM-05", "DM-04", "shares", +0.6, "deep learning practice"],
  ["DM-02", "AG-05", "enables", +0.7, "questions over the warehouse"],
  ["AG-01", "AG-03", "grew into", +0.84, "same agent pattern at work"],
  ["AG-02", "RB-01", "connects", +0.66, "business system to robot"],
  ["AG-03", "AG-02", "shares", +0.64, "SAP as a tool"],
  ["AG-05", "AG-03", "feeds", +0.6, "data questions in agents"],
  ["AG-04", "AG-01", "shares", +0.58, "agent graphs"],
  ["DM-04", "PC-03", "shares", +0.5, "transfer learning"],
];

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
    curH: 26,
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
