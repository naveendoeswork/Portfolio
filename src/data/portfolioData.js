/**
 * Portfolio Data Configuration
 * Central source of truth for Naveen's Portfolio
 * Updated to reflect:
 * - Robotics, AI/ML, Computer Vision, and Stock Market / Quantitative Interests
 * - Separation of Projects into "Completed" and "In Progress / Working On"
 * - Detailed real projects (Obstacle Avoiding & Phone Controlled Bot via ESP32, Real-time Color Tracking, Gesture Brightness Control, ArUco detection)
 * - Real profiles (GitHub: Naveen7075678, LinkedIn, Gmail: prjapatnaveen37@gmail.com)
 */

export const personalInfo = {
  name: "Naveen",
  role: "Student Developer & Robotics Explorer",
  tagline: "Building at the intersection of Robotics × AI × Computer Vision",
  status: "Currently learning & building",
  statusType: "active", // active | learning | building
  location: "India",
  bio: "College student driven by implementation-first engineering. I build practical hardware-software systems with ESP32 and Arduino, design real-time vision pipelines with OpenCV, and explore quantitative mechanics in financial markets alongside machine learning foundations.",
  socials: {
    github: "https://github.com/Naveen7075678?tab=repositories",
    githubUsername: "Naveen7075678",
    linkedin: "https://www.linkedin.com/in/naveen-parjapat-60a956377",
    email: "prjapatnaveen37@gmail.com",
  },
  resume: {
    viewUrl: "#resume-preview",
    downloadUrl: "#", // Placeholder or direct download link
    filename: "Naveen_Resume.pdf"
  }
};

export const aboutData = {
  narrative: [
    "I am an undergraduate engineering student passionate about exploring how code interacts with physical hardware and sensory data. Rather than merely following curated tutorials, I believe the true essence of engineering lies in breaking things down, understanding internal mechanics, and building functional systems from the ground up.",
    "My journey started with foundational programming in C, C++, and Python, which evolved into deep data structure implementations and hands-on microcontroller robotics. From building autonomous obstacle-avoidance vehicles to transitioning them into wireless ESP32 mobile-controlled rovers, I love bridging code and physical motion.",
    "Currently, I am diving deep into Computer Vision with OpenCV — mastering color thresholding, contour extraction, and ArUco fiducial marker tracking — while also studying the math behind Machine Learning and analyzing market trends & quantitative mechanics in the Stock Market."
  ],
  stats: [
    { label: "Core Focus", value: "Robotics & CV" },
    { label: "Microcontrollers", value: "ESP32 & Arduino" },
    { label: "Vision Stack", value: "OpenCV / Python" },
    { label: "Analytical Interest", value: "Stock Markets & Algo" }
  ],
  principles: [
    {
      title: "Build to Understand",
      desc: "Theory is cemented when you physically wire a sensor, handle noise in camera frames, or debug race conditions."
    },
    {
      title: "Honest Progression",
      desc: "No exaggerated claims or buzzword bingo. Documenting the authentic learning journey of a builder."
    },
    {
      title: "Cross-Disciplinary Curiosity",
      desc: "Connecting embedded hardware, visual algorithms, mathematical data models, and financial market dynamics."
    }
  ]
};

