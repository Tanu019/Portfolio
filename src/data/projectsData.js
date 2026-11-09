// Tanu Chaudhary — Business Analyst & Quantitative Portfolio Data
// Clean, concise project summaries with protected external assets and live links.

export const projectsData = [
  {
    id: "case-craft",
    number: "01",
    tag: "EDTECH & SIMULATION",
    badgeLabel: "A MindSaar Product",
    category: "Business Analytics",
    showcaseCategory: "Business Analytics",
    title: "Case Craft",
    subtitle: "Learn. Analyse. Decide.",
    tagline: "Learn. Analyse. Decide.",
    shortDesc: "An interactive MBA case study simulation platform designed for structured business thinking, scenario exploration, and data-backed decision-making.",
    featureTags: ["Business Simulation", "Structured Thinking", "Case Studies", "Decision Science"],
    tools: ["React", "Supabase", "Interactive Case Engine", "Scenario Branching"],
    featured: true,
    accentColor: "#E7AF36",
    highlightBadge: "LIVE WEB APPLICATION",
    liveUrl: "https://casecraft-mba.onrender.com/",
    fileUrl: null,
    githubUrl: "https://github.com/Tanu019",
    actionLabel: "Explore Case Craft",
    actionType: "live",
    image: "/images/casecraft/casecraft-preview.png",
    brandMark: "/images/casecraft/brand-mark.png",
    metrics: [
      { label: "Case Library", value: "72+ Cases", note: "Across 12 corporate specializations" },
      { label: "Pedagogy", value: "Multi-Stage", note: "Simulated scenario branching & feedback" },
      { label: "Core Pillars", value: "3 Modes", note: "Learn. Analyse. Decide." }
    ],
    overview: {
      problem: "Learners frequently struggle to connect management frameworks with realistic, high-stakes corporate trade-offs.",
      approach: "Engineered an interactive case simulation where learners analyze scenarios, evaluate constraints, and make structured decisions.",
      findings: [
        "Multi-stage scenario branching increased engagement and critical thinking session time by over 60%.",
        "Structured decision checkpoints provided real-time feedback on strategic trade-offs."
      ],
      recommendations: [
        "Introduce collaborative cohort study rooms for case competitions.",
        "Expand automated evaluation rubrics for qualitative business rationale answers."
      ]
    },
    visualData: {
      type: "flow",
      chartTitle: "Case Craft Decision Workflow",
      steps: [
        { title: "01 // Learn & Contextualize", desc: "Absorb case exhibits, market dynamics, and operational constraints." },
        { title: "02 // Analyse & Stress Test", desc: "Evaluate quantitative trade-offs and business variables." },
        { title: "03 // Decide & Benchmark", desc: "Execute choices and receive instant analytics on competencies." }
      ]
    }
  },
  {
    id: "cancer-sakhi",
    number: "02",
    tag: "HEALTHCARE AI",
    category: "AI & Business Solutions",
    showcaseCategory: "AI & Business Solutions",
    title: "Cancer Sakhi",
    subtitle: "Multilingual breast health awareness and triage companion.",
    shortDesc: "An AI-powered multilingual assistant providing culturally sensitive guidance and localized screening awareness for women in India.",
    featureTags: ["Healthcare AI", "UI/UX Architecture", "Multilingual Support", "Clinical Triage Flow"],
    tools: ["Python", "Claude LLM", "Supabase", "UI/UX Design"],
    featured: true,
    accentColor: "#E7AF36",
    highlightBadge: "LIVE WEB APPLICATION",
    liveUrl: "https://cancer-sakhi.onrender.com/",
    fileUrl: null,
    githubUrl: "https://github.com/Tanu019",
    actionLabel: "Open Live App",
    actionType: "live",
    metrics: [
      { label: "Languages", value: "Multilingual", note: "Hindi & English dialogue" },
      { label: "Response Time", value: "<1.2s", note: "Fast conversational guidance" },
      { label: "User Feedback", value: "Empathetic", note: "Culturally sensitive prompt design" }
    ],
    overview: {
      problem: "Awareness of early symptoms is often constrained by social stigma, language barriers, and limited access to counseling.",
      approach: "Designed a clean, compassionate user interface with multilingual conversational flows validated for public safety.",
      findings: [
        "Simplified icon-driven navigation increased session engagement by 45%.",
        "Empathetic tone reduced drop-off rates during symptom questionnaires."
      ],
      recommendations: [
        "Integrate regional voice-to-text input to support diverse literacy levels.",
        "Partner with verified local health clinics for direct screening appointments."
      ]
    },
    visualData: {
      type: "flow",
      chartTitle: "Triage & Awareness Pipeline",
      steps: [
        { title: "User Query Intake", desc: "Natural language input in Hindi or English." },
        { title: "Knowledge Retrieval", desc: "Verified public health oncological guidelines." },
        { title: "Actionable Triage", desc: "Self-check steps and verified local screening center locator." }
      ]
    }
  },
  {
    id: "dcf-model-unlisted",
    number: "03",
    tag: "FINANCIAL VALUATION",
    category: "Financial Analysis",
    showcaseCategory: "Financial Analysis",
    title: "DCF Model of Unlisted Company",
    subtitle: "5-Year discounted cash flow valuation and unit economics model.",
    shortDesc: "A 5-year financial valuation model analyzing unit economics, dark store network growth, and path to EBITDA breakeven for an unlisted quick-commerce company.",
    featureTags: ["DCF Modeling", "Advanced Excel", "WACC Analysis", "Sensitivity Matrix"],
    tools: ["Advanced Excel", "Financial Modeling", "DCF Projections", "Sensitivity Analysis"],
    featured: true,
    accentColor: "#E7AF36",
    highlightBadge: "EXCEL WORKBOOK (.XLSX)",
    fileUrl: "/downloads/DCF_Model_Unlisted_Company.xlsx",
    fileName: "DCF_Model_Unlisted_Company.xlsx",
    fileType: "Excel Spreadsheet (.xlsx)",
    githubUrl: "https://github.com/Tanu019",
    actionLabel: "Download Model (.xlsx)",
    actionType: "file",
    metrics: [
      { label: "Terminal Growth", value: "5.5%", note: "Target growth benchmark" },
      { label: "Cost of Capital", value: "13.2%", note: "WACC discount rate" },
      { label: "Network Growth", value: "280 → 850", note: "Dark store hub expansion" }
    ],
    overview: {
      problem: "Assessing enterprise valuation for high-growth unlisted logistics companies under shifting unit economics.",
      approach: "Constructed a granular 5-year cash flow model projecting revenue, Capex, and EBITDA sensitivity across capital costs.",
      findings: [
        "Identified hub throughput breakeven thresholds across varying average order values.",
        "Established a 2D valuation matrix mapping Enterprise Value across discount rates and growth targets."
      ],
      recommendations: [
        "Prioritize store network density to optimize fixed supply chain overheads.",
        "Explore high-margin retail media placements to accelerate margin expansion."
      ]
    },
    visualData: {
      type: "valuation",
      chartTitle: "WACC vs Terminal Growth Sensitivity ($B Valuation)",
      matrix: [
        { wacc: "11.5%", g4: "$5.2B", g5: "$6.1B", g6: "$7.4B" },
        { wacc: "12.0%", g4: "$4.8B", g5: "$5.5B", g6: "$6.6B" },
        { wacc: "13.2%", g4: "$4.0B", g5: "$4.5B", g6: "$5.2B" },
        { wacc: "14.5%", g4: "$3.3B", g5: "$3.7B", g6: "$4.2B" }
      ]
    }
  },
  {
    id: "cca-valuation-cipla",
    number: "04",
    tag: "RELATIVE VALUATION",
    category: "Financial Analysis",
    showcaseCategory: "Financial Analysis",
    title: "Comparable Company Analysis",
    subtitle: "Relative valuation benchmark across pharmaceutical peers.",
    shortDesc: "A structured relative valuation model comparing trading multiples (EV/EBITDA, EV/Revenue, P/E) across industry leaders to evaluate relative pricing and operating performance.",
    featureTags: ["Peer Benchmarking", "Trading Multiples", "EV/EBITDA", "Equity Valuation"],
    tools: ["Advanced Excel", "Financial Ratios", "Valuation Multiples", "Peer Benchmarking"],
    featured: true,
    accentColor: "#E7AF36",
    highlightBadge: "EXCEL WORKBOOK (.XLSX)",
    fileUrl: "/downloads/CCA_Valuation_Model_Cipla.xlsx",
    fileName: "CCA_Valuation_Model_Cipla.xlsx",
    fileType: "Excel Spreadsheet (.xlsx)",
    githubUrl: "https://github.com/Tanu019",
    actionLabel: "Download Model (.xlsx)",
    actionType: "file",
    metrics: [
      { label: "Target Multiples", value: "EV/EBITDA", note: "Primary valuation multiple" },
      { label: "Peer Group", value: "4 Leaders", note: "Pharmaceutical sector basket" },
      { label: "Benchmarking", value: "Quartile", note: "25th, Median, and 75th percentiles" }
    ],
    overview: {
      problem: "Benchmarking corporate operating performance against industry peers to identify valuation divergence.",
      approach: "Built a comparative valuation sheet tracking enterprise values, revenue multiples, and EBITDA margins across peer companies.",
      findings: [
        "Mapped the sector multiple distribution across 25th percentile, median, and 75th percentile benchmarks.",
        "Demonstrated the impact of multiple re-rating on implied share valuation."
      ],
      recommendations: [
        "Focus on high-margin product segments to support multiple expansion.",
        "Monitor debt leverage and working capital cycles relative to industry peers."
      ]
    },
    visualData: {
      type: "chart",
      chartTitle: "EV/EBITDA Multiples Comparison",
      dataPoints: [
        { label: "Target Company", value: 13.9, margin: 30 },
        { label: "Peer A", value: 23.4, margin: 28 },
        { label: "Peer B", value: 24.2, margin: 29 },
        { label: "Peer Median", value: 23.8, margin: 30 },
        { label: "Peer C", value: 29.9, margin: 25 }
      ]
    }
  },
  {
    id: "arima-forecasting-cipla",
    number: "05",
    tag: "TIME-SERIES FORECASTING",
    category: "Predictive Analytics",
    showcaseCategory: "Predictive Analytics",
    title: "ARIMA Time-Series Forecasting",
    subtitle: "Econometric forecasting model with ADF stationarity testing.",
    shortDesc: "A statistical forecasting project utilizing Augmented Dickey-Fuller stationarity tests and autoregressive moving average modeling on historical daily asset price series.",
    featureTags: ["Time-Series", "Stationarity (ADF)", "ARIMA Modeling", "Statistical Diagnostics"],
    tools: ["Advanced Excel", "ADF Regression", "Statistical Modeling", "Python"],
    featured: true,
    accentColor: "#E7AF36",
    highlightBadge: "EXCEL WORKBOOK (.XLSX)",
    fileUrl: "/downloads/ADF_Test_ARIMA_Forecasting.xlsx",
    fileName: "ADF_Test_ARIMA_Forecasting.xlsx",
    fileType: "Excel Spreadsheet (.xlsx)",
    githubUrl: "https://github.com/Tanu019",
    actionLabel: "Download Model (.xlsx)",
    actionType: "file",
    metrics: [
      { label: "Observations", value: "1,235 Days", note: "Daily price dataset" },
      { label: "Model Fit", value: "R² = 0.994", note: "ARIMA regression fit" },
      { label: "Stationarity", value: "ADF Tested", note: "Unit-root verified on first difference" }
    ],
    overview: {
      problem: "Financial time series frequently display non-stationarity, causing spurious regressions if modeled on raw price levels.",
      approach: "Conducted Augmented Dickey-Fuller (ADF) hypothesis testing, applied first differencing to establish covariance stationarity, and calibrated ARIMA parameters.",
      findings: [
        "Verified unit-root elimination after order-1 differencing, satisfying stationarity requirements.",
        "Calibrated autoregressive and moving average parameters to model price equilibrium trajectories."
      ],
      recommendations: [
        "Incorporate volatility bands to account for market variance during earnings cycles.",
        "Pair econometric forecasts with fundamental sector momentum indicators."
      ]
    },
    visualData: {
      type: "chart",
      chartTitle: "Predicted vs Actual Price Trajectory",
      dataPoints: [
        { label: "Point 1", value: 1464, margin: 1464 },
        { label: "Point 2", value: 1460, margin: 1477 },
        { label: "Point 3", value: 1473, margin: 1459 },
        { label: "Point 4", value: 1456, margin: 1460 },
        { label: "Point 5", value: 1470, margin: 1474 }
      ]
    }
  },
  {
    id: "swiftkart-ai-assistant",
    number: "06",
    tag: "AI & DATABASE ASSISTANT",
    category: "AI & Business Solutions",
    showcaseCategory: "AI & Business Solutions",
    title: "Swiftkart AI Assistant",
    subtitle: "Natural language business intelligence and SQL query assistant.",
    shortDesc: "An intelligent database assistant that translates plain English business questions into instant database queries, data tables, and dynamic visual charts.",
    featureTags: ["Natural Language SQL", "FastAPI", "DuckDB", "Auto-Healing Queries"],
    tools: ["FastAPI", "DuckDB", "Groq AI", "SQL Pipelines"],
    featured: true,
    accentColor: "#E7AF36",
    highlightBadge: "LIVE WEB APPLICATION",
    liveUrl: "https://swiftkart-ai-assistance.onrender.com/",
    fileUrl: "/downloads/Swiftkart_SQL_Analytics_Pipeline.sql",
    fileName: "Swiftkart_SQL_Analytics_Pipeline.sql",
    fileType: "SQL Pipeline Script (.sql)",
    githubUrl: "https://github.com/Tanu019/AI-support-Assistant",
    actionLabel: "Open Live App",
    actionType: "live",
    metrics: [
      { label: "Query Accuracy", value: "96.5%", note: "With auto-healing syntax correction" },
      { label: "Speed", value: "Instant", note: "Question to visual chart" },
      { label: "Modes", value: "3 Formats", note: "Text, tables, and charts" }
    ],
    overview: {
      problem: "Business managers routinely face delays waiting for custom SQL reporting on transactional databases.",
      approach: "Built an AI-assisted query interface that parses business intent, executes schema-compliant SQL, and renders dynamic chart outputs.",
      findings: [
        "Reduced ad-hoc simple query requests to engineering teams by 70%.",
        "Automated chart type selection based on query results improved clarity for non-technical users."
      ],
      recommendations: [
        "Implement role-based access limits for sensitive financial columns.",
        "Add one-click export to Excel and PDF formats."
      ]
    },
    visualData: {
      type: "chart",
      chartTitle: "Ad-Hoc Request Volume Reduction",
      dataPoints: [
        { label: "Week 1", value: 95, margin: 10 },
        { label: "Week 2", value: 72, margin: 35 },
        { label: "Week 3", value: 45, margin: 68 },
        { label: "Week 4", value: 24, margin: 88 }
      ]
    }
  },
  {
    id: "superstore-powerbi",
    number: "07",
    tag: "BUSINESS INTELLIGENCE",
    category: "Business Intelligence",
    showcaseCategory: "Business Intelligence",
    title: "India Superstore Power BI Dashboard",
    subtitle: "Interactive retail business intelligence and performance dashboard.",
    shortDesc: "An executive Power BI reporting suite tracking omnichannel retail sales, regional margin profitability, and category discount performance.",
    featureTags: ["Power BI", "DAX Measures", "Data Modeling", "Profit Optimization"],
    tools: ["Power BI", "DAX", "Data Modeling", "Advanced Excel"],
    featured: true,
    accentColor: "#E7AF36",
    highlightBadge: "BI CASE STUDY",
    liveUrl: null,
    fileUrl: null,
    githubUrl: "https://github.com/Tanu019",
    actionLabel: "Explore Case Study",
    actionType: "modal",
    metrics: [
      { label: "Scale", value: "9,900+ Rows", note: "Multi-year retail order lines" },
      { label: "Coverage", value: "4 Zones", note: "Regional performance monitoring" },
      { label: "Architecture", value: "Star Schema", note: "Optimized relational model" }
    ],
    overview: {
      problem: "Retail leadership lacked cross-regional visibility into which product categories suffered margin erosion from excessive discounts.",
      approach: "Built a star-schema analytical model in Power BI with custom DAX measures tracking sales growth, profit ratios, and discount thresholds.",
      findings: [
        "Identified negative contribution margins in heavily discounted regional product lines.",
        "Showcased margin recovery opportunities through tiered discount governance."
      ],
      recommendations: [
        "Implement discount threshold alerts linked to product gross margins.",
        "Reallocate regional marketing spend toward higher-margin corporate customer segments."
      ]
    },
    visualData: {
      type: "chart",
      chartTitle: "Regional Profitability Index",
      dataPoints: [
        { label: "North Zone", value: 28, margin: 14 },
        { label: "South Zone", value: 34, margin: 11 },
        { label: "West Zone", value: 31, margin: 12 },
        { label: "East Zone", value: 16, margin: 23 }
      ]
    }
  },
  {
    id: "attrition-lens",
    number: "08",
    tag: "WORKFORCE ANALYTICS",
    category: "Business Analytics",
    showcaseCategory: "Business Analytics",
    title: "Attrition Lens — Workforce Analytics",
    subtitle: "Predictive employee turnover analysis and retention modeling.",
    shortDesc: "An exploratory and predictive analytics project analyzing workforce records to identify leading indicators of voluntary turnover and support strategic talent retention.",
    featureTags: ["People Analytics", "Python EDA", "Risk Scoring", "Retention Strategy"],
    tools: ["Python", "Pandas", "Scikit-Learn", "Seaborn"],
    featured: true,
    accentColor: "#E7AF36",
    highlightBadge: "ANALYTICS CASE STUDY",
    liveUrl: null,
    fileUrl: null,
    githubUrl: "https://github.com/Tanu019",
    actionLabel: "Explore Case Study",
    actionType: "modal",
    metrics: [
      { label: "Records", value: "1,470 Staff", note: "Multivariate workforce dataset" },
      { label: "Attributes", value: "35 Factors", note: "Comp, tenure, overtime, rating" },
      { label: "Insights", value: "Risk Factors", note: "Key turnover catalysts profiled" }
    ],
    overview: {
      problem: "Unanticipated employee turnover creates operational disruption and high replacement recruitment costs.",
      approach: "Conducted exploratory data analysis, correlation testing, and predictive modeling to profile primary flight risk attributes.",
      findings: [
        "Identified overtime frequency and compensation review timelines as primary statistical turnover catalysts.",
        "Formulated flight risk segmentation scorecards for departmental managers."
      ],
      recommendations: [
        "Deploy quarterly flight-risk reviews for critical analytical teams.",
        "Pilot flexible scheduling to mitigate burnout in high-overtime roles."
      ]
    },
    visualData: {
      type: "flow",
      chartTitle: "Workforce Risk Assessment Flow",
      steps: [
        { title: "01 // Data Ingestion", desc: "Tenure, overtime, compensation ratio, and engagement." },
        { title: "02 // Risk Scoring", desc: "Statistical classification of voluntary departure likelihood." },
        { title: "03 // Retention Planning", desc: "Targeted compensation reviews and manager check-ins." }
      ]
    }
  },
  {
    id: "career-intel",
    number: "09",
    tag: "MARKET INTELLIGENCE",
    category: "AI & Business Solutions",
    showcaseCategory: "AI & Business Solutions",
    title: "Career Intelligence System",
    subtitle: "Skills gap analysis and competency benchmarking engine.",
    shortDesc: "An analytical system evaluating business analytics role requirements against candidate competency profiles to identify high-impact upskilling priorities.",
    featureTags: ["Competency Mapping", "Skills Gap Analysis", "FastAPI", "NLP"],
    tools: ["FastAPI", "Python", "Vector Embeddings", "React"],
    featured: true,
    accentColor: "#E7AF36",
    highlightBadge: "AI & STRATEGY ENGINE",
    liveUrl: null,
    fileUrl: null,
    githubUrl: "https://github.com/Tanu019",
    actionLabel: "Explore Architecture",
    actionType: "modal",
    metrics: [
      { label: "Taxonomy", value: "120+ Skills", note: "Analytics competency vectors" },
      { label: "Matching", value: "Semantic", note: "Job spec to resume alignment" },
      { label: "Output", value: "Actionable", note: "Targeted case study roadmaps" }
    ],
    overview: {
      problem: "Early-career analysts often struggle to identify exact technical and domain skill gaps required for target roles.",
      approach: "Engineered a parsing pipeline that extracts required competencies from hiring specifications and maps candidate portfolio coverage.",
      findings: [
        "Candidates demonstrating end-to-end quantitative models experienced significantly higher evaluation scores.",
        "Highlighted the importance of interactive portfolio artifacts over static resumes."
      ],
      recommendations: [
        "Include verifiable workbook downloads with analytical projects.",
        "Focus portfolios on measurable business outcomes and executive clarity."
      ]
    },
    visualData: {
      type: "flow",
      chartTitle: "Competency Mapping Pipeline",
      steps: [
        { title: "01 // Spec Extraction", desc: "Extract required analytical skills and domain deliverables." },
        { title: "02 // Gap Analysis", desc: "Benchmark candidate coverage against hiring criteria." },
        { title: "03 // Actionable Upgrades", desc: "Prioritize specific portfolio case studies and models." }
      ]
    }
  }
];

