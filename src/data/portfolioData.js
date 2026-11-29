/**
 * Portfolio Data Configuration for Naveen
 * Theme: Dark Editorial & Crimson Aesthetic
 * Focus: Robotics, Computer Vision, AI/ML, and Stock Market / Quantitative Analytics
 */

export const personalInfo = {
  name: "Naveen",
  heroDisplayWordmark: "PORTFOLIO",
  greeting: "Hello, I'm",
  role: "Robotics & Computer Vision Developer",
  tagline: "Building at the intersection of Robotics × AI × Computer Vision",
  bio: "College student driven by implementation-first engineering. Building practical hardware-software systems with ESP32 & Arduino, designing real-time vision pipelines with OpenCV, and developing data-driven trade journal & market analytics.",
  availability: "AVAILABLE FOR PROJECTS & INTERNSHIPS",
  location: "INDIA",
  socials: {
    github: "https://github.com/Naveen7075678?tab=repositories",
    githubUsername: "Naveen7075678",
    linkedin: "https://www.linkedin.com/in/naveen-parjapat-60a956377",
    email: "prjapatnaveen37@gmail.com",
  },
  metrics: [
    { value: "05+", label: "PRACTICAL PROJECTS BUILT" },
    { value: "04", label: "CORE DOMAINS EXPLORED" },
    { value: "100%", label: "HANDS-ON & HARDWARE TESTED" }
  ]
};

export const selectedProjects = [
  {
    index: "01",
    id: "trade-diary",
    title: "TRADE DIARY",
    category: "FINANCIAL MARKETS & ANALYTICS",
    badge: "FINANCE & DATA",
    status: "Completed",
    shortDesc: "A dedicated trading journal and performance analytics system to log trades, calculate risk-to-reward ratios, track execution psychology, and analyze price action patterns.",
    fullDesc: "Built out of a deep curiosity for stock market mechanics and quantitative strategies. Trade Diary serves as a structured trade log and analytical dashboard designed to record entries, exits, stop losses, position sizing, and risk-to-reward parameters. It helps review trades systematically, track statistical win rates, and eliminate psychological biases through data-backed market analysis.",
    highlights: [
      "Trade logging with entry, target, stop-loss, and risk-reward calculation",
      "Analysis of price action setups and support/resistance zones",
      "Win-rate, drawdown, and risk management evaluation",
      "Clean quantitative tracking to improve trading discipline"
    ],
    tech: ["Python", "Financial Markets", "Technical Analysis", "Risk Management", "Data Analytics"],
    github: "https://github.com/Naveen7075678?tab=repositories",
    visualType: "chart",
  },
  {
    index: "02",
    id: "obstacle-bot-esp32",
    title: "OBSTACLE AVOIDING & PHONE-CONTROLLED BOT",
    category: "ROBOTICS & EMBEDDED SYSTEMS",
    badge: "HARDWARE & ROBOTICS",
    status: "Completed",
    shortDesc: "A two-stage robotics project that began as an autonomous ultrasonic obstacle-avoiding bot, later upgraded into a phone-controlled rover powered by an ESP32 microcontroller.",
    fullDesc: "Demonstrates iterative physical engineering. Originally engineered with an ultrasonic distance sensor on an Arduino platform paired with an L298N motor driver, scanning paths to navigate around barriers. Upgraded with an ESP32 microcontroller to add WiFi/Bluetooth wireless connectivity, enabling seamless real-time mobile app and web-based teleoperation.",
    highlights: [
      "Ultrasonic ping-echo time-of-flight distance calculation",
      "Threshold-based collision avoidance state machine",
      "ESP32 wireless telemetry and phone teleoperation interface",
      "PWM-based motor speed control and directional switching",
      "Power management and dual-supply chassis wiring"
    ],
    tech: ["ESP32", "Arduino C++", "Ultrasonic Sensor", "L298N Driver", "DC Motors", "WiFi/BLE"],
    github: "https://github.com/Naveen7075678?tab=repositories",
    visualType: "robot",
  },
  {
    index: "03",
    id: "color-object-detection",
    title: "REAL-TIME COLOR OBJECT DETECTION & TRACKING",
    category: "COMPUTER VISION",
    badge: "COMPUTER VISION",
    status: "Completed",
    shortDesc: "Real-time OpenCV computer vision pipeline isolating and tracking colored objects dynamically from a live webcam feed using HSV thresholding and contour moments.",
    fullDesc: "Designed to handle changing ambient lighting conditions by translating frames into the HSV (Hue, Saturation, Value) color space. Uses inRange binary masking, morphological erosions/dilations to filter camera sensor noise, and extracts spatial centroids via image moments to draw real-time tracking bounding boxes and trajectory trails at 30+ FPS.",
    highlights: [
      "BGR to HSV transformation for lighting invariance",
      "Dual-boundary mask generation with cv2.inRange",
      "Morphological opening/closing for salt-and-pepper noise cleanup",
      "Contour extraction, hierarchy filtering, and minimum enclosing circle",
      "Centroid calculation via spatial moments (M10/M00, M01/M00)"
    ],
    tech: ["Python", "OpenCV", "HSV Color Space", "Contour Detection", "Morphology", "Centroids"],
    github: "https://github.com/Naveen7075678?tab=repositories",
    visualType: "vision",
  },
  {
    index: "04",
    id: "brightness-control-opencv",
    title: "GESTURE-BASED SCREEN BRIGHTNESS CONTROL",
    category: "VISION & SYSTEM AUTOMATION",
    badge: "HUMAN-COMPUTER INTERFACE",
    status: "Completed",
    shortDesc: "A touchless computer vision utility tracking webcam visual coordinates in real time to adjust monitor brightness levels without touching the keyboard.",
    fullDesc: "Bridges computer vision algorithms directly with operating system display APIs. Captures webcam video, computes Euclidean distance between designated visual target points, applies linear interpolation (numpy.interp) to scale coordinates into screen brightness percentages, and uses smoothing filters to prevent visual flicker.",
    highlights: [
      "Video frame capture and real-time landmark tracking",
      "Euclidean distance calculation between spatial target points",
      "Linear interpolation mapping pixel distance to 0–100% brightness",
      "Anti-flicker smoothing thresholds and debounce logic"
    ],
    tech: ["Python", "OpenCV", "Screen Brightness API", "Euclidean Geometry", "Linear Interpolation"],
    github: "https://github.com/Naveen7075678?tab=repositories",
    visualType: "brightness",
  },
  {
    index: "05",
    id: "aruco-marker-detection",
    title: "ARUCO MARKER DETECTION & POSE ESTIMATION",
    category: "ROBOTICS & SPATIAL PERCEPTION",
    badge: "IN PROGRESS",
    status: "In Progress",
    shortDesc: "Detecting synthetic ArUco fiducial markers in real time through webcam video feeds, decoding marker IDs and computing camera coordinate pose for robotic localization.",
    fullDesc: "Currently developing a robust ArUco detection pipeline utilizing OpenCV's ArUco module. Reads camera frames, detects predefined synthetic square markers, decodes marker IDs against standard dictionaries (DICT_4X4, DICT_6X6), and estimates 3D rotation and translation vectors to determine spatial pose for robotic navigation and docking.",
    highlights: [
      "ArUco dictionary loading and synthetic marker detection",
      "Sub-pixel corner refinement for precision tracking",
      "Camera intrinsic matrix calibration concepts",
      "Calculating rotation (rvec) and translation (tvec) vectors for 3D orientation"
    ],
    tech: ["Python", "OpenCV (cv2.aruco)", "Fiducial Markers", "Pose Estimation", "Camera Matrix"],
    github: "https://github.com/Naveen7075678?tab=repositories",
    visualType: "aruco",
  }
];

