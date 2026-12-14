/**
 * Portfolio Data Configuration for Naveen
 * All technical claims, repositories, and affiliations are strictly verified.
 */

export const personalInfo = {
  name: "Naveen",
  heroDisplayWordmark: "ROBOTICS",
  greeting: "Hello, I'm",
  role: "Aspiring Robotics Software Engineer",
  headline:
    "Building Intelligent Robotic Systems Through Computer Vision, Perception & Software.",
  educationSummary: "B.Tech CSE, DCRUST Murthal • Class of 2029",
  bio: "Undergraduate Computer Science student focused on robotics software, real-time computer vision, and embedded control. I learn by implementing end-to-end systems—from camera calibration and OpenCV perception pipelines to microcontroller actuation and ROS 2 experiments.",
  availability: "OPEN TO ROBOTICS & CV INTERNSHIPS",
  location: "DCRUST Murthal, India",
  socials: {
    github: "https://github.com/naveendoeswork",
    githubRepos: "https://github.com/naveendoeswork?tab=repositories",
    githubUsername: "naveendoeswork",
    leetcodeRepo: "https://github.com/naveendoeswork/Leetcode",
    linkedin: "https://www.linkedin.com/in/naveen-parjapat-60a956377",
    email: "naveendoeswork@gmail.com",
  },
  resume: {
    fileName: "Naveen_Resume.pdf",
    downloadName: "Naveen_Robotics_Resume.pdf",
  },
  highlights: [
    {
      value: "2029",
      label: "B.TECH CSE • DCRUST MURTHAL",
    },
    {
      value: "ROS 2",
      label: "HUMBLE • OPENCV • PYTHON",
    },
    {
      value: "THINKBOT",
      label: "ROBOTICS SOCIETY MENTOR",
    },
  ],
};

export const aboutData = {
  eyebrow: "IDENTITY & ENGINEERING FOCUS",
  title: "ABOUT ME",
  paragraphs: [
    "I am pursuing a B.Tech in Computer Science and Engineering at Deenbandhu Chhotu Ram University of Science and Technology (DCRUST), Murthal (graduating 2029), working toward a career as a Robotics Software Engineer.",
    "My technical focus sits where software perception meets physical hardware: building OpenCV and ArUco-based localization pipelines, bridging camera processing to microcontrollers like Arduino and ESP32, implementing PID control loops, and developing practical fluency in ROS 2 Humble.",
    "Alongside coursework, I mentor peers through Thinkbot Society at DCRUST on embedded prototyping, motor driver integration, and line-following robots while steadily strengthening my foundations in Python, C/Basic C++, Java, and problem-solving."
  ],
  interests: [
    "Computer Vision & Perception",
    "Autonomous Robotics",
    "Motion Planning & Navigation",
    "OpenCV & ArUco Localization",
    "ROS 2 Humble",
    "Embedded Systems",
    "Robot Control Systems",
  ],
  quickFacts: [
    { label: "DEGREE", value: "B.Tech Computer Science & Engineering" },
    { label: "INSTITUTION", value: "DCRUST Murthal" },
    { label: "GRADUATION", value: "2029 (Expected)" },
    { label: "TARGET ROLES", value: "Robotics Software / CV Internships" },
    { label: "SOCIETY", value: "Thinkbot Society, DCRUST (Mentor)" },
  ],
};

