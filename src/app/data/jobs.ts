export type JobType = 'Full-time' | 'Contract' | 'C2H';

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: JobType;
  posted: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  /** Paste the ORIGINAL job posting link here (e.g. Dice, LinkedIn, Indeed). */
  applyLink: string;
}

/**
 * ============================================================
 *  JOB POSTINGS — EDIT THIS LIST TO ADD / REMOVE / UPDATE JOBS
 * ============================================================
 *
 * To add a new job, copy one of the blocks below, give it a new
 * unique `id`, fill in the details, and paste the original
 * application URL into `applyLink`. Example:
 *
 * {
 *   id: 9,
 *   title: "React Developer",
 *   company: "Google",
 *   location: "New York, NY",
 *   type: "Full-time",
 *   posted: "2 days ago",
 *   description: "...",
 *   responsibilities: ["...", "..."],
 *   requirements: ["...", "..."],
 *   applyLink: "https://www.dice.com/job/123"   // ← paste original link here
 * }
 *
 * No other code needs to change — the Search Jobs page and the
 * "Apply Now" button pick this up automatically.
 */
export const JOBS: Job[] = [
 {
    id: 1,
    title: 'Sr Java Developer',
    company: 'Empzo Inc.',
    location: 'New York, NY',
    type: 'C2H',
    posted: 'Recently',
    description:
      'Empzo is hiring a Sr Java Developer to join a team based in NYC, working closely with Development and Production teams on global full stack and back end applications.',
    responsibilities: [
      'Develop and implement solutions for enterprise clients',
      'Participate in Solution Architecture and Design',
      'Contribute to client-server and web-related projects including website coding and middleware programming',
      'Work with CI/CD pipelines using Jenkins and GIT',
    ],
    requirements: [
      '5-7 years of experience with Java/J2EE, Tomcat, Struts, JSP, JavaScript/HTML/CSS',
      'Experience with Web Services (REST/SOAP), JDBC, jQuery, AJAX, JSON, Apache, JSF',
      'Knowledge of Linux, Unix, MS Windows, NetBeans',
      "Bachelor's or Master's Degree in Computer Science/Engineering or equivalent",
    ],
    applyLink: 'https://www.empzo.com',
  },
  {
    id: 2,
    title: 'Sr PeopleSoft Developer',
    company: 'Empzo Inc.',
    location: 'Parsippany, NJ',
    type: 'Contract',
    posted: 'Recently',
    description:
      'Empzo is hiring a Sr PeopleSoft Developer for a direct client, supporting HCM 9.1 to 9.2 upgrade and ongoing PeopleSoft development and issue resolution.',
    responsibilities: [
      'Develop and unit test SQR programs and PeopleCode changes per business requirements',
      'Respond to and resolve Fusion tickets related to PeopleSoft system issues',
      'Support and modify Unix shell scripts including SFTP file transfers and PGP encryption',
      'Retrofit PeopleSoft 9.1 custom objects, PeopleCode, and SQRs as part of the 9.2 HCM upgrade',
    ],
    requirements: [
      '8-10 years of hands-on PeopleSoft HCM experience (versions 8.9, 9.1, and 9.2)',
      'Expertise in PeopleCode, SQR, App Engine, Component Interfaces, Data Mover, and PeopleTools',
      'Experience with Unix shell scripting, SFTP file transfers, and PGP encryption',
      'Knowledge of COBRA Administration and Benefits Billing modules is a plus',
    ],
    applyLink: 'https://www.empzo.com',
  },
  {
    id: 3,
    title: 'C++ Developer',
    company: 'Empzo Inc.',
    location: 'New York, NY',
    type: 'Full-time',
    posted: 'Recently',
    description:
      'Empzo is hiring multiple C++ Developers for a direct client — one of the world\'s largest multinational investment banking and financial services corporations.',
    responsibilities: [
      'Write hands-on C++ code under MS Visual Studio in a Linux environment',
      'Work with Data Structures and STL Boost libraries',
      'Manage version control, build, and deployment processes',
      'Collaborate directly with business clients to extract and analyze requirements',
    ],
    requirements: [
      '3-5 years of hands-on C++ programming experience',
      'Strong mathematical foundation and problem-solving ability',
      'Build & deployment experience under Linux environment',
      'BS required (Masters preferred) in Engineering, Computing, or a highly numerate discipline',
    ],
    applyLink: 'https://www.empzo.com',
  },
  {
    id: 4,
    title: '.Net Developer',
    company: 'Empzo Inc.',
    location: 'New York, NY',
    type: 'Full-time',
    posted: 'Recently',
    description:
      'Empzo is hiring a Senior .Net Developer to build regulatory disclosure applications across Foreign Exchange, Equities, Fixed Income, Commodities, and Prime Brokerage.',
    responsibilities: [
      'Design, develop, enhance, test, and support software solutions for regulatory disclosure substreams (Silas, GTOP, IREX)',
      'Contribute to strategic technical direction and system architecture',
      'Provide total-effort estimation for deliverables with minimal margin of error',
      'Coordinate with business solutions and other development teams to deliver on time and within budget',
    ],
    requirements: [
      'Strong experience with C#, ASP.NET, Kendo, Bootstrap, jQuery, MVC, Linq2DB, LESS',
      'Agile experience including GIT and Scrum',
      'Direct application development experience in Foreign Exchange, Equities, Fixed Income, or Commodities',
      'Experience contributing to regulatory or compliance-driven development projects',
    ],
    applyLink: 'https://www.empzo.com',
  },
  {
    id: 5,
    title: 'C++ Application Developer',
    company: 'Empzo Inc.',
    location: 'New York, NY',
    type: 'Contract',
    posted: 'Recently',
    description:
      'Empzo is hiring a Senior Software Engineer to join a lean agile R&D team focused on H.265 encoding and high-performance media processing.',
    responsibilities: [
      'Develop high-performance C++ applications with current H.265 encoding experience',
      'Implement GPU-accelerated solutions using CUDA and OpenGL',
      'Work on MP4 and transport stream multiplexing',
      'Prototype and start development projects from scratch in a Linux environment',
    ],
    requirements: [
      '7+ years of software development experience with 5+ years in C++',
      '1+ years of CUDA programming and 2+ years of OpenGL programming',
      '1+ years of development in a Linux environment',
      'Experience with Docker, Node.js, and JavaScript is a plus',
    ],
    applyLink: 'https://www.empzo.com',
  },
  {
    id: 6,
    title: 'Sr Salesforce Admin',
    company: 'Empzo Inc.',
    location: 'Princeton, NJ',
    type: 'Full-time',
    posted: 'Recently',
    description:
      'Empzo is hiring a Senior Salesforce Administrator with 5+ years of experience to handle day-to-day configuration, reporting, training, and platform support.',
    responsibilities: [
      'Execute day-to-day configuration, reporting, and training support for Salesforce',
      'Maintain user roles, security, and profiles; perform database de-duplication and cleanup',
      'Create and develop reports using reporting tools and manage lead content and imports',
      'Point person for all Salesforce configuration including release upgrades and system integrated configurations',
    ],
    requirements: [
      '5+ years of Salesforce Administration experience with strong customization skills',
      'Experience managing user roles, profiles, and security settings',
      'Proficiency in Salesforce reporting tools and lead management',
      'Experience with BRD-driven customizations and enhancements',
    ],
    applyLink: 'https://www.empzo.com',
  },
  {
    id: 7,
    title: 'Unix Admin',
    company: 'Empzo Inc.',
    location: 'Washington, DC',
    type: 'Full-time',
    posted: 'Recently',
    description:
      'Empzo is hiring a UNIX Systems Administrator to provide 24/7/365 primary support for RedHat Linux, AIX, and Sun Solaris servers across the North America Region.',
    responsibilities: [
      'Provide 24/7/365 primary support for all RedHat Linux, AIX & Sun Solaris servers in the North America Region',
      'Proactively monitor UNIX systems and maintain complete inventory and documentation of deployed systems',
      'Liaise with application developers to gather requirements and deploy standard Production, DR, Test, and Development systems',
      'Ensure optimal resilience and meet all disaster recovery requirements specified by the business',
    ],
    requirements: [
      'Strong knowledge of RedHat Enterprise Linux 6.x/7.x; understanding of AIX and Solaris desirable',
      'Knowledge of EMC SAN storage arrays, SRDF, clustering, and volume manager technology',
      'Solid understanding of TCP/IP, NFS, Automount, DNS, DHCP, NTP/PTP, LDAP, SSH',
      'Knowledge of Puppet, Ansible, or other automation tools and hands-on virtualization experience',
    ],
    applyLink: 'https://www.empzo.com',
  },
  {
    id: 8,
    title: 'SAP FI CO Consultant',
    company: 'Empzo Inc.',
    location: 'Minneapolis, MN',
    type: 'C2H',
    posted: 'Recently',
    description:
      'Empzo is hiring a SAP FICO expert with deep configuration knowledge of global tax processes, Vertex, and SAP S/4 HANA Simple Finance.',
    responsibilities: [
      'Lead global tax process management and hands-on configuration in Vertex and SAP Tax',
      'Administer tax-related software including Vertex, TDF (Brazil), and OneSource',
      'Deliver implementation, rollout, and production support for SAP FI-GL, AP, AR, Fixed Assets, and FSCM',
      'Independently gather business requirements, design technical solutions, and coordinate with IT resources',
    ],
    requirements: [
      '7-10 years of SAP FICO experience in a technical advisory/architect role with at least 2-3 implementations',
      'Hands-on expertise in Vertex, TDF (Brazil), and OneSource tax software administration',
      'Functional and technical experience with SAP S/4 HANA Simple Finance',
      'Global implementation experience; Spanish or Portuguese language skills are a plus',
    ],
    applyLink: 'https://www.empzo.com',
  },
  {
    id: 9,
    title: 'SAP ABAP Programmer',
    company: 'Empzo Inc.',
    location: 'Bridgewater, NJ',
    type: 'Full-time',
    posted: 'Recently',
    description:
      'Empzo is hiring a Senior SAP ABAP Developer for a client based in Hunterdon County, NJ, specializing in integrated risk, financial improvement, and regulatory compliance solutions.',
    responsibilities: [
      'Develop ABAP programs and Dialog programming across different SAP versions',
      'Work across SAP modules including MM, SD, and FICO',
      'Implement Security and OOP concepts, including SAP XI integration',
      'Debug and problem-solve complex ABAP issues in production environments',
    ],
    requirements: [
      '4+ years of experience with SAP ABAP, Dialog programming, and multiple SAP versions',
      'Hands-on experience with SAP modules (MM, SD, FICO) and Security',
      'Experience with OOP and SAP XI debugging and problem solving',
      'Knowledge of SAP S/4 HANA is preferred',
    ],
    applyLink: 'https://www.empzo.com',
  },
  {
    id: 10,
    title: 'Sr Java Developer',
    company: 'Empzo Inc.',
    location: 'Austin, TX',
    type: 'Full-time',
    posted: 'Recently',
    description:
      'Empzo is hiring a Sr Java Developer in Austin, TX to work on global applications in Insurance, Claims/Collection, and Information business lines.',
    responsibilities: [
      'Develop and implement solutions across Insurance, Claims/Collection, and Information projects',
      'Participate in Solution Architecture and Design for full stack and back end applications',
      'Contribute to client-server and web-related projects including web-database and middleware programming',
      'Develop interface solutions to facilitate communication between different software applications',
    ],
    requirements: [
      '5-7 years of experience with Java/J2EE, Tomcat, Struts, JSP, JavaScript/HTML/CSS',
      'Experience with Web Services (REST/SOAP), JDBC, jQuery, AJAX, JSON, Apache, JSF, Jenkins, GIT',
      'Experience with Oracle/SQL Server and knowledge of Linux, Unix, MS Windows',
      "Bachelor's or Master's Degree in Computer Science/Engineering or equivalent",
    ],
    applyLink: 'https://www.empzo.com',
  },
  {
    id: 11,
    title: 'HRIS Specialist',
    company: 'Empzo Inc.',
    location: 'Jersey City, NJ',
    type: 'Full-time',
    posted: 'Recently',
    description:
      'Empzo is seeking an HRIS Specialist to manage payroll cycles, timekeeping, FLSA compliance, and Workday HCM/Payroll system support.',
    responsibilities: [
      'Run payroll cycles and resolve out-of-balance situations and discrepancies',
      'Serve as IT resource for all employee timekeeping issue escalation and FLSA compliance',
      'Perform testing, data analytics, and projects to support the Payroll Manager',
      'Oversee accurate updates of records including exemptions, deductions, and paid-time reconciliations',
    ],
    requirements: [
      'Strong knowledge of Workday Payroll and HCM configurations',
      'Working knowledge of payroll best practices, federal/state regulations, and FLSA',
      'Advanced Excel skills with strong analytical and decision-making ability',
      "B.S. in Computer Science, Software Engineering, MIS or equivalent; demonstrated HR/Payroll integration experience",
    ],
    applyLink: 'https://www.empzo.com',
  },
  {
    id: 12,
    title: 'Cognos Report Developer',
    company: 'Empzo Inc.',
    location: 'Jersey City, NJ',
    type: 'C2H',
    posted: 'Recently',
    description:
      'Empzo is hiring a Cognos Developer to design, develop, and implement enterprise-wide BI reporting solutions working with end users, data modelers, and analysts.',
    responsibilities: [
      'Design, develop, test, and deliver BI reports and dashboards using IBM Cognos BI',
      'Perform early-stage analysis of reporting requests and formulate high-level approach and estimates',
      'Articulate data sourcing and data model requirements to ETL and database resources',
      'Gather requirements from business users and coordinate user acceptance testing and issue management',
    ],
    requirements: [
      '5-7 years of experience in the Cognos BI reporting toolkit (Cognos 10.x/11)',
      'Proficiency in Report Studio, Query Studio, Framework Manager, and Analysis Studio',
      'Advanced SQL knowledge and expertise with DB2, Netezza, and data warehousing concepts',
      "Bachelor's degree in Computer Science, Information Systems, or related field",
    ],
    applyLink: 'https://www.empzo.com',
  },
  {
    id: 13,
    title: 'Sr Database Administrator',
    company: 'Empzo Inc.',
    location: 'Jersey City, NJ',
    type: 'Full-time',
    posted: 'Recently',
    description:
      'Empzo is hiring a Senior Database Administrator for a leading global investment bank, requiring strong Java understanding and multi-source data integration experience.',
    responsibilities: [
      'Integrate data from multiple data sources and varying technologies',
      'Administer and optimize Sybase/ASE, DB2, and Oracle databases',
      'Code, test, debug, and support the database environment',
      'Analyze and quickly pick up additional skills and languages such as SecDB',
    ],
    requirements: [
      '7+ years of database SME experience with Sybase/ASE, DB2, and Oracle',
      'Strong Java understanding and solid foundation in SQL and RDBMS',
      'Knowledge and experience with data modeling and scripting (preferably Python)',
      'Experience with data integration tools is a plus',
    ],
    applyLink: 'https://www.empzo.com',
  },
];