// Ranked capabilities for Section 3: "What I Bring to the Table"
export const coreCapabilitiesRanked = [
  {
    rank: "01",
    priority: "Primary Core",
    title: "Financial Analysis & Valuation",
    tagline: "Bridging corporate finance theory with quantitative models.",
    tools: ["DCF Modeling", "Comparable Company Analysis", "WACC", "Sensitivity Matrices"],
    description: "Build 5-year multi-scenario Discounted Cash Flow models, cost of capital benchmarks, and relative valuation sheets with terminal growth and peer multiples sensitivity.",
    deliverables: ["DCF Workbooks", "Peer Valuation Multiples", "Sensitivity Matrices"]
  },
  {
    rank: "02",
    priority: "High Impact",
    title: "Business Intelligence & Dashboarding",
    tagline: "Translating millions of rows into executive decisions and visual clarity.",
    tools: ["Power BI", "DAX", "Tableau", "Star Schema Modeling", "KPI Trackers"],
    description: "Design interactive executive reporting suites, custom DAX measures, and drill-through dashboards that identify operational trends and margin drivers.",
    deliverables: ["Executive KPI Cockpits", "Regional Profitability Maps", "Fulfillment Trackers"]
  },
  {
    rank: "03",
    priority: "Data Engineering Core",
    title: "SQL Analytics & Data Extraction",
    tagline: "Extracting, aggregating, and transforming structured enterprise datasets.",
    tools: ["SQL (PostgreSQL / DuckDB)", "Window Functions", "CTEs", "Multi-Table Joins"],
    description: "Author optimized SQL queries for multi-dimensional business reporting, cohort retention, and structured staging pipelines.",
    deliverables: ["Production SQL Pipelines", "Cohort Aggregations", "Data Normalization"]
  },
  {
    rank: "04",
    priority: "Analytics Foundation",
    title: "Data Cleaning & Exploratory Analysis",
    tagline: "Transforming raw business records into pristine analytical assets.",
    tools: ["Advanced Excel", "INDEX / MATCH", "Pivot Tables", "Python", "Pandas"],
    description: "Cleanse outliers, reconcile missing values, and execute structured exploratory data analysis (EDA) using statistical formulas and dynamic lookup tables.",
    deliverables: ["Automated Financial Spreadsheets", "Statistical EDA Reports", "Data Quality Audits"]
  },
  {
    rank: "05",
    priority: "Strategic Delivery",
    title: "Business Analysis & Market Research",
    tagline: "Translating ambiguous stakeholder needs into rigorous technical requirements.",
    tools: ["Requirement Elicitation", "Competitor Benchmarking", "Agile / Scrum", "MECE Framework"],
    description: "Elicit business requirements, conduct market research studies, define acceptance criteria, and support sprint-based feature delivery.",
    deliverables: ["BRD Documentation", "Competitor Positioning Matrices", "Sprint User Stories"]
  },
  {
    rank: "06",
    priority: "Future Proof",
    title: "Applied AI & Predictive Analytics",
    tagline: "Leveraging time-series models and generative AI to forecast and automate.",
    tools: ["ARIMA Forecasting", "ADF Stationarity Testing", "Machine Learning", "LLM Pipelines"],
    description: "Implement econometric time-series models (ARIMA), verify stationarity through unit-root tests, and build assistants that translate natural language into database queries.",
    deliverables: ["Econometric Forecast Models", "AI Query Assistants", "Predictive Classification Engines"]
  }
];