export const corePillars = [
  {
    id: "robotics",
    tag: "PHYSICAL COMPUTING",
    title: "ROBOTICS",
    subtitle: "Hardware & Sensor Systems",
    desc: "Building systems that interact with the physical world. Implementing obstacle avoidance, motor drivers (L298N), ESP32 Wi-Fi/Bluetooth control, and stepping towards ROS2 architectures.",
    icon: "Bot",
    color: "from-cyan-500/20 to-blue-500/5",
    border: "border-cyan-500/20",
    glow: "group-hover:border-cyan-500/50",
    techList: ["ESP32", "Arduino C++", "L298N Driver", "Sensors", "ROS2 (Learning)"]
  },
  {
    id: "vision",
    tag: "PERCEPTION",
    title: "VISION",
    subtitle: "Teaching Machines to See",
    desc: "Extracting actionable spatial intelligence from real-time video streams using OpenCV. Developing HSV color segmentation, contour tracking, brightness control, and ArUco pose tracking.",
    icon: "Eye",
    color: "from-emerald-500/20 to-teal-500/5",
    border: "border-emerald-500/20",
    glow: "group-hover:border-emerald-500/50",
    techList: ["OpenCV", "Python", "HSV Segmentation", "Contours", "ArUco Markers"]
  },
  {
    id: "intelligence",
    tag: "COGNITION",
    title: "INTELLIGENCE",
    subtitle: "AI / Machine Learning",
    desc: "Exploring the mathematical foundations of machine learning, classification models, linear algebra, and data pipelines to empower autonomous systems with decision-making capabilities.",
    icon: "Cpu",
    color: "from-purple-500/20 to-indigo-500/5",
    border: "border-purple-500/20",
    glow: "group-hover:border-purple-500/50",
    techList: ["Python ML Ecosystem", "NumPy", "Mathematical Foundations", "Model Training"]
  },
  {
    id: "stock-market",
    tag: "QUANTITATIVE",
    title: "MARKET DYNAMICS",
    subtitle: "Stock Market & Data Logic",
    desc: "Active interest in equity markets, technical analysis patterns, risk management, and quantitative algorithmic principles. Fascinated by market microstructure, volatility, and data-driven strategy modeling.",
    icon: "TrendingUp",
    color: "from-amber-500/20 to-orange-500/5",
    border: "border-amber-500/20",
    glow: "group-hover:border-amber-500/50",
    techList: ["Market Mechanics", "Price Action Analysis", "Risk Management", "Data Models"]
  }
];

export const skillsData = {
  categories: [
    {
      id: "programming",
      name: "Programming Languages",
      icon: "Code2",
      description: "Core languages used for systems, scripting, hardware, and algorithms.",
      skills: [
        { name: "Python", status: "Working With", note: "Primary language for CV, scripting & ML" },
        { name: "C++", status: "Working With", note: "DSA practice & embedded systems logic" },
        { name: "C", status: "Working With", note: "Low-level foundations & memory concepts" },
        { name: "Java", status: "Working With", note: "Object-oriented programming & concepts" }
      ]
    },
    {
      id: "robotics",
      name: "Robotics & Embedded Systems",
      icon: "Cpu",
      description: "Microcontrollers, physical prototyping, and robotic middlewares.",
      skills: [
        { name: "Arduino Prototyping", status: "Working With", note: "Microcontroller logic, sensor interfacing" },
        { name: "ESP32", status: "Working With", note: "Wireless dual-core WiFi/BLE robot control" },
        { name: "Sensor Interfacing", status: "Working With", note: "Ultrasonic, IR, servos & motor drivers" },
        { name: "ROS2 (Robot Operating System)", status: "Currently Learning", note: "Nodes, topics, packages & telemetry" }
      ]
    },
    {
      id: "vision",
      name: "Computer Vision (OpenCV)",
      icon: "Eye",
      description: "Pixel-level manipulation, image filters, and geometric tracking.",
      skills: [
        { name: "OpenCV (Python)", status: "Working With", note: "Live webcam pipeline & video processing" },
        { name: "HSV Color Space", status: "Working With", note: "Robust color segmentation & tracking" },
        { name: "Morphological Operations", status: "Working With", note: "Erosion, dilation, noise reduction" },
        { name: "Contour & Moments Analysis", status: "Working With", note: "Centroid calculation, bounding boxes" },
        { name: "ArUco Marker Tracking", status: "Currently Learning", note: "Fiducial marker detection & pose estimate" }
      ]
    },
    {
      id: "intelligence",
      name: "AI & Machine Learning",
      icon: "Brain",
      description: "Data-driven algorithms and foundational mathematical models.",
      skills: [
        { name: "ML Foundations", status: "Currently Learning", note: "Supervised algorithms, evaluation metrics" },
        { name: "NumPy & Data Stack", status: "Currently Learning", note: "Vectorized computations & array ops" }
      ]
    },
    {
      id: "market",
      name: "Financial Markets & Analysis",
      icon: "TrendingUp",
      description: "Exploring financial markets with an analytical & quantitative mindset.",
      skills: [
        { name: "Stock Market Fundamentals", status: "Working With", note: "Market mechanics, equity valuation concepts" },
        { name: "Technical & Trend Analysis", status: "Working With", note: "Support/resistance, indicators, price action" },
        { name: "Risk-Reward Strategy", status: "Working With", note: "Position sizing & capital management rules" },
        { name: "Algorithmic Exploration", status: "Currently Learning", note: "Backtesting concepts & rule-based setups" }
      ]
    },
    {
      id: "tools",
      name: "Development Tools & Environment",
      icon: "Terminal",
      description: "Tools for version control, editing, and deployment.",
      skills: [
        { name: "Git", status: "Working With", note: "Version control, commits, branch workflow" },
        { name: "GitHub", status: "Working With", note: "Repository hosting, open-source workflow" },
        { name: "VS Code", status: "Working With", note: "Customized multi-language dev environment" },
        { name: "Linux Basics", status: "Working With", note: "Bash commands & development tooling" }
      ]
    }
  ]
};