export const educationData = [
  {
    degree: "UNDERGRADUATE DEGREE IN ENGINEERING",
    institution: "Engineering College / University",
    period: "CURRENT",
    desc: "Foundational computer science, programming paradigms, and embedded computing systems."
  },
  {
    degree: "CORE DATA STRUCTURES & ALGORITHMIC PRACTICE",
    institution: "Self-Driven Implementations",
    period: "ONGOING",
    desc: "Rigorous practice of Linked Lists, Trees, Stacks, Queues, and algorithmic problem-solving in C/C++/Python."
  },
  {
    degree: "PHYSICAL COMPUTING & COMPUTER VISION SPECIALIZATION",
    institution: "Hardware & OpenCV Projects",
    period: "PRACTICAL",
    desc: "Hands-on implementation of ESP32 wireless rovers, sensor telemetry, and live camera pipelines."
  }
];

export const skillsList = [
  "PYTHON", "C / C++", "JAVA", "OPENCV", "HSV TRACKING",
  "CONTOUR DETECTION", "ARUCO MARKERS", "ARDUINO", "ESP32",
  "L298N DRIVER", "ULTRASONIC SENSORS", "ROS2 (LEARNING)",
  "DATA STRUCTURES", "STOCK MARKET MECHANICS", "TECHNICAL ANALYSIS",
  "TRADE DIARY", "RISK MANAGEMENT", "GIT / GITHUB", "VS CODE", "LINUX"
];

export const workProcess = [
  {
    step: "01",
    title: "DISCOVER",
    desc: "Problem definition, sensor requirements, microcontroller constraints, and data input mapping."
  },
  {
    step: "02",
    title: "ARCHITECT",
    desc: "Designing the algorithm state machine, circuit schematics, and video frame processing pipeline."
  },
  {
    step: "03",
    title: "PROTOTYPE",
    desc: "Rapid breadboard wiring, Python OpenCV testing, threshold calibration, and logic verification."
  },
  {
    step: "04",
    title: "INTEGRATE",
    desc: "Hardware-software coupling, ESP32 wireless telemetry, and noise filtering in dynamic environments."
  },
  {
    step: "05",
    title: "OPTIMIZE",
    desc: "Real-world stress testing, latency reduction, anti-flicker debouncing, and continuous documentation."
  }
];

export const personalQuote = {
  quote: "Don't just run code from tutorials. True engineering begins when you wire the sensors, handle real-world frame noise, and build systems from scratch.",
  signature: "Naveen",
  actionText: "BUILDING IN PUBLIC • OPEN TO COLLABORATION"
};
