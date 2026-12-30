import type { SubjectMeta } from '../types/syllabus';

export interface SubjectCatalogItem {
  id: string;
  title: string;
}

export interface SubjectCatalogEntry extends Omit<SubjectMeta, 'textbooks'> {
  quizCount: number;
  items: SubjectCatalogItem[];
}

// Auto-generated lightweight metadata catalog (no heavy Q&A/lab payloads bundled initially)
export const subjectCatalog: SubjectCatalogEntry[] = [
  {
    "id": "pm",
    "order": 1,
    "code": "PM",
    "shortName": "PM",
    "name": "Project Management",
    "kind": "theory",
    "vertical": "Major Theory",
    "credits": 2,
    "hours": 30,
    "totalMarks": 50,
    "internalMarks": 20,
    "externalMarks": 30,
    "examDuration": "1 Hour",
    "paperPattern": "Q1: Any 3 of 5/6 from Module 1 (15M) • Q2: Any 3 of 5/6 from Module 2 (15M)",
    "accentColor": "#1d4ed8",
    "badgeColor": "#dbeafe",
    "summary": "Software project initiation, cost-benefit evaluation, stepwise planning, effort estimation (FP/COCOMO II), Agile/Scrum, CPM/PERT, risk management, EVM, ISO 9126 quality, and closure.",
    "quizCount": 20,
    "items": [
      {
        "id": "pm-m1-q1",
        "title": "M1 Q1: Define a Software Project and explain the importance of Software Project Management (SPM) in modern IT organizations."
      },
      {
        "id": "pm-m1-q2",
        "title": "M1 Q2: Explain why Software Projects are uniquely challenging compared to physical engineering projects (Brooks’ four characteristics)."
      },
      {
        "id": "pm-m1-q3",
        "title": "M1 Q3: Distinguish clearly between Contract Management and Technical Project Management in outsourced IT projects."
      },
      {
        "id": "pm-m1-q4",
        "title": "M1 Q4: Explain the major activities covered by SPM, the difference between Plans, Methods, and Methodologies, and how software projects are categorized."
      },
      {
        "id": "pm-m1-q5",
        "title": "M1 Q5: What is a Project Charter and who are Project Stakeholders? Explain their roles in project initiation."
      },
      {
        "id": "pm-m1-q6",
        "title": "M1 Q6: Explain the role of a Business Case, SMART Objectives, and key factors determining Project Success and Failure."
      },
      {
        "id": "pm-m1-q7",
        "title": "M1 Q7: Define Management and explain the Project Management Control Cycle along with the 5 phases of the PM Life Cycle."
      },
      {
        "id": "pm-m1-q8",
        "title": "M1 Q8: What is Project Portfolio Management (PPM) and how are individual projects evaluated before selection?"
      },
      {
        "id": "pm-m1-q9",
        "title": "M1 Q9: Explain the Cost-Benefit Evaluation techniques (Net Profit, Payback Period, ROI, NPV, and IRR) with formulas and a worked numerical example."
      },
      {
        "id": "pm-m1-q10",
        "title": "M1 Q10: Explain Strategic Programme Management, Benefits Management, and common reservations about Programme Management."
      },
      {
        "id": "pm-m1-q11",
        "title": "M1 Q11: Describe the Hughes & Cotterell Stepwise Project Planning framework (Steps 0 to 10) for software projects."
      },
      {
        "id": "pm-m1-q12",
        "title": "M1 Q12: Explain the Build vs Buy decision criteria and how organizations balance Structure versus Speed of Delivery when choosing a project approach."
      },
      {
        "id": "pm-m2-q1",
        "title": "M2 Q1: Discuss software effort estimation issues, consequences of over- and under-estimation, and compare Top-Down, Bottom-Up, Expert Judgment, and Analogy estimation."
      },
      {
        "id": "pm-m2-q2",
        "title": "M2 Q2: Explain Function Point Analysis (Albrecht, Mark II, COSMIC), COCOMO II, Staffing Patterns, and Capers Jones Estimation Rules."
      },
      {
        "id": "pm-m2-q3",
        "title": "M2 Q3: Explain Waterfall, Prototyping, Incremental Delivery, Spiral, and RAD software process models with their ideal use cases."
      },
      {
        "id": "pm-m2-q4",
        "title": "M2 Q4: Explain Agile Software Development methods covering Scrum, Extreme Programming (XP), and Lean principles."
      },
      {
        "id": "pm-m2-q5",
        "title": "M2 Q5: Explain the Critical Path Method (CPM), the three types of Activity Float, AOA network rules, and Project Duration Reduction."
      },
      {
        "id": "pm-m2-q6",
        "title": "M2 Q6: Explain the Risk Management process (categories, identification, assessment, planning) and list Boehm’s Top 10 Software Project Risks."
      },
      {
        "id": "pm-m2-q7",
        "title": "M2 Q7: Explain the PERT Technique, Monte Carlo Simulation, and Critical Chain Project Management (CCPM) concepts."
      },
      {
        "id": "pm-m2-q8",
        "title": "M2 Q8: Explain Resource Identification, Resource Leveling vs Smoothing, and how Cost Schedules are prepared."
      },
      {
        "id": "pm-m2-q9",
        "title": "M2 Q9: Explain Earned Value Analysis (EVM) metrics (PV, EV, AC, CV, SV, CPI, SPI) and solve a worked numerical problem."
      },
      {
        "id": "pm-m2-q10",
        "title": "M2 Q10: Explain the Change Control process and Software Configuration Management (SCM) components."
      },
      {
        "id": "pm-m2-q11",
        "title": "M2 Q11: Explain team development (Tuckman’s stages), leadership styles, motivation theories, and effective communication in software teams."
      },
      {
        "id": "pm-m2-q12",
        "title": "M2 Q12: Explain the ISO 9126 Software Quality Model, Software Reliability, and the complete Project Closure process (including Financial Closure & Closeout Report)."
      }
    ]
  },
  {
    "id": "cs",
    "order": 2,
    "code": "CS",
    "shortName": "CS",
    "name": "Computer Security",
    "kind": "theory",
    "vertical": "Major Theory",
    "credits": 2,
    "hours": 30,
    "totalMarks": 50,
    "internalMarks": 20,
    "externalMarks": 30,
    "examDuration": "1 Hour",
    "paperPattern": "Q1: Any 3 of 5/6 from Module 1 (15M) • Q2: Any 3 of 5/6 from Module 2 (15M)",
    "accentColor": "#be123c",
    "badgeColor": "#ffe4e6",
    "summary": "Information security fundamentals, quantitative risk analysis (ALE/SLE/ARO), CIA/AAA/Parkerian Hexad, DAC/MAC/RBAC, Cryptography/PKI, DB & Firewall security, IDS/SIEM, VoIP/PBX, Bell-LaPadula/Biba, Cloud/VM, OWASP Top 10, and Physical Security.",
    "quizCount": 20,
    "items": [
      {
        "id": "cs-m1-q1",
        "title": "M1 Q1: Why is Information Protection critical for modern organizations? Explain key drivers making data security a board-level priority."
      },
      {
        "id": "cs-m1-q2",
        "title": "M1 Q2: Trace the evolution of Information Security from early mainframe physical controls to modern Zero Trust and Cloud security."
      },
      {
        "id": "cs-m1-q3",
        "title": "M1 Q3: How do security managers justify cybersecurity investments to top management? Explain quantitative (ROSI) and qualitative justification methods."
      },
      {
        "id": "cs-m1-q4",
        "title": "M1 Q4: Explain a structured Security Methodology and the key phases involved in building an enterprise Security Program."
      },
      {
        "id": "cs-m1-q5",
        "title": "M1 Q5: Explain why Information Security is often called \"The Impossible Job\" and why Humans are considered \"The Weakest Link\"."
      },
      {
        "id": "cs-m1-q6",
        "title": "M1 Q6: Explain the difference between Security Strategy and Tactics, and compare Business Processes versus Technical Controls."
      },
      {
        "id": "cs-m1-q7",
        "title": "M1 Q7: Define Threat, Vulnerability, and Risk, and explain major types of cybersecurity attacks (Passive vs Active)."
      },
      {
        "id": "cs-m1-q8",
        "title": "M1 Q8: Explain Qualitative and Quantitative Risk Analysis with SLE, ARO, and ALE formulas and a worked numerical example."
      },
      {
        "id": "cs-m1-q9",
        "title": "M1 Q9: Explain the CIA Triad, the AAA Framework, and the Parkerian Hexad security models."
      },
      {
        "id": "cs-m1-q10",
        "title": "M1 Q10: Explain Defense Models (Defense in Depth vs Lollipop/Onion), Zones of Trust, and Secure Design Best Practices."
      },
      {
        "id": "cs-m1-q11",
        "title": "M1 Q11: Explain the factors of Authentication (MFA) and compare DAC, MAC, and RBAC Authorization Models."
      },
      {
        "id": "cs-m1-q12",
        "title": "M1 Q12: Outline the brief history of encryption and explain Symmetric-Key Cryptography (block vs stream ciphers, AES, strengths & weaknesses)."
      },
      {
        "id": "cs-m1-q13",
        "title": "M1 Q13: Explain Public-Key (Asymmetric) Cryptography and the core components of Public Key Infrastructure (PKI)."
      },
      {
        "id": "cs-m1-q14",
        "title": "M1 Q14: Explain Database Security Layers, Database-Level & Application Security, Backup/Recovery, Patching, and Auditing."
      },
      {
        "id": "cs-m1-q15",
        "title": "M1 Q15: Explain Switch and Router security basics and essential Network Hardening practices for enterprise devices."
      },
      {
        "id": "cs-m1-q16",
        "title": "M1 Q16: Explain the Evolution of Firewalls, Core & Additional Functions, and Firewall Design Architectures (Dual-Homed, Screened Host, Screened Subnet/DMZ)."
      },
      {
        "id": "cs-m2-q1",
        "title": "M2 Q1: Explain Intrusion Detection System (IDS) concepts, NIDS vs HIDS types, and Signature-based vs Anomaly-based detection models."
      },
      {
        "id": "cs-m2-q2",
        "title": "M2 Q2: Explain key IDS deployment considerations and the architecture and role of SIEM (Security Information and Event Management)."
      },
      {
        "id": "cs-m2-q3",
        "title": "M2 Q3: Explain VoIP architecture components, major VoIP security vulnerabilities, and recommended countermeasures."
      },
      {
        "id": "cs-m2-q4",
        "title": "M2 Q4: Explain PBX Security threats/controls and the role of Telecom Expense Management (TEM) in securing enterprise telephony."
      },
      {
        "id": "cs-m2-q5",
        "title": "M2 Q5: Explain the four classic Operating System Security Models: Bell-LaPadula, Biba, Clark-Wilson, and Brewer-Nash (Chinese Wall)."
      },
      {
        "id": "cs-m2-q6",
        "title": "M2 Q6: Explain the Reference Monitor concept, Trustworthy Computing, and international OS security evaluation standards (TCSEC, ITSEC, Common Criteria)."
      },
      {
        "id": "cs-m2-q7",
        "title": "M2 Q7: Explain Virtualization security risks including Hypervisor threats, VM Escape, VM Sprawl, and best hardening practices."
      },
      {
        "id": "cs-m2-q8",
        "title": "M2 Q8: Explain Cloud Computing Security risks and the Shared Responsibility Model across IaaS, PaaS, and SaaS deployments."
      },
      {
        "id": "cs-m2-q9",
        "title": "M2 Q9: Explain the Secure Development Lifecycle (DevSecOps / SSDLC) and essential Application Security engineering practices."
      },
      {
        "id": "cs-m2-q10",
        "title": "M2 Q10: Explain major Web Application threats (SQL Injection, XSS, CSRF), Client Application Security, and Remote Administration Security."
      },
      {
        "id": "cs-m2-q11",
        "title": "M2 Q11: Explain Physical Security planning covering Asset Classification, Physical Vulnerability Assessment, and Choosing a Secure Site Location."
      },
      {
        "id": "cs-m2-q12",
        "title": "M2 Q12: Explain physical access controls (locks, smart cards, mantraps, biometrics) and Physical Intrusion Detection systems."
      }
    ]
  },
  {
    "id": "dabi",
    "order": 3,
    "code": "DA&BI",
    "shortName": "DA&BI",
    "name": "Data Analytics & Business Intelligence",
    "kind": "theory",
    "vertical": "Major Theory",
    "credits": 2,
    "hours": 30,
    "totalMarks": 50,
    "internalMarks": 20,
    "externalMarks": 30,
    "examDuration": "1 Hour",
    "paperPattern": "Q1: Any 3 of 5/6 from Module 1 (15M) • Q2: Any 3 of 5/6 from Module 2 (15M)",
    "accentColor": "#0f766e",
    "badgeColor": "#ccfbf1",
    "summary": "Four types of analytics, data pre-processing (Min-Max/Z-Score), EDA statistics, visualization, Excel/Power BI/Tableau, Simple Linear Regression, Time Series, Decision Trees, K-Means, Market Basket Analysis (Support/Confidence/Lift), and Data Ethics.",
    "quizCount": 20,
    "items": [
      {
        "id": "dabi-m1-q1",
        "title": "M1 Q1: Define Business Analytics and explain its strategic importance for modern data-driven organizations."
      },
      {
        "id": "dabi-m1-q2",
        "title": "M1 Q2: Explain the four types of Business Analytics — Descriptive, Diagnostic, Predictive, and Prescriptive — with real business examples."
      },
      {
        "id": "dabi-m1-q3",
        "title": "M1 Q3: Explain key applications of Business Analytics across Marketing, Finance, Human Resources (HR), and Operations."
      },
      {
        "id": "dabi-m1-q4",
        "title": "M1 Q4: Explain the sources of business data (Internal/External, Structured/Unstructured) and key challenges in data collection."
      },
      {
        "id": "dabi-m1-q5",
        "title": "M1 Q5: Explain Data Cleaning, Data Transformation, and the strategies for handling Missing Values during pre-processing."
      },
      {
        "id": "dabi-m1-q6",
        "title": "M1 Q6: Explain Min-Max Normalization and Z-Score Standardization with formulas and a worked numerical example."
      },
      {
        "id": "dabi-m1-q7",
        "title": "M1 Q7: Explain Exploratory Data Analysis (EDA) measures of Central Tendency (Mean, Median, Mode) and Dispersion (Variance, Standard Deviation)."
      },
      {
        "id": "dabi-m1-q8",
        "title": "M1 Q8: Distinguish between Covariance and Correlation, and explain when to use Bar Chart, Pie Chart, Histogram, and Line Graph."
      },
      {
        "id": "dabi-m1-q9",
        "title": "M1 Q9: Explain the role of Microsoft Excel (statistical functions, PivotTables & PivotCharts), Power BI, and Tableau in Business Analytics."
      },
      {
        "id": "dabi-m2-q1",
        "title": "M2 Q1: What is Predictive Analytics? Explain the end-to-end predictive modeling workflow and Train/Test validation."
      },
      {
        "id": "dabi-m2-q2",
        "title": "M2 Q2: Explain Simple Linear Regression with its OLS formulas, $R^2$ interpretation, and solve a complete worked example."
      },
      {
        "id": "dabi-m2-q3",
        "title": "M2 Q3: Explain Time Series Forecasting and its four classical components: Trend, Seasonality, Cyclical, and Irregular variations."
      },
      {
        "id": "dabi-m2-q4",
        "title": "M2 Q4: Explain the concept of Classification and the structure, splitting criteria, and pros/cons of Decision Trees."
      },
      {
        "id": "dabi-m2-q5",
        "title": "M2 Q5: Explain K-Means Clustering with its step-by-step algorithm, Euclidean distance rule, Elbow Method, and limitations."
      },
      {
        "id": "dabi-m2-q6",
        "title": "M2 Q6: Explain Market Basket Analysis (Association Rules: Support, Confidence, Lift) with formulas and a worked retail transaction example."
      },
      {
        "id": "dabi-m2-q7",
        "title": "M2 Q7: How should managers interpret analytical results for effective Business Decision Making? Illustrate with real-world case studies."
      },
      {
        "id": "dabi-m2-q8",
        "title": "M2 Q8: Discuss major Ethical Issues in Data Analytics — Privacy, Informed Consent, Algorithmic Bias, and Transparency."
      }
    ]
  },
  {
    "id": "ism",
    "order": 4,
    "code": "ISM",
    "shortName": "ISM",
    "name": "IT Service Management",
    "kind": "theory",
    "vertical": "Major Elective Theory",
    "credits": 2,
    "hours": 30,
    "totalMarks": 50,
    "internalMarks": 20,
    "externalMarks": 30,
    "examDuration": "1 Hour",
    "paperPattern": "Q1: Any 3 of 5/6 from Module 1 (15M) • Q2: Any 3 of 5/6 from Module 2 (15M)",
    "accentColor": "#6d28d9",
    "badgeColor": "#ede9fe",
    "summary": "ITIL 4 Foundation, value co-creation, Utility & Warranty, Four Dimensions (PESTLE), Service Value System (SVS), 7 Guiding Principles, Service Value Chain, 34 Management Practices, 7-Step Customer Journey (DSV), CDS & Shift-Left, User Support Value Streams, and High-Velocity IT (HVIT).",
    "quizCount": 20,
    "items": [
      {
        "id": "ism-m1-q1",
        "title": "M1 Q1: Explain IT Service Management (ITSM) in the modern digital world and describe the structure and benefits of the ITIL 4 framework."
      },
      {
        "id": "ism-m1-q2",
        "title": "M1 Q2: Explain Value, Value Co-creation, and the roles of Organizations, Service Providers, Service Consumers (Customer/User/Sponsor), and Stakeholders."
      },
      {
        "id": "ism-m1-q3",
        "title": "M1 Q3: Explain Products, Services, Service Offerings, and the components of Service Relationships in ITIL 4."
      },
      {
        "id": "ism-m1-q4",
        "title": "M1 Q4: Explain how Value is determined through Outcomes, Costs, and Risks, and distinguish clearly between Utility and Warranty."
      },
      {
        "id": "ism-m1-q5",
        "title": "M1 Q5: Describe the Four Dimensions of Service Management and explain the impact of External Factors (PESTLE)."
      },
      {
        "id": "ism-m1-q6",
        "title": "M1 Q6: Explain the components of the ITIL 4 Service Value System (SVS) and how it transforms Opportunity and Demand into Value."
      },
      {
        "id": "ism-m1-q7",
        "title": "M1 Q7: List and explain all seven ITIL 4 Guiding Principles with practical IT examples."
      },
      {
        "id": "ism-m1-q8",
        "title": "M1 Q8: Explain the 6 activities of the ITIL Service Value Chain (SVC) and the 7-step Continual Improvement Model."
      },
      {
        "id": "ism-m1-q9",
        "title": "M1 Q9: Explain the three categories of ITIL 4 Management Practices (General, Service, and Technical) with key examples of each."
      },
      {
        "id": "ism-m2-q1",
        "title": "M2 Q1: Explain the 7-Step Customer Journey in ITIL 4 Drive Stakeholder Value (DSV) from Explore to Realize."
      },
      {
        "id": "ism-m2-q2",
        "title": "M2 Q2: Explain key concepts/challenges in Create, Deliver and Support (CDS) and describe the Shift-Left Approach with benefits."
      },
      {
        "id": "ism-m2-q3",
        "title": "M2 Q3: Explain how organizations plan & manage resources and leverage technology across the ITIL 4 Service Value System."
      },
      {
        "id": "ism-m2-q4",
        "title": "M2 Q4: Explain the Value Stream for New Services and the role of Change Enablement (Standard, Normal, Emergency changes)."
      },
      {
        "id": "ism-m2-q5",
        "title": "M2 Q5: Explain the practices supporting new services: Service Design, Software Dev & Mgmt, Service Validation & Testing, Release Management, and Deployment Management."
      },
      {
        "id": "ism-m2-q6",
        "title": "M2 Q6: Explain the User Support Value Stream covering Service Desk, Incident Management, and Problem Management."
      },
      {
        "id": "ism-m2-q7",
        "title": "M2 Q7: Explain Knowledge Management, Service Level Management (SLM), and Monitoring & Event Management in supporting live services."
      },
      {
        "id": "ism-m2-q8",
        "title": "M2 Q8: What is High-Velocity IT (HVIT)? Explain its 5 core objectives and the cultural mindset required to sustain it."
      },
      {
        "id": "ism-m2-q9",
        "title": "M2 Q9: Explain key technical and operational techniques used in High-Velocity IT (HVIT) alongside Continual Improvement."
      }
    ]
  },
  {
    "id": "nm2",
    "order": 5,
    "code": "NM-II",
    "shortName": "NM-II",
    "name": "Numerical Methods – II",
    "kind": "theory",
    "vertical": "Minor Theory (Maths)",
    "credits": 2,
    "hours": 30,
    "totalMarks": 50,
    "internalMarks": 20,
    "externalMarks": 30,
    "examDuration": "1 Hour",
    "paperPattern": "Attempt any 2 of 3 questions; each question has 3 of 4 sub-questions × 5M = 15M (covering Mod 1 & Mod 2)",
    "accentColor": "#0284c7",
    "badgeColor": "#e0f2fe",
    "summary": "Interpolation (Lagrange, Newton Divided Difference, Piecewise, Finite Difference Operators, Gregory-Newton Forward/Backward, Bivariate, Hermite, Least Squares) and ODE Initial Value Problems (Taylor, Lipschitz, Picard, Euler/Heun, RK2/RK4, Milne, Adams).",
    "quizCount": 24,
    "items": [
      {
        "id": "nm2-m1-q1",
        "title": "M1 Q1: Derive Lagrange’s Interpolation formula and solve a worked quadratic interpolation example."
      },
      {
        "id": "nm2-m1-q2",
        "title": "M1 Q2: Explain Newton’s Divided Difference Interpolation, state the Permanence Property, and solve a worked example."
      },
      {
        "id": "nm2-m1-q3",
        "title": "M1 Q3: Explain Piecewise Linear, Quadratic, and Cubic (Spline) Interpolation and solve a worked comparison example at $x = 2.4$."
      },
      {
        "id": "nm2-m1-q4",
        "title": "M1 Q4: Define the finite difference operators $E, \\Delta, \\nabla, \\delta, \\mu$, establish key identities linking them to $D = d/dx$, and construct a difference table."
      },
      {
        "id": "nm2-m1-q5",
        "title": "M1 Q5: State the Fundamental Theorem of Difference Calculus, define Factorial Notation $x^{(n)}$, and express $f(x) = x^3 - 2x^2 + 3x + 5$ in factorial form."
      },
      {
        "id": "nm2-m1-q6",
        "title": "M1 Q6: State Gregory-Newton Forward Difference Interpolation formula and solve a worked example for $y(0.5)$."
      },
      {
        "id": "nm2-m1-q7",
        "title": "M1 Q7: State Gregory-Newton Backward Difference Interpolation formula and solve a worked example for $y(2.5)$."
      },
      {
        "id": "nm2-m1-q8",
        "title": "M1 Q8: Explain Bivariate (Bilinear) Interpolation and Hermite Interpolation with formulas and worked numerical examples."
      },
      {
        "id": "nm2-m1-q9",
        "title": "M1 Q9: Explain Least Squares Curve Fitting (normal equations for linear and quadratic models) and solve a worked straight-line fitting problem."
      },
      {
        "id": "nm2-m2-q1",
        "title": "M2 Q1: Explain Taylor’s Series Method for solving 1st-order IVPs and compute $y(0.1)$ and $y(0.2)$ for $y' = x + y$, $y(0) = 1$."
      },
      {
        "id": "nm2-m2-q2",
        "title": "M2 Q2: Define the Lipschitz Condition, state the Existence & Uniqueness Theorem (Picard–Lindelöf) for 1st-order IVPs, and test worked examples."
      },
      {
        "id": "nm2-m2-q3",
        "title": "M2 Q3: Explain Picard’s Method of Successive Approximations and find the first three approximations for $y' = x + y^2$, $y(0) = 0$."
      },
      {
        "id": "nm2-m2-q4",
        "title": "M2 Q4: Explain Euler’s Method and Modified Euler’s (Heun’s) Method, and solve $y' = x + y$, $y(0) = 1$, $h = 0.1$ using both."
      },
      {
        "id": "nm2-m2-q5",
        "title": "M2 Q5: State the Runge-Kutta 2nd Order (RK2) and 4th Order (RK4) formulas and compute $y(0.1)$ for $y' = x + y$, $y(0) = 1$, $h = 0.1$."
      },
      {
        "id": "nm2-m2-q6",
        "title": "M2 Q6: Explain Milne’s Predictor-Corrector Method and compute $y(0.4)$ for $y' = x + y$ given four starting values."
      },
      {
        "id": "nm2-m2-q7",
        "title": "M2 Q7: Explain Adams-Bashforth-Moulton (ABM) Predictor-Corrector Method and compute $y(0.4)$ for $y' = x + y$ ($h = 0.1$)."
      }
    ]
  },
  {
    "id": "ee2",
    "order": 6,
    "code": "EE-II",
    "shortName": "EE-II",
    "name": "Environment Education – II",
    "kind": "theory",
    "vertical": "VEC Theory (GSCC Autonomous)",
    "credits": 2,
    "hours": 30,
    "totalMarks": 50,
    "internalMarks": 20,
    "externalMarks": 30,
    "examDuration": "1 Hour (Note: Handbook prints 1 hr rule / 2 hr table line — confirm college timetable)",
    "paperPattern": "Q1: Essay 10M (A or B) from Mod I • Q2: Essay 10M (A or B) from Mod II • Q3: Short Notes — any 2 of 4 (5M each = 10M) from Mod I & II",
    "accentColor": "#15803d",
    "badgeColor": "#dcfce7",
    "summary": "Solid Waste Management (classification, impacts, Mumbai landfills Deonar/Kanjurmarg/Mulund, MCGM/BMC ALM & Zero Waste schemes, citizen roles) and Agriculture & Industrial Sustainability (land degradation, food security, organic/drip/IPM, pollution, global warming, ozone, acid rain, green business & CSR).",
    "courseCodeNote": "Official GSCC Autonomous Course Code: GSBITVE121 (Board of Studies in Humanities, Malad West, Mumbai).",
    "quizCount": 20,
    "items": [
      {
        "id": "ee2-m1-q1",
        "title": "M1 Q1: Classify the various types and sources of Solid Waste and critically examine the health and environmental effects of solid waste pollution."
      },
      {
        "id": "ee2-m1-q2",
        "title": "M1 Q2: Discuss Solid Waste Management in Mumbai (Deonar, Kanjurmarg, Mulund) and evaluate the schemes and initiatives run by MCGM/BMC alongside citizen participation."
      },
      {
        "id": "ee2-m1-q3",
        "title": "M1 Q3: Write a Short Note on the Role of Citizens in Solid Waste Management in Urban and Rural Areas."
      },
      {
        "id": "ee2-m1-q4",
        "title": "M1 Q4: Write a Short Note on E-Waste and Biomedical Waste: Sources, Hazards, and Proper Disposal."
      },
      {
        "id": "ee2-m1-q5",
        "title": "M1 Q5: Write a Short Note on Advanced Locality Management (ALM) and Dry Waste Centres (DWCs) in Mumbai."
      },
      {
        "id": "ee2-m2-q1",
        "title": "M2 Q1: Examine the environmental problems associated with modern agriculture (land degradation, desertification, food security) and explain sustainable agricultural practices."
      },
      {
        "id": "ee2-m2-q2",
        "title": "M2 Q2: Analyze the environmental problems caused by industrial development (pollution, global warming, ozone depletion, acid rain) and explain sustainable industrial practices (Green Business, Green Consumerism, CSR)."
      },
      {
        "id": "ee2-m2-q3",
        "title": "M2 Q3: Write a Short Note on Uneven Food Production, Hunger, Malnutrition, and Food Security."
      },
      {
        "id": "ee2-m2-q4",
        "title": "M2 Q4: Write a Short Note on Green Business and Green Consumerism with real-world examples."
      },
      {
        "id": "ee2-m2-q5",
        "title": "M2 Q5: Write a Short Note on Corporate Social Responsibility (CSR) towards the Environment."
      },
      {
        "id": "ee2-m2-q6",
        "title": "M2 Q6: Write a Short Note on Loss of Agricultural Productivity, Land Degradation, and Desertification."
      },
      {
        "id": "ee2-m2-q7",
        "title": "M2 Q7: Write a Short Note on Sustainable Agricultural Practices (Organic Farming, Crop Rotation, Drip Irrigation, and IPM)."
      },
      {
        "id": "ee2-m2-q8",
        "title": "M2 Q8: Write a Short Note on Global Warming and Climate Change: Causes, Impacts, and Mitigation."
      },
      {
        "id": "ee2-m2-q9",
        "title": "M2 Q9: Write a Short Note on Ozone Layer Depletion: Causes, Harmful Effects, and the Montreal Protocol."
      },
      {
        "id": "ee2-m2-q10",
        "title": "M2 Q10: Write a Short Note on Acid Rain: Formation, Environmental Effects, and Control Measures."
      }
    ]
  },
  {
    "id": "dabi-cs-prac",
    "order": 7,
    "code": "DA&BI&CSP",
    "shortName": "DA&BI + CS Lab",
    "name": "DA&BI & Computer Security Practical",
    "kind": "practical",
    "vertical": "Major Practical",
    "credits": 2,
    "hours": 60,
    "totalMarks": 50,
    "internalMarks": 20,
    "externalMarks": 30,
    "examDuration": "2 Hours",
    "paperPattern": "Practical Slip — Q1: Mod 1 DA&BI (13M) • Q2: Mod 2 Computer Security (12M) • Q3: Journal & Viva (5M)",
    "accentColor": "#0369a1",
    "badgeColor": "#e0f2fe",
    "summary": "10 Data Analytics & BI labs (Excel OLAP/What-If/Lookups, Python Decision Tree, K-Means, Linear & Logistic Regression, ROLAP/MOLAP/HOLAP, Power BI Sales & Netflix) + 16 Computer Security labs (exact Packet Tracer IPs & Cisco IOS CLI for OSPF MD5, AAA, ACLs, IPv6 ACL, ZPF, DAI, IPS, L2 Security, VPN, ASA, SysInternals, Nmap, Wireshark).",
    "quizCount": 18,
    "items": [
      {
        "id": "dabi-lab-1",
        "title": "Lab 1: Import Data Warehouse Data & OLAP Cube in Excel (PivotTable & PivotChart)"
      },
      {
        "id": "dabi-lab-2",
        "title": "Lab 2: What-If Analysis (Goal Seek, Scenario Manager & Data Tables) in Excel"
      },
      {
        "id": "dabi-lab-3",
        "title": "Lab 3: Data Classification (Decision Tree & KNN) Using Python (scikit-learn)"
      },
      {
        "id": "dabi-lab-4",
        "title": "Lab 4: Data Clustering (K-Means + Elbow Method) Using Python"
      },
      {
        "id": "dabi-lab-5",
        "title": "Lab 5: Simple Linear Regression on Data Warehouse Data Using Python"
      },
      {
        "id": "dabi-lab-6",
        "title": "Lab 6: Logistic Regression on Data Warehouse Data Using Python"
      },
      {
        "id": "dabi-lab-7",
        "title": "Lab 7: Excel Lookups: VLOOKUP & HLOOKUP on Products Dataset"
      },
      {
        "id": "dabi-lab-8",
        "title": "Lab 8: Create Dimensional Cube (Fact & Dimension Tables) — ROLAP, MOLAP & HOLAP"
      },
      {
        "id": "dabi-lab-9",
        "title": "Lab 9: Power BI Dashboard on Sales Data (Scatter Chart, Cards, Slicers, KPIs)"
      },
      {
        "id": "dabi-lab-10",
        "title": "Lab 10: Power BI Dashboard on Netflix Content Dataset"
      },
      {
        "id": "cs-lab-1",
        "title": "Lab 21: Configure Cisco Routers for OSPF & MD5, NTP, Syslog & SSH Operations"
      },
      {
        "id": "cs-lab-2",
        "title": "Lab 22: Configure Local AAA Authentication & Authorization on Cisco Routers"
      },
      {
        "id": "cs-lab-3",
        "title": "Lab 23: Configuring Extended IPv4 ACLs (Numbered 100 & Named HTTP_ONLY)"
      },
      {
        "id": "cs-lab-4",
        "title": "Lab 25: Configure IP ACLs to Mitigate Attacks (VTY, Services & Anti-Spoofing)"
      },
      {
        "id": "cs-lab-5",
        "title": "Lab 24: Configuring IPv6 Access Control Lists (BLOCK-HTTP & BLOCK-ICMP)"
      },
      {
        "id": "cs-lab-6",
        "title": "Lab 26: Configuring a Zone-Based Policy Firewall (ZPF) on R3"
      },
      {
        "id": "cs-lab-7",
        "title": "Lab 27: DHCP Snooping and Dynamic ARP Inspection (DAI)"
      },
      {
        "id": "cs-lab-8",
        "title": "Lab 28: Configure Cisco IOS Intrusion Prevention System (IPS) via CLI"
      },
      {
        "id": "cs-lab-9",
        "title": "Lab 29: Implementing Layer 2 Security (STP Root Guard, PortFast & Port Security)"
      },
      {
        "id": "cs-lab-10",
        "title": "Lab 30: Implementing Layer 2 VLAN Security (Trunk Hardening & Native VLAN)"
      },
      {
        "id": "cs-lab-11",
        "title": "Lab 31: Configure and Verify a Site-to-Site IPsec VPN Using CLI"
      },
      {
        "id": "cs-lab-12",
        "title": "Lab 32: Configuring Cisco ASA 5505/5506 Basic Settings & Firewall Using CLI"
      },
      {
        "id": "cs-lab-13",
        "title": "Lab 33: Exploring Processes, Threads, Handles & Registry (Windows SysInternals Suite)"
      },
      {
        "id": "cs-lab-14",
        "title": "Lab 34: Port Scanning & Service Detection with Nmap"
      },
      {
        "id": "cs-lab-15",
        "title": "Lab 35: Wireshark: Observing TCP 3-Way Handshake & Examining UDP DNS Capture"
      },
      {
        "id": "cs-lab-16",
        "title": "Lab 36: Wireshark: Examining Plaintext FTP and TFTP Captures"
      }
    ]
  },
  {
    "id": "cloud-testing-prac",
    "order": 8,
    "code": "CCATT",
    "shortName": "Cloud + Testing Lab",
    "name": "Cloud Computing & Testing Tools Practical",
    "kind": "practical",
    "vertical": "Major Practical",
    "credits": 2,
    "hours": 60,
    "totalMarks": 50,
    "internalMarks": 20,
    "externalMarks": 30,
    "examDuration": "2 Hours",
    "paperPattern": "Practical Slip — Q1: Mod 1 Cloud/CloudSim (13M) • Q2: Mod 2 Testing Tools (12M) • Q3: Journal & Viva (5M)",
    "accentColor": "#7c3aed",
    "badgeColor": "#f3e8ff",
    "summary": "12 Cloud & Virtualization labs (VMware ESXi, Xen Server, Hyper-V, CloudSim setup/DC/VM/Scheduling/Cloudlet/Multi-DC/Metrics + SVG CloudSim Architecture) + 10 Software Testing Tools labs (Selenium IDE/RC/WebDriver, AutoIT, TestNG, JUnit, NUnit + JMeter, Cucumber BDD, SoapUI/Postman).",
    "quizCount": 16,
    "items": [
      {
        "id": "cc-lab-1",
        "title": "Lab 1: VMware ESXi Server Installation & VM Creation"
      },
      {
        "id": "cc-lab-2",
        "title": "Lab 2: Implementing Virtual Machines on Xen Server (Type-1 Paravirtualization)"
      },
      {
        "id": "cc-lab-3",
        "title": "Lab 3: Native Virtualization Using Microsoft Hyper-V"
      },
      {
        "id": "cc-lab-4",
        "title": "Lab 4: Installation & Setup of CloudSim Environment (JDK + Eclipse + JARs)"
      },
      {
        "id": "cc-lab-5",
        "title": "Lab 5: Create & Simulate a Cloud Data Center in CloudSim"
      },
      {
        "id": "cc-lab-6",
        "title": "Lab 6: Create Virtual Machines (VMs) in CloudSim"
      },
      {
        "id": "cc-lab-7",
        "title": "Lab 7: VM Scheduling in CloudSim (Time-Shared vs Space-Shared)"
      },
      {
        "id": "cc-lab-8",
        "title": "Lab 8: Cloudlet Creation & Execution in CloudSim"
      },
      {
        "id": "cc-lab-9",
        "title": "Lab 9: Task Scheduling Simulation (Round-Robin / FCFS / SJF) in CloudSim"
      },
      {
        "id": "cc-lab-10",
        "title": "Lab 10: Simulation of Multiple Distributed Data Centers in CloudSim"
      },
      {
        "id": "cc-lab-11",
        "title": "Lab 11: Performance Analysis of Cloud Simulation (Time, CPU, Cost & Utilization)"
      },
      {
        "id": "cc-lab-12",
        "title": "Lab 12: Study of CloudSim Layered Architecture"
      },
      {
        "id": "tt-lab-13",
        "title": "Lab 13: Selenium IDE — Record Login Test, Add Assertions & Export to Java"
      },
      {
        "id": "tt-lab-14",
        "title": "Lab 14: Selenium RC — Setup & Registration Form Automation"
      },
      {
        "id": "tt-lab-15",
        "title": "Lab 15: Creating JUnit Tests in Eclipse (Web Search Verification)"
      },
      {
        "id": "tt-lab-16",
        "title": "Lab 16: Selenium WebDriver — Checkout Automation, Waits & Screenshots"
      },
      {
        "id": "tt-lab-17",
        "title": "Lab 17: Handling Native File Upload Dialog Using AutoIT + Selenium WebDriver"
      },
      {
        "id": "tt-lab-18",
        "title": "Lab 18: Setting Up TestNG Framework (Annotations & testng.xml)"
      },
      {
        "id": "tt-lab-19",
        "title": "Lab 19: Unit Testing a Java Calculator Class with JUnit"
      },
      {
        "id": "tt-lab-20",
        "title": "Lab 20: Unit Testing with NUnit (.NET) & Load Testing with Apache JMeter"
      },
      {
        "id": "tt-lab-21",
        "title": "Lab 21: Behavior-Driven Development (BDD) with Cucumber (Gherkin + Java)"
      },
      {
        "id": "tt-lab-22",
        "title": "Lab 22: REST API Functional & Load Testing with Postman / SoapUI"
      }
    ]
  },
  {
    "id": "gis-prac",
    "order": 9,
    "code": "GISP",
    "shortName": "GIS Lab",
    "name": "Geographical Information System Practical",
    "kind": "practical",
    "vertical": "Elective Practical",
    "credits": 2,
    "hours": 60,
    "totalMarks": 50,
    "internalMarks": 20,
    "externalMarks": 30,
    "examDuration": "2 Hours",
    "paperPattern": "Practical Slip — Q1: Mod 1 Vector/QGIS (13M) • Q2: Mod 2 Raster/Apps (12M) • Q3: Journal & Viva (5M) • Certified Journal Compulsory",
    "accentColor": "#059669",
    "badgeColor": "#d1fae5",
    "summary": "Complete 19-practical QGIS 3.40 manual: 12 Vector & Layout labs (installation, navigation, symbology, attributes, labeling, classification, print layouts, choropleth, digitizing, topology, CRS/buffer/network analysis) + 7 Raster & Application labs (DEM styling, slope/aspect/hillshade, clip/merge, polygonize/rasterize, QuickOSM & Georeferencer, base map & forestry NDVI).",
    "quizCount": 16,
    "items": [
      {
        "id": "gis-lab-1",
        "title": "Lab 1: QGIS 3.40 Installation & Interface Overview"
      },
      {
        "id": "gis-lab-2",
        "title": "Lab 2: Navigating Map Canvas & Basic Tools"
      },
      {
        "id": "gis-lab-3",
        "title": "Lab 3: Symbology & Layer Styling (Save .qml Style)"
      },
      {
        "id": "gis-lab-4",
        "title": "Lab 4: Working with Vector Attributes (Filter, Field Calculator & Stats)"
      },
      {
        "id": "gis-lab-5",
        "title": "Lab 5: Labeling Vector Data (Single & Rule-Based + Buffer Halo)"
      },
      {
        "id": "gis-lab-6",
        "title": "Lab 6: Vector Data Classification (Categorized & Graduated: Jenks, Quantile)"
      },
      {
        "id": "gis-lab-7",
        "title": "Lab 7: Creating a Static Print Layout (Title, Legend, Scale Bar, North Arrow)"
      },
      {
        "id": "gis-lab-8",
        "title": "Lab 8: Dynamic Print Layout (Multiple Map Views, Overview Map) & Export"
      },
      {
        "id": "gis-lab-9",
        "title": "Lab 9: Thematic Mapping — Normalized Choropleth Map"
      },
      {
        "id": "gis-lab-10",
        "title": "Lab 10: Creating New Vector Layers & Manual Digitizing (GeoPackage)"
      },
      {
        "id": "gis-lab-11",
        "title": "Lab 11: Feature Topology Rules & Snapping Options"
      },
      {
        "id": "gis-lab-12",
        "title": "Lab 12: Vector Analysis (Reprojection, Buffer/Clip/Intersect, Network & Spatial Stats)"
      },
      {
        "id": "gis-lab-13",
        "title": "Lab 13: Loading & Styling Raster Data (DEM & Satellite Imagery)"
      },
      {
        "id": "gis-lab-14",
        "title": "Lab 14: Terrain Analysis (Slope, Aspect & Hillshade from DEM)"
      },
      {
        "id": "gis-lab-15",
        "title": "Lab 15: Raster Operations (Clip Raster by Mask/Extent & Merge/Mosaic)"
      },
      {
        "id": "gis-lab-16",
        "title": "Lab 16: Raster to Vector Conversion (Polygonize & Rasterize)"
      },
      {
        "id": "gis-lab-17",
        "title": "Lab 17: Installing & Using Essential Plugins (QuickOSM & Georeferencer)"
      },
      {
        "id": "gis-lab-18",
        "title": "Lab 18: Creating a Base Map, Analyzing & Printing the Final Map"
      },
      {
        "id": "gis-lab-19",
        "title": "Lab 19: Forestry Application with GIS (Forest Cover Mapping & NDVI)"
      }
    ]
  },
  {
    "id": "nm2-prac",
    "order": 10,
    "code": "6PM1",
    "shortName": "6PM1 (NM-II Lab)",
    "name": "Practical Based on Numerical Methods – II (6PM1)",
    "kind": "practical",
    "vertical": "Minor Practical (Maths)",
    "credits": 2,
    "hours": 60,
    "totalMarks": 50,
    "internalMarks": 20,
    "externalMarks": 30,
    "examDuration": "2 Hours",
    "paperPattern": "Q1: Any 5 of 8 MCQs (15M: 4 Mod 1 + 4 Mod 2 × 3M) • Q2: Any 2 of 4 Problems (10M: 2 Mod 1 + 2 Mod 2 × 5M) • Journal (5M)",
    "accentColor": "#0e7490",
    "badgeColor": "#cffafe",
    "summary": "15 complete Numerical Methods practicals (8 Interpolation + 7 ODE IVP), each with Formula Box, Scientific Calculator Step-by-Step Solved Example, copyable Python implementation, and Viva Q&A — plus a dedicated 24-MCQ Practice Bank (12 Mod 1 + 12 Mod 2).",
    "quizCount": 24,
    "items": [
      {
        "id": "p6-lab-1",
        "title": "Lab 1: Lagrange’s Interpolation"
      },
      {
        "id": "p6-lab-2",
        "title": "Lab 2: Newton’s Divided Difference Interpolation"
      },
      {
        "id": "p6-lab-3",
        "title": "Lab 3: Piecewise Interpolation (Linear & Quadratic)"
      },
      {
        "id": "p6-lab-4",
        "title": "Lab 4: Gregory-Newton Forward & Backward Difference Interpolation"
      },
      {
        "id": "p6-lab-5",
        "title": "Lab 5: Fundamental Theorem of Difference Calculus & Factorial Notation"
      },
      {
        "id": "p6-lab-6",
        "title": "Lab 6: Bivariate (Bilinear) Interpolation"
      },
      {
        "id": "p6-lab-7",
        "title": "Lab 7: Hermite Interpolation"
      },
      {
        "id": "p6-lab-8",
        "title": "Lab 8: Least Square Approximation (Linear & Quadratic Fit)"
      },
      {
        "id": "p6-lab-9",
        "title": "Lab 9: Taylor’s Series Method"
      },
      {
        "id": "p6-lab-10",
        "title": "Lab 10: Lipschitz Condition & Uniqueness Verification"
      },
      {
        "id": "p6-lab-11",
        "title": "Lab 11: Picard’s Method of Successive Approximations"
      },
      {
        "id": "p6-lab-12",
        "title": "Lab 12: Euler’s Method & Modified Euler’s (Heun’s) Method"
      },
      {
        "id": "p6-lab-13",
        "title": "Lab 13: Runge-Kutta 2nd Order (RK2) & 4th Order (RK4)"
      },
      {
        "id": "p6-lab-14",
        "title": "Lab 14: Milne’s Predictor-Corrector Method"
      },
      {
        "id": "p6-lab-15",
        "title": "Lab 15: Adams-Bashforth-Moulton (ABM) Predictor-Corrector Method"
      }
    ]
  }
];