export const projectsData = [
  {
    id: "obstacle-bot-esp32",
    title: "Obstacle Avoiding & Phone-Controlled Bot",
    subtitle: "Autonomous Obstacle Clearance evolved into ESP32 Smartphone Control",
    status: "completed", // "completed" | "in_progress"
    category: "Robotics & Embedded",
    featured: true,
    badge: "Hardware & Robotics",
    shortDesc: "A two-stage robotics engineering project that originated as an autonomous ultrasonic obstacle-avoiding bot, later upgraded into a phone-controlled robotic rover via an ESP32 microcontroller.",
    fullDesc: "This project showcases iterative hardware engineering. The initial version utilized an ultrasonic distance sensor mounted on an Arduino platform with an L298N H-Bridge dual motor driver, dynamically scanning paths and choosing clear routes. The system was subsequently redesigned and upgraded using an ESP32 microcontroller, introducing wireless connectivity that enables real-time manual control directly through a smartphone web/app interface, bridging both autonomous avoidance and teleoperation.",
    tags: ["ESP32", "Arduino C++", "Ultrasonic Sensor", "L298N Driver", "DC Motors", "WiFi/Bluetooth Teleoperation"],
    conceptsDemonstrated: [
      "Ultrasonic ping-echo time-of-flight distance calculation",
      "Threshold-based collision avoidance state machine",
      "ESP32 wireless telemetry and phone control interface",
      "PWM-based motor speed control and directional switching",
      "Power management and dual-supply chassis wiring"
    ],
    github: "https://github.com/Naveen7075678?tab=repositories",
    demo: null,
    metrics: "Dual-Mode: Autonomous + Phone Controlled",
    icon: "Bot"
  },
  {
    id: "color-object-detection",
    title: "Real-Time Color Object Detection & Tracking",
    subtitle: "Robust OpenCV Pipeline with HSV Thresholding and Centroid Trajectory",
    status: "completed",
    category: "Computer Vision",
    featured: true,
    badge: "Computer Vision",
    shortDesc: "A real-time computer vision pipeline built with Python and OpenCV that isolates, segments, and dynamically tracks colored objects in live webcam video.",
    fullDesc: "Designed to overcome ambient lighting fluctuations, this project translates BGR camera frames into the HSV (Hue, Saturation, Value) color space. By tuning inRange masks, applying morphological erosions and dilations to eliminate visual noise, and identifying valid object contours, the algorithm calculates spatial centroids via image moments and renders real-time tracking bounding boxes and trajectory trails.",
    tags: ["Python", "OpenCV", "HSV Color Space", "Thresholding", "Morphological Ops", "Contour Tracking"],
    conceptsDemonstrated: [
      "BGR to HSV color transformation for illumination invariance",
      "Dual-boundary mask generation with cv2.inRange",
      "Morphological opening/closing for salt-and-pepper noise cleanup",
      "Contour extraction, hierarchy filtering, and minimum enclosing circle",
      "Centroid coordinate calculation via spatial moments (M10/M00, M01/M00)"
    ],
    github: "https://github.com/Naveen7075678?tab=repositories",
    demo: null,
    metrics: "30+ FPS Real-Time Processing",
    icon: "Eye"
  },
  {
    id: "brightness-control-opencv",
    title: "Gesture-Based Screen Brightness Controller",
    subtitle: "Hands-Free Vision Interface for System Display Adjustment",
    status: "completed",
    category: "Computer Vision",
    featured: false,
    badge: "Vision / UI Automation",
    shortDesc: "A computer vision interface that tracks visual landmarks in real time through a standard webcam to seamlessly adjust computer monitor brightness without physical contact.",
    fullDesc: "This utility bridges computer vision algorithms with operating system screen APIs. By analyzing video input, measuring Euclidean distance between designated visual points, and interpolating coordinate ranges into screen brightness percentages, it provides an intuitive touchless control mechanism equipped with smoothing filters to eliminate jitter.",
    tags: ["Python", "OpenCV", "Screen Brightness API", "Euclidean Distance", "Real-Time Video"],
    conceptsDemonstrated: [
      "Video capture and frame-by-frame coordinate mapping",
      "Euclidean distance calculation between spatial target points",
      "Linear interpolation (numpy.interp) mapping pixels to 0-100% brightness",
      "Anti-flicker smoothing thresholds and debounce logic"
    ],
    github: "https://github.com/Naveen7075678?tab=repositories",
    demo: null,
    metrics: "Touchless Human-Computer Interaction",
    icon: "Sliders"
  },
  {
    id: "dsa-implementations",
    title: "Data Structures & Algorithmic Practice",
    subtitle: "Fundamental implementations in C, C++, and Python",
    status: "completed",
    category: "Computer Science Core",
    featured: false,
    badge: "Core CS",
    shortDesc: "Deep practice repository focusing on implementing foundational data structures and solving algorithmic challenges to develop strong computational intuition.",
    fullDesc: "A collection of clean, self-implemented data structures focusing on memory layout, pointer manipulation, and algorithmic efficiency. Includes comprehensive implementations of Singly & Doubly Linked Lists, Circular Lists, Stacks, Queues, Binary Trees, and classic Sorting/Searching algorithms with time and space complexity evaluations.",
    tags: ["C", "C++", "Python", "Linked Lists", "Complexity Analysis", "Data Structures"],
    conceptsDemonstrated: [
      "Dynamic memory allocation and pointer references in C/C++",
      "Linked List node traversal, reversal, and cycle detection",
      "Stack & Queue operations with array and node-based structures",
      "Asymptotic time and space complexity analysis (Big-O)"
    ],
    github: "https://github.com/Naveen7075678?tab=repositories",
    demo: null,
    metrics: "Foundational CS Problem Solving",
    icon: "Layers"
  },
  {
    id: "aruco-marker-detection",
    title: "ArUco Marker Detection & Spatial Tracking",
    subtitle: "Fiducial Marker Identification & Camera Pose Estimation",
    status: "in_progress",
    category: "Computer Vision / Robotics",
    featured: true,
    badge: "In Progress",
    shortDesc: "Active research and development project detecting synthetic ArUco fiducial markers in real time for robot localization and spatial orientation.",
    fullDesc: "Currently developing a robust ArUco detection pipeline utilizing OpenCV's ArUco module. The project reads camera frames, detects predefined synthetic square markers, decodes marker IDs against standard dictionaries (DICT_4X4, DICT_6X6), and estimates 3D rotation and translation vectors to determine spatial pose for robotic navigation and docking.",
    tags: ["Python", "OpenCV", "cv2.aruco", "Fiducial Markers", "Pose Estimation", "Camera Calibration"],
    conceptsDemonstrated: [
      "ArUco dictionary loading and synthetic marker detection",
      "Sub-pixel corner refinement for precision tracking",
      "Camera intrinsic matrix calibration concepts",
      "Calculating rotation (rvec) and translation (tvec) vectors for 3D orientation"
    ],
    github: "https://github.com/Naveen7075678?tab=repositories",
    demo: null,
    metrics: "Current Focus: 3D Coordinate Projection",
    icon: "Crosshair"
  },
  {
    id: "gesture-robot-bridge",
    title: "Vision-to-Hardware Gesture Rover Bridge",
    subtitle: "Connecting OpenCV Gesture Perception to ESP32 Hardware Commands",
    status: "in_progress",
    category: "Robotics & Computer Vision",
    featured: false,
    badge: "In Progress",
    shortDesc: "Designing a communication protocol to translate desktop OpenCV gesture recognition into directional telemetry transmitted wirelessly to the ESP32 rover.",
    fullDesc: "An ongoing effort to fuse computer vision with the phone-controlled ESP32 chassis. Instead of manual smartphone buttons, this project maps computer vision hand signs into serialized movement packets (FORWARD, REVERSE, PIVOT, STOP) sent over WebSockets / HTTP to the robot.",
    tags: ["Python", "OpenCV", "ESP32", "WebSockets / Serial", "Hardware Control"],
    conceptsDemonstrated: [
      "Vision-to-telemetry pipeline serialization",
      "Low-latency socket communication between Python host & ESP32",
      "Command filtering and fail-safe safety timeouts"
    ],
    github: "https://github.com/Naveen7075678?tab=repositories",
    demo: null,
    metrics: "Prototype Architecture Phase",
    icon: "Radio"
  }
];

