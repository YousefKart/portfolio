import { ProjectType } from '@/lib/types/ProjectType';

export const projectData: ProjectType[] = [
  {
    title: 'Horizon 2',
    subtitle: 'Event-Driven Quantitative Trading System',
    images: ['/images/Horizon2.png'],
    date: '2026',
    duration: 'Ongoing',
    description: `Horizon 2.0 is a ground-up rebuild of Horizon focused on real-time quantitative analysis, autonomous paper trading, and portfolio-level performance tracking.\n
    The system continuously monitors financial news and market data to identify potentially market-moving events. Incoming events are enriched with live pricing and statistical data before being processed by a quantitative engine that evaluates volatility, abnormal price movement, risk, and other market conditions to generate structured trading signals.\n
    A dedicated C++ engine handles compute-intensive quantitative workloads, including statistical analysis, Monte Carlo simulation, signal generation, and risk and position-sizing calculations. Python services handle external data ingestion, event processing, and paper-trading execution, while FastAPI provides the orchestration layer between the system's components.\n
    Unlike Horizon 1.0's historical backtesting approach, Horizon 2.0 evaluates strategies through live paper trading. Generated signals can create simulated orders and positions whose executions, portfolio value, and eventual outcomes are persisted and analyzed over time, allowing the system to measure how its decisions perform under real market conditions.\n
    The platform is structured as a unified monorepo with a Next.js dashboard for monitoring news events, signals, positions, trades, and portfolio performance. Supabase PostgreSQL provides persistent storage for the complete trading lifecycle, from the original market event through signal generation, execution, and final outcome.\n
    username: demo
    password: 86b66a2c7ffd8a86`,
    tools: [
      'C++',
      'Python',
      'FastAPI',
      'NextJS',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'Monte Carlo',
      'Alpaca',
    ],
    url: 'https://horizon.yousefkart.com/',
  },
  {
    title: 'Horizon 1',
    subtitle: 'AI Market Intelligence Platform',
    images: ['/images/Horizon1.png'],
    date: '2026',
    duration: '3 months',
    description: `Horizon (1.0) is a market intelligence platform designed to identify, evaluate, and validate news-driven trading opportunities.\n
      Earz is the real-time intelligence engine of the platform. It continuously monitors financial news, extracts relevant companies and events, enriches them with live market data, and uses AI-driven analysis and custom scoring algorithms to identify potential trading opportunities. The resulting structured signals are published to the platform for visualization and further analysis.\n
      Eyez is the historical validation and backtesting engine, currently under active development. It is designed to replay historical news events and evaluate how Earz's generated signals would have performed over time, enabling quantitative analysis, strategy refinement, and continuous improvement of the system's decision-making capabilities.\n
      The platform is built on a modular architecture with FastAPI serving as the central API layer and Supabase PostgreSQL handling persistent storage for news events, market snapshots, and AI-generated signals. A Next.js dashboard consumes the API to provide a real-time view of incoming opportunities and historical data.`,
    tools: [
      'C++',
      'Python',
      'FastAPI',
      'NextJS',
      'Supabase',
      'LLMs',
      'Finnhub',
      'Massive',
      'SEC EDGAR',
      'yfinance',
    ],
    url: 'https://signals.yousefkart.com/',
  },
  {
    title: 'Monte Carlo Engine',
    subtitle: 'Stochastic Stock Path Simulator',
    images: ['/images/MonteCarloEngine.png'],
    date: '2026',
    duration: '2 months',
    description: `Monte Carlo Engine is a quantitative finance simulation platform built to model and visualize the uncertainty of future stock price movements. Using Monte Carlo methods and Geometric Brownian Motion (GBM), the application generates thousands of possible price trajectories, providing insight into how volatility, drift, and time horizons influence the distribution of potential outcomes.\n
      The simulation engine is written in modern C++ and is designed around a modular architecture that separates path generation, statistical modeling, and rendering systems. This structure allows the platform to serve as a foundation for future financial modeling research while remaining easy to extend with additional stochastic processes and analytical tools.\n
      To make the simulations intuitive and interactive, the project incorporates an OpenGL-based visualization layer with an ImGui interface. Users can modify model parameters in real time and instantly observe how those changes affect generated stock paths through dynamic 2D visualizations.\n
      The project was developed as a practical exploration of computational finance, numerical simulation, and real-time graphics programming, combining mathematical modeling with high-performance rendering to transform abstract financial concepts into interactive visual experiences.`,
    tools: ['C++', 'OpenGL', 'GLFW', 'ImGui', 'CMake'],
    url: 'https://github.com/YousefKart/Monte-Carlo',
  },

  {
    title: 'Black-Scholes Visualizer',
    subtitle: 'Interactive Options Pricing Visualizer',
    images: ['/images/BlackScholesVisualizer.png'],
    date: '2026',
    duration: '2 months',
    description: `Black-Scholes Visualizer is an interactive quantitative finance platform designed to explore option pricing theory through real-time analysis and visualization. Built in C++ with Qt, the application implements the Black-Scholes model for both call and put options, allowing users to examine how market variables influence theoretical option values and risk exposure.\n
      The platform provides multiple visualization modes that isolate relationships between key inputs such as stock price, strike price, volatility, interest rates, dividend yield, and time to expiration. As parameters are adjusted, the system dynamically recalculates option prices and Greeks, enabling users to observe how sensitivities such as Delta, Gamma, Theta, Vega, and Rho evolve under changing market conditions.\n
      To support interactive exploration, the application leverages QCustomPlot for high-performance graphing and responsive data visualization. Numerical calculations, data generation, and rendering systems are organized into independent components, creating a modular architecture that simplifies maintenance and allows new analytical tools and visualization modes to be added with minimal changes to the core codebase.\n
      Developed as both a learning platform and a foundation for quantitative finance research, the project combines financial mathematics, numerical computation, and interactive visualization to transform complex option pricing concepts into an intuitive and accessible experience.`,
    tools: ['C++', 'Qt', 'CMake'],
    url: 'https://github.com/YousefKart/Black-Scholes',
  },

  {
    title: 'Nova Detail Studio',
    subtitle: 'Auto Detailing Website',
    images: ['/images/NovaDetailStudio.png'],
    date: '2025',
    duration: '1 week',
    description:
      'Nova Detail Studio is the website for my auto detailing business, built to showcase services, streamline bookings, and establish an online presence. Developed using React and Next.js, the site features a modern responsive design, detailed service information, and an integrated booking workflow to help convert visitors into customers.',
    tools: ['React', 'Next.js', 'Vacuum', 'Microfibre Towels'],
    url: 'https://www.novadetailstudio.ca/',
  },

  {
    title: 'Sentinel AI',
    subtitle: 'AI-Powered Monitoring System',
    images: ['/videos/AIMonitoringSystemClip.mp4', '/images/AIPMS.png'],
    date: '2025',
    duration: '8 months',
    description: `AI Monitoring System is an intelligent surveillance platform designed to transform unused mobile devices into AI-powered security cameras. The system streams live video from smartphones to a centralized server, allowing users to monitor their environment remotely through a web application while receiving real-time notifications about important events.\n
      At the core of the platform is a server-side computer vision pipeline built with Python, OpenCV, and YOLO. Incoming video streams are processed in real time to identify and track objects from a library of over 100 detectable classes, enabling the system to recognize people, animals, vehicles, packages, and other objects of interest. When specified events are detected, users receive push notifications and in-app alerts, allowing them to respond immediately without continuously monitoring live footage.\n
      The platform utilizes WebRTC to provide low-latency video streaming between mobile devices and the server infrastructure, while a React-based web application serves as the primary monitoring interface. Users can view live camera feeds, review recorded footage, manage detection settings, and monitor multiple devices through a unified dashboard.\n
      Developed as an 8-month capstone project by a team of five students, the system demonstrates the integration of real-time communications, computer vision, and scalable backend services. My primary contributions focused on the server architecture, including the video processing pipeline, AI detection systems, and WebRTC-based streaming infrastructure that enabled reliable real-time analysis of incoming video feeds.`,
    tools: [
      'React',
      'NodeJS',
      'YOLO',
      'WebRTC',
      'Firebase',
      'OpenCV',
      'Python',
    ],
    url: 'https://4990.tanzimfh.com/welcome',
  },

  {
    title: 'The Last Ride',
    subtitle: 'Cinematic 3D Car Animation',
    images: ['/videos/TheLastRide.mp4', '/images/TLR2.png', '/images/TLR1.png'],
    date: '2025',
    duration: '4 months',
    description:
      'The Last Ride is a cinematic 3D animation that tells the story of a forgotten vintage car reconnecting with the modern world. Developed using Blender, Maya, Adobe Premiere, and AI-generated voice narration, the project combined modelling, animation, rendering, and visual storytelling to create a complete short film experience.',
    tools: ['Blender', 'Maya', 'Adobe Premiere', 'ElevenLabs'],
  },

  {
    title: 'Flag Frenzy',
    subtitle: 'Roblox Capture-the-Flag Shooter',
    images: [
      '/videos/FlagFrenzyClip.mp4',
      '/images/FlagFrenzyGame.webp',
      '/images/FlagFrenzyVehicles.webp',
    ],
    date: '2024',
    duration: '8 months',
    description: `Flag Frenzy is a commercially successful multiplayer capture-the-flag shooter developed on Roblox that combines fast-paced combat with objective-based team gameplay. Players are divided into opposing teams and must coordinate attacks, defend their base, and capture the enemy flag while preventing their own from being stolen. The game emphasizes teamwork, map control, and strategic decision-making alongside traditional shooter mechanics.\n
      The project features a variety of weapons, vehicles, and custom-designed maps created to support different playstyles and match dynamics. Each environment was carefully designed to balance offensive and defensive opportunities, encouraging players to adapt their tactics based on terrain, sightlines, and team composition. Gameplay systems were developed to provide a competitive yet accessible experience that rewards both individual skill and coordinated team play.\n
      In addition to gameplay programming, the project involved the creation and optimization of numerous 3D assets using Blender. Vehicles, props, environmental assets, and visual effects were designed with performance in mind to ensure smooth gameplay across a wide range of devices while maintaining visual quality. The project required balancing technical constraints, player engagement, and scalability to support a large and active player base.\n
      Developed over eight months, Flag Frenzy grew to attract approximately 2.5 million monthly visits on Roblox before the project and its associated assets were acquired for $50,000 USD. The project provided extensive experience in game development, multiplayer systems, 3D asset creation, live-service design, and building software that successfully operated at large scale for a real-world audience.`,
    tools: ['Roblox Studio', 'Blender', 'Lua'],
    url: 'https://www.roblox.com/games/15222475262/NEW-GUNS-FLAG-FRENZY-RED-VS-BLUE',
  },

  {
    title: 'Tourify',
    subtitle: 'Tourist Discovery Mobile App',
    images: [
      '/images/TourifyLogo.webp',
      '/images/TourifyHome.webp',
      '/images/TourifyDemo.webp',
    ],
    date: '2024',
    duration: '4 months',
    description:
      'Tourify is an Android application that helps users discover, create, and share tourist experiences from around the world. Built with Kotlin, Firebase, and the Google Places API, the platform enables users to publish custom tours, explore destinations created by others, and leave ratings and reviews, creating a community-driven approach to travel discovery.',
    tools: ['Android Studio', 'Firebase', 'Google Places', 'Kotlin'],
  },

  {
    title: 'Volt Vista',
    subtitle: 'Smart Energy Management App',
    images: [
      '/images/VoltVistaLogo.webp',
      '/videos/VoltVistaClip.mp4',
      '/images/VoltVistaHome.webp',
    ],
    date: '2023',
    duration: '4 months',
    description:
      'Volt Vista is a smart energy management platform designed to help users monitor electricity usage, track spending, and make informed decisions about their consumption. Built with React and Next.js, the application provides real-time insights, budget tracking, usage alerts, and personalized recommendations to encourage more efficient energy use.',
    tools: ['React', 'NextJS', 'Vercel'],
    url: 'https://volt.borhansaflo.com/',
  },

  {
    title: 'Escape Java',
    subtitle: 'Escape Room Game',
    images: [
      '/images/EscapeJavaGame2.png',
      '/images/EscapeJavaGame1.webp',
      '/images/EscapeJavaGame3.webp',
    ],
    date: '2023',
    duration: '2 months',
    description: `Escape Java is a fully interactive 3D escape room game developed in Java and set within a virtual recreation of the University of Windsor's Java Lounge. Players must explore the environment, uncover clues, and solve a series of interconnected puzzles in order to escape, combining logical problem-solving with environmental exploration in a first-person 3D experience.\n
      Unlike traditional game development workflows that rely on commercial game engines, the project was built entirely using Java3D and custom code. Core systems including scene management, object interactions, collision handling, camera controls, puzzle mechanics, and game logic were implemented from scratch, providing complete control over the application's architecture and behavior.\n
      The virtual environment was modeled using Blender and integrated into a Java-based rendering pipeline, requiring the coordination of 3D assets, scene hierarchies, transformations, and user interactions. Particular attention was given to creating an immersive representation of a real-world location while ensuring smooth navigation and responsive gameplay.\n
      Developed over two months as part of a computer graphics course, the project provided hands-on experience with 3D graphics programming, object-oriented software design, mathematical transformations, and interactive application development. The result is a complete 3D game experience built without the assistance of modern game engines, demonstrating a strong understanding of the underlying technologies that power interactive graphics applications.`,
    tools: ['Java3D', 'Blender'],
    url: 'https://youtu.be/1XG5x_ulwCk?si=Oc4ZvaU4J1N6x4HN',
  },

  {
    title: 'Ocean Anarchy',
    subtitle: 'Pirate Shipping Game',
    images: ['/images/OceanAnarchyAlpha.png', '/images/OceanAnarchyBoats.png'],
    date: '2022',
    duration: '3 weeks',
    description:
      'Ocean Anarchy is a pirate-themed game prototype developed in Unity that allows players to explore an open world of islands, ships, and treasures. The project combines custom 3D assets from Blender with gameplay systems built in C#, featuring naval exploration, ship customization, and combat mechanics inspired by Tradelands.',
    tools: ['Unity', 'Blender', 'C#'],
  },

  {
    title: 'Take Cover',
    subtitle: 'Zombie Survival Game',
    images: [
      '/images/TakeCoverGame3.png',
      '/images/TakeCoverGame1.png',
      '/images/TakeCoverGame2.png',
    ],
    date: '2021',
    duration: '2 months',
    description:
      'Take Cover is a top-down zombie survival game developed in Java, where players battle increasingly difficult waves of enemies using a variety of weapons and power-ups. Built with Java Swing for rendering and UI, the project focused on game mechanics, enemy AI, progression systems, and responsive gameplay to create an engaging arcade-style survival experience.',
    tools: ['Swing', 'Pix2D', 'Soundly', 'Java'],
  },

  {
    title: 'Frogger',
    subtitle: 'Classic Frogger Remake',
    images: ['/images/FroggerGame.png'],
    date: '2021',
    duration: '2 weeks',
    description:
      'Frogger is a modern recreation of the classic arcade game, built in Java using Swing. Players navigate a frog through traffic and across hazardous waterways while avoiding obstacles and timing their movements carefully. The project focused on collision detection, game loops, level progression, and recreating the fast-paced gameplay that made the original a timeless classic.',
    tools: ['Swing', 'Pix2D', 'Java'],
  },

  {
    title: 'Idle Island',
    subtitle: 'Idle Economy Game',
    images: ['/images/IdleIslandHome.png'],
    date: '2021',
    duration: '1 month',
    description:
      'Idle Island is a 2D resource management game developed in Python using Pygame. Players expand a small island economy by constructing buildings, generating resources, and unlocking increasingly advanced production chains. The project explored progression systems, balancing mechanics, and the core gameplay loops that drive idle and incremental games.',
    tools: ['PyGame', 'Pix2D', 'Python'],
  },
];