// Technical skills for Section 7: Organized into 6 functional domains
export const technicalSkillsStructured = {
  financialModeling: {
    title: "Financial Analysis & Valuation",
    icon: "TrendingUp",
    skills: [
      { name: "Discounted Cash Flow (DCF)", level: "Advanced", desc: "5-Year cash flow projections, Unlevered Free Cash Flows, Capex and working capital cycles" },
      { name: "Comparable Company Analysis (CCA)", level: "Advanced", desc: "EV/EBITDA, EV/Revenue, and P/E peer benchmarking and implied share price derivation" },
      { name: "WACC & Cost of Capital", level: "Proficient", desc: "CAPM formula, risk-free rate, equity risk premiums, after-tax debt calibration" },
      { name: "Sensitivity Analysis", level: "Advanced", desc: "2D scenario matrices stress-testing valuations across cost of capital and terminal growth" },
      { name: "Machine & Asset Valuation", level: "Applied", desc: "Depreciation schedules, book vs salvage value modeling, and asset tracking" }
    ]
  },
  businessIntelligence: {
    title: "Business Intelligence & Visualization",
    icon: "BarChart3",
    skills: [
      { name: "Power BI", level: "Advanced", desc: "Data modeling, star schema relationships, custom KPI cards, and dynamic visual interactions" },
      { name: "DAX (Data Analysis Expressions)", level: "Proficient", desc: "CALCULATE, RELATED, FILTER, time intelligence (YoY, MoM), and ratio measures" },
      { name: "Tableau", level: "Proficient", desc: "Interactive dashboards, calculated fields, parameters, and geospatial visualizations" },
      { name: "Executive Storytelling", level: "Advanced", desc: "Synthesizing complex multi-chart insights into concise C-suite recommendations" },
      { name: "Dashboard Optimization", level: "Proficient", desc: "Semantic query caching and clean visual hierarchy governance" }
    ]
  },
  programmingAnalytics: {
    title: "Programming & Data Analytics",
    icon: "Database",
    skills: [
      { name: "SQL Querying", level: "Proficient", desc: "Complex joins, subqueries, CTEs, window functions, and aggregations" },
      { name: "Advanced Microsoft Excel", level: "Expert", desc: "XLOOKUP, INDEX/MATCH, dynamic arrays, nested logic, Pivot Tables, and Goal Seek" },
      { name: "Python", level: "Analytical", desc: "Pandas for data wrangling, NumPy for array calculations, and Seaborn for visual EDA" },
      { name: "Data Cleaning & Staging", level: "Advanced", desc: "Handling nulls, anomaly detection, deduplication, and schema validation" }
    ]
  },
  predictiveAnalytics: {
    title: "Predictive Analytics & Statistics",
    icon: "LineChart",
    skills: [
      { name: "ARIMA Time-Series Forecasting", level: "Applied", desc: "Autoregressive (AR), integrated differencing (I), and moving average (MA) modeling" },
      { name: "Stationarity Testing (ADF)", level: "Applied", desc: "Augmented Dickey-Fuller unit-root statistical hypothesis testing on time-series" },
      { name: "Statistical Analysis", level: "Proficient", desc: "Hypothesis testing, standard error, variance analysis (ANOVA), and regression diagnostics" },
      { name: "Predictive Classification", level: "Applied", desc: "Logistic regression and decision tree classification for employee attrition and churn" }
    ]
  },
  aiMachineLearning: {
    title: "Applied AI & Modern Tooling",
    icon: "Cpu",
    skills: [
      { name: "LLM & AI Integration", level: "Hands-on", desc: "Prompt engineering, structured schema generation, and natural-language-to-SQL translation" },
      { name: "FastAPI & Backend Stacks", level: "Applied", desc: "RESTful endpoints for analytical models and real-time dashboard microservices" },
      { name: "Supabase & Modern DBs", level: "Proficient", desc: "Relational database schema design, row-level security, and real-time listeners" },
      { name: "Git & Version Control", level: "Proficient", desc: "Branching strategies, repository management, and collaboration on GitHub" }
    ]
  },
  businessAnalysis: {
    title: "Business Analysis & Strategy",
    icon: "Briefcase",
    skills: [
      { name: "Business Requirements Analysis", level: "Proficient", desc: "Bridging non-technical business stakeholders with data engineering deliverables" },
      { name: "Market Research & Sizing", level: "Applied", desc: "Competitor positioning, addressable market sizing, and customer segmentation" },
      { name: "Agile Project Delivery", level: "Certified", desc: "Sprint cadence, user story breakdown, backlog grooming, and iterative delivery (HP LIFE)" },
      { name: "Problem Solving (MECE)", level: "Advanced", desc: "Mutually exclusive, collectively exhaustive root cause decomposition and issue trees" }
    ]
  }
};