export const journeyTimeline = [
  {
    phase: "01",
    stage: "Foundational Programming",
    period: "Early Steps",
    title: "C, C++, and Python Core",
    desc: "Started by understanding syntax, compiled vs interpreted execution, memory management in C/C++, and building foundational scripts in Python.",
    highlights: ["Loops, functions, memory pointers", "Scripting & automation basics", "Java OOP principles"]
  },
  {
    phase: "02",
    stage: "Computational Problem Solving",
    period: "Core CS",
    title: "Data Structures & Algorithms",
    desc: "Shifted focus to algorithmic problem solving. Implemented Linked Lists, Stacks, Queues, and Trees from scratch to internalize memory pointers and complexity.",
    highlights: ["Singly & doubly linked lists", "Algorithmic thinking", "Time & space complexity"]
  },
  {
    phase: "03",
    stage: "Physical Prototyping",
    period: "Robotics Kickoff",
    title: "Arduino & Obstacle Avoiding Bot",
    desc: "Transitioned code into the physical world. Built the first robot using Arduino, ultrasonic sensors, and motor drivers to navigate around physical obstacles.",
    highlights: ["Ultrasonic distance pinging", "L298N motor driver wiring", "Hardware state machine logic"]
  },
  {
    phase: "04",
    stage: "Wireless Evolution",
    period: "Microcontroller Upgrade",
    title: "ESP32 & Phone-Controlled Bot",
    desc: "Upgraded the robot chassis with an ESP32 microcontroller, integrating WiFi/Bluetooth to enable direct smartphone teleoperation.",
    highlights: ["ESP32 dual-core capabilities", "Wireless communication protocol", "Phone-controlled rover"]
  },
  {
    phase: "05",
    stage: "Visual Perception",
    period: "Computer Vision",
    title: "OpenCV Pipelines & Gesture Control",
    desc: "Began teaching machines to see. Developed real-time color object detection, HSV filtering, and built a gesture-driven screen brightness controller.",
    highlights: ["HSV color segmentation", "Morphological noise filters", "Gesture-based brightness control"]
  },
  {
    phase: "06",
    stage: "Ongoing Exploration",
    period: "Present Day",
    title: "ArUco Markers, AI/ML & Market Dynamics",
    desc: "Currently building ArUco fiducial marker tracking for robotics, learning machine learning fundamentals, and studying stock market mechanics and quantitative analytics.",
    highlights: ["ArUco 3D pose estimation", "Machine learning fundamentals", "Stock market analysis & algorithmic models"]
  }
];