export const selectedProjects = [
  {
    index: "01",
    id: "vision-based-navigation-bot",
    title: "VISION-BASED NAVIGATION BOT",
    category: "ROBOTICS SOFTWARE ENGINEERING • COMPUTER VISION • AUTONOMOUS NAVIGATION",
    badge: "ACTIVE R&D • ROS 2 + OPENCV",
    status: "Active Development",
    featured: true,
    shortDesc:
      "Autonomous mobile robot navigation system leveraging real-time camera-based visual perception (OpenCV) and embedded motor control to detect paths/obstacles and execute closed-loop navigation commands.",
    problem:
      "Enabling a mobile robot platform to interpret visual scenes from a live camera stream, detect navigable paths and obstacles, and translate perception into reliable closed-loop wheel commands.",
    implementation:
      "Designing a modular perception-to-control architecture pairing Python and OpenCV visual processing with ROS 2 Humble messaging concepts and embedded motor actuation. Camera frames are analyzed to identify path/obstacle cues and output closed-loop directional commands to the drive controller.",
    contribution:
      "Architecting the OpenCV visual perception pipeline, ROS 2 Humble node/topic integration experiments, and closed-loop embedded motor control workflow.",
    features: [
      "Real-time camera-based path and obstacle detection with OpenCV",
      "Closed-loop navigation command generation to embedded motor drive",
      "Modular Python perception workflow integrated with ROS 2 Humble concepts",
      "End-to-end robotics software integration from camera input to motion",
    ],
    tech: ["Python", "OpenCV", "ROS 2 Humble", "Embedded Control", "Computer Vision"],
    github: "https://github.com/naveendoeswork?tab=repositories",
    githubLabel: "Browse Repositories",
    demo: null,
    visualType: "navigation",
  },
  {
    index: "02",
    id: "aruco-vision-detection",
    title: "ARUCO VISION DETECTION & 3D POSE CORE",
    category: "COMPUTER VISION & ROBOT LOCALIZATION",
    badge: "OPENCV + SOLVEPNP",
    status: "Completed",
    shortDesc:
      "Qt-free OpenCV vision core performing camera undistortion, DICT_4X4_100 ArUco marker detection, solvePnP 3D pose estimation, and target command generation.",
    problem:
      "Monocular robots need accurate 3D spatial position (x, y, z) and distance to a target marker without relying on expensive depth sensors or uncalibrated raw pixels.",
    implementation:
      "Built vision_core.py using OpenCV and NumPy. Loads intrinsic camera matrix and distortion coefficients from camera_calibration.npz to undistort frames (cv.undistort), detects DICT_4X4_100 markers via cv.aruco.ArucoDetector, runs cv.solvePnP on known 0.04 m marker geometry to compute 3D translation vectors and distance in centimeters, validates accuracy via cv.projectPoints reprojection error, and passes pose into RobotController to output a structured TelemetryData packet, CommandDecision, and HUD overlay.",
    contribution:
      "Authored vision_core.py, generated camera calibration parameters (camera_calibration.npz), implemented solvePnP pose & reprojection error calculation, and integrated the HUD status overlay.",
    repoScopeNote:
      "The public GitHub repository currently contains the vision core (vision_core.py) and camera calibration file (camera_calibration.npz); higher-level web dashboard streaming is not yet pushed in this repo.",
    features: [
      "Frame undistortion via stored camera_calibration.npz intrinsics",
      "ArUco DICT_4X4_100 marker detection & target ID selection",
      "3D translation (x_m, y_m, z_m) & distance_cm via cv.solvePnP",
      "Reprojection error validation using cv.projectPoints",
      "TelemetryData dataclass & HUD status pill (LOCK ID | Z | CMD)",
    ],
    tech: ["Python", "OpenCV", "NumPy", "ArUco", "solvePnP", "Camera Calibration"],
    github: "https://github.com/naveendoeswork/Aruco_Vision_Detection",
    demo: null,
    visualType: "aruco",
  },
  {
    index: "03",
    id: "hand-gesture-led-control",
    title: "HAND GESTURE LED CONTROL",
    category: "COMPUTER VISION & EMBEDDED HARDWARE",
    badge: "MEDIAPIPE + ARDUINO",
    status: "Completed",
    shortDesc:
      "Real-time hand landmark tracking using MediaPipe and OpenCV to control physical Arduino LED brightness over USB serial communication.",
    problem:
      "Raw pixel distance between fingertips varies drastically as a user moves closer to or farther from a webcam, making naive gesture-to-PWM mapping unstable.",
    implementation:
      "Captures webcam frames with OpenCV, converts BGR to RGB, and detects 21 hand landmarks using MediaPipe HandLandmarker. Computes Euclidean distance between Thumb Tip (#4) and Index Tip (#8), normalizes it by palm width (#5 Index MCP to #17 Pinky MCP) to obtain a scale-invariant relative distance, maps [0.2, 1.6] to 0–255 integer values, and transmits brightness commands over 9600-baud USB Serial (pyserial) to an Arduino running analogWrite() PWM on pin 9.",
    contribution:
      "Developed the Python MediaPipe landmark & normalization pipeline (LED BLINK/main.py), serial protocol, and Arduino PWM receiver firmware (LED_BLINK/arduino.ino).",
    features: [
      "21-point hand landmark detection via MediaPipe HandLandmarker",
      "Palm-size normalization for camera-distance invariance",
      "Linear mapping of relative finger distance to 0–255 PWM",
      "9600-baud USB Serial link from Python to Arduino analogWrite()",
      "Real-time OpenCV landmark overlay on webcam feed",
    ],
    tech: ["Python", "OpenCV", "MediaPipe", "PySerial", "Arduino (C)", "PWM"],
    github: "https://github.com/naveendoeswork/Hand-Gesture-LED-Control",
    demo: null,
    visualType: "gesture",
  },
  {
    index: "04",
    id: "color-object-tracking",
    title: "REAL-TIME COLOR OBJECT DETECTION & TRACKING",
    category: "CLASSICAL COMPUTER VISION",
    badge: "HSV + CONTOURS",
    status: "Completed",
    shortDesc:
      "Interactive OpenCV pipeline that segments colored targets in HSV space, suppresses binary noise morphologically, and plots a 50-point movement trajectory.",
    problem:
      "Fixed RGB thresholds fail under varying indoor lighting and produce fragmented masks from background clutter and camera sensor noise.",
    implementation:
      "Converts live webcam BGR frames into HSV color space and exposes 6 real-time OpenCV trackbars (H/S/V min and max) for live cv.inRange thresholding. Applies Morphological Opening followed by Closing with a 3x3 rectangular kernel to remove isolated speckles and fill gaps, extracts external contours (cv.RETR_EXTERNAL), filters contours below MIN_AREA = 500, draws a bounding box and center marker on the largest valid contour, and renders a trailing 50-point motion path.",
    contribution:
      "Implemented the complete OpenCV HSV segmentation, morphological cleanup, contour filtering, and trajectory tracking script in main.py along with documentation.",
    features: [
      "Live 6-channel HSV threshold tuning via OpenCV trackbars",
      "Morphological Opening & Closing (3x3 rectangular kernel)",
      "External contour extraction & MIN_AREA = 500 noise filtering",
      "Largest-contour bounding box & center-point localization",
      "Rolling 50-point real-time trajectory visualization",
    ],
    tech: ["Python", "OpenCV", "HSV Color Space", "Morphological Ops", "Contours"],
    github: "https://github.com/naveendoeswork/Initial_Color_Object_Tracking_using_OpenCV",
    demo: null,
    visualType: "vision",
  },
  {
    index: "05",
    id: "autonomous-esp32-line-bot",
    title: "PID LINE FOLLOWER, OBSTACLE & ESP32 ROVER",
    category: "EMBEDDED ROBOTICS & CONTROL",
    badge: "ARDUINO + ESP32 + PID",
    status: "Completed",
    shortDesc:
      "Hands-on mobile robot builds spanning ultrasonic obstacle avoidance, ESP32 wireless smartphone control, and PID-tuned IR line following via L298N motor drivers.",
    problem:
      "Bang-bang steering on low-cost differential-drive chassis causes severe oscillation on curves and jerky motor transitions.",
    implementation:
      "Assembled and wired differential-drive robot platforms combining Arduino and ESP32 microcontrollers with L298N H-bridge motor drivers. Implemented ultrasonic obstacle-avoidance logic, upgraded a chassis to ESP32 for wireless phone control, and tuned Proportional-Integral-Derivative (PID) error correction on IR sensor array readings for smoother line tracking.",
    contribution:
      "Designed hardware wiring, integrated L298N motor drivers and power rails, wrote embedded C/C++ control loops, and tuned PID constants on physical tracks.",
    features: [
      "L298N dual H-bridge PWM speed and direction control",
      "PID control loop for smooth line-follower path correction",
      "Ultrasonic distance sensing for obstacle avoidance",
      "ESP32 wireless teleoperation upgrade for smartphone control",
    ],
    tech: ["Arduino", "ESP32", "C / Basic C++", "PID Control", "L298N", "Sensors"],
    github: null,
    demo: null,
    visualType: "robot",
  },
];