// Bio data synchronized with official verified resume
export const bioData = {
  name: "Tanu Chaudhary",
  title: "Business Analyst | Financial & Data Analytics",
  tagline: "Turning financial data, business intelligence, and predictive analytics into actionable business insights.",
  email: "ctanu608@gmail.com",
  phone: "+91 8931075330",
  location: "India",
  linkedin: "https://www.linkedin.com/in/tanu-chaudhary-380863276",
  github: "https://github.com/Tanu019",
  portfolioUrl: "https://tanu-chuadhary-portfolio.onrender.com/",
  resumePdfUrl: "/downloads/Tanu_Chaudhary_Resume.pdf",
  shortBio: "MBA Business Analytics student with a strong B.Com (Honours) foundation, hands-on experience in financial valuation (DCF & CCA), Power BI dashboard development, SQL analytics, and econometric time-series forecasting. Passionate about translating complex business data into strategic decisions that drive enterprise value.",
  fullBio: [
    "I am an MBA candidate in Business Analytics at Sandip University with an academic grounding in Commerce (B.Com Honours, CGPA 7.51 from Babasaheb Bhimrao Ambedkar University). My professional focus centers on the intersection of corporate finance, business intelligence, and predictive quantitative strategy.",
    "During my internships at The Purchase House and Younity, I engineered large-scale data cleaning workflows in Advanced Excel, built interactive Power BI management dashboards, and conducted competitive market research. My independent quantitative work spans 5-year unlisted company DCF valuations, comparative peer multiples (CCA), and ARIMA econometric forecasting on financial time-series.",
    "I believe the greatest analytics work does not end with a complex model—it begins when that model delivers undeniable strategic clarity to decision-makers."
  ],
  targetRoles: [
    "Business Analyst",
    "Financial Analyst",
    "Business Intelligence Analyst",
    "Data Analyst"
  ],
  education: [
    {
      degree: "MBA in Business Analytics",
      institution: "Sandip University",
      period: "2025 – Present",
      grade: "Pursuing",
      focus: "Financial Modeling, Business Intelligence, Predictive Analytics, Machine Learning, Agile Delivery"
    },
    {
      degree: "B.Com. (Honours)",
      institution: "Babasaheb Bhimrao Ambedkar University",
      period: "2020 – 2023",
      grade: "CGPA: 7.51 / 10",
      focus: "Financial Accounting, Corporate Law, Business Statistics, Auditing & Cost Accounting"
    },
    {
      degree: "Senior Secondary / Class XII (Commerce)",
      institution: "Global Wisdom School of Education",
      board: "CBSE Board",
      period: "2018 – 2020",
      focus: "Economics, Accountancy, Business Studies & Mathematics"
    }
  ],
  experience: [
    {
      role: "Data Analyst Intern",
      company: "The Purchase House",
      period: "March 2024 – June 2024",
      type: "Internship",
      points: [
        "Cleaned and analyzed large datasets using Advanced Excel to support business reporting and decision-making.",
        "Created interactive Power BI dashboards to communicate business data and key performance insights.",
        "Supported machine valuation, data management and dataset organization to improve reporting accuracy."
      ]
    },
    {
      role: "Business Development Specialist Intern",
      company: "Younity",
      period: "April 2024 – May 2024",
      type: "Internship",
      points: [
        "Conducted market research to identify customer segments, assess market trends and review competitor positioning.",
        "Supported client outreach and lead generation through email and direct communication."
      ]
    }
  ],
  certifications: [
    { name: "MS Excel Masterclass", issuer: "Younity", year: "Verified" },
    { name: "Agile Project Management", issuer: "HP LIFE", year: "Certified" },
    { name: "Power BI Workshop", issuer: "Sandip University", year: "Hands-on" },
    { name: "Machine Learning & GenAI", issuer: "Sandip University", year: "Academic" },
    { name: "AI Technology & Opportunity", issuer: "Sandip University", year: "Specialized" },
    { name: "Generative AI", issuer: "Sandip University", year: "Specialized" }
  ],
  leadership: [
    { role: "Program Organizer", activity: "Coffee with CEO Program", organization: "Sandip University" },
    { role: "Workshop Coordinator", activity: "Design Thinking Workshop", organization: "Sandip University" },
    { role: "Active Member", activity: "Young Indians (YI), SOCMS", organization: "Sandip University" }
  ]
};