export const githubShowcase = {
  profileUrl: "https://github.com/Naveen7075678?tab=repositories",
  username: "Naveen7075678",
  pinnedRepos: [
    {
      name: "Color-Object-Detection-Tracking",
      description: "Real-time webcam color segmentation and centroid tracking in OpenCV using HSV thresholding and contour analysis.",
      language: "Python",
      languageColor: "#3572A5",
      topics: ["opencv", "computer-vision", "python", "hsv-tracking", "image-processing"]
    },
    {
      name: "ESP32-Phone-Controlled-Bot",
      description: "Autonomous obstacle avoidance and smartphone wireless control rover utilizing ESP32 microcontroller and dual DC motors.",
      language: "C++ / Arduino",
      languageColor: "#f34b7d",
      topics: ["esp32", "robotics", "arduino", "motor-driver", "teleoperation"]
    },
    {
      name: "ArUco-Marker-Detection",
      description: "Synthetic ArUco fiducial marker detection, dictionary decoding, and camera coordinate estimation with OpenCV.",
      language: "Python",
      languageColor: "#3572A5",
      topics: ["aruco-markers", "opencv", "pose-estimation", "robotics-vision"]
    },
    {
      name: "Data-Structures-Practice",
      description: "Clean C/C++ implementations of foundational data structures: linked lists, stacks, queues, and search/sort algorithms.",
      language: "C++",
      languageColor: "#f34b7d",
      topics: ["dsa", "linked-lists", "algorithms", "problem-solving"]
    }
  ]
};