export const skillCategories = [
  {
    id: "languages",
    title: "PROGRAMMING LANGUAGES",
    items: [
      { name: "Python", note: "Primary for CV & scripting" },
      { name: "C", note: "Embedded & foundations" },
      { name: "Basic C++", note: "Arduino / fundamentals" },
      { name: "Java", note: "OOP & coursework" },
    ],
  },
  {
    id: "middleware",
    title: "ROBOTICS MIDDLEWARE",
    items: [
      { name: "ROS 2 Humble", note: "Learning & experiments" },
      { name: "Nodes, Topics & CLI", note: "Practical exploration" },
    ],
  },
  {
    id: "vision",
    title: "COMPUTER VISION",
    items: [
      { name: "OpenCV", note: "Real-time pipelines" },
      { name: "ArUco Detection", note: "DICT_4X4_100 markers" },
      { name: "Camera Calibration", note: "Undistortion & intrinsics" },
      { name: "solvePnP Pose", note: "3D position estimation" },
      { name: "HSV & Contours", note: "Segmentation & tracking" },
      { name: "MediaPipe", note: "21-point hand landmarks" },
    ],
  },
  {
    id: "embedded",
    title: "EMBEDDED SYSTEMS & CONTROL",
    items: [
      { name: "Arduino", note: "PWM, Serial & sensors" },
      { name: "ESP32", note: "Wireless robot control" },
      { name: "PID Control", note: "Line follower tuning" },
      { name: "L298N Motor Driver", note: "Differential drive" },
      { name: "Ultrasonic & IR", note: "Distance & line sensing" },
    ],
  },
  {
    id: "libraries",
    title: "LIBRARIES & FRAMEWORKS",
    items: [
      { name: "NumPy", note: "Matrices & camera math" },
      { name: "PySerial", note: "Host-to-MCU UART link" },
      { name: "MediaPipe Tasks", note: "HandLandmarker API" },
    ],
  },
  {
    id: "tools",
    title: "DEVELOPMENT TOOLS",
    items: [
      { name: "Git", note: "Version control" },
      { name: "GitHub", note: "Code hosting" },
      { name: "VS Code", note: "Primary IDE" },
      { name: "Linux (Ubuntu)", note: "ROS 2 & dev workflow" },
    ],
  },
];

export const educationData = [
  {
    degree: "B.TECH IN COMPUTER SCIENCE AND ENGINEERING",
    institution: "Deenbandhu Chhotu Ram University of Science & Technology (DCRUST), Murthal",
    period: "2025 – 2029 (EXPECTED)",
    desc: "Core focus on Computer Science fundamentals, Object-Oriented Programming (Java), Data Structures & Algorithms, and applying software engineering to autonomous robotics.",
  },
];

export const activitiesData = [
  {
    role: "ROBOTICS MENTOR & ACTIVE MEMBER",
    organization: "Thinkbot Society, DCRUST Murthal",
    period: "ONGOING",
    points: [
      "Mentoring fellow students and juniors on Arduino and ESP32 hardware prototyping and debugging.",
      "Guiding hands-on motor driver integration (L298N), sensor calibration, and chassis power wiring.",
      "Developing line follower robots and tuning PID control loops for stable cornering and error correction.",
    ],
  },
];

export const workProcess = [
  {
    step: "01",
    title: "PROBLEM & CONSTRAINTS",
    desc: "Define sensor physics, camera field-of-view, lighting limits, and actuator response requirements.",
  },
  {
    step: "02",
    title: "CALIBRATE & ARCHITECT",
    desc: "Calibrate camera intrinsics, design state machines, and structure modular perception/control code.",
  },
  {
    step: "03",
    title: "PROTOTYPE & WIRE",
    desc: "Build OpenCV/MediaPipe pipelines alongside breadboarded Arduino/ESP32 and L298N hardware.",
  },
  {
    step: "04",
    title: "COUPLE & TUNE",
    desc: "Connect vision output to microcontroller serial/PWM control and tune PID or threshold parameters.",
  },
  {
    step: "05",
    title: "TEST & DOCUMENT",
    desc: "Validate under real lighting and surface conditions, inspect errors, and document code on GitHub.",
  },
];

export const personalQuote = {
  quote:
    "True robotics engineering starts when software leaves the screen—when you calibrate a real lens, filter noisy sensor data, tune a PID loop, and watch code move physical hardware.",
  signature: "Naveen",
  actionText: "DCRUST MURTHAL • B.TECH CSE 2029",
};
