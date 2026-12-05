const timelineData = [
    {
        position: "Manufacturing Engineer",
        company: "Print Geek Inc.",
        time: "September 2026 – Present",
        employmentType: "Contract Full-time",
        location: "Woodbridge, Ontario, Canada",
        workplace: "On-site",
        isExpanded: true,
        descriptionItems: [
            "Utilize Odoo ERP to manage and track manufacturing workflows, production orders, and order fulfillment within a print-on-demand manufacturing environment.",
            "Analyze production workflows to identify operational inefficiencies, manufacturing bottlenecks, and process improvement opportunities.",
            "Implement process improvements to streamline manufacturing activities, minimize material waste, and enhance productivity.",
            "Monitor production progress and identify opportunities to improve resource utilization, equipment efficiency, and turnaround times.",
            "Collaborate with production teams to resolve operational challenges while maintaining product quality and consistency."
        ],
        skills: [
            "Odoo ERP",
            "Process Optimization",
            "Manufacturing Operations",
            "Continuous Improvement",
            "Production Management",
            "Quality Control",
            "Root Cause Analysis"
        ]
    },
    {
        position: "Business Intelligence Analyst – Cloud & Data Analytics",
        company: "Costco Wholesale",
        time: "July 2025 – July 2026",
        employmentType: "Contract Full-time",
        location: "Canada",
        workplace: "Hybrid",
        isExpanded: false,
        descriptionItems: [
            "Utilized IBM AS/400 enterprise systems to access and analyze merchandise inventory, item-level records, and retail transactional data.",
            "Leveraged Microsoft Azure and Microsoft Fabric to support cloud-based data integration, transformation, and analytical reporting workflows.",
            "Developed interactive Power BI dashboards to monitor retail KPIs, including inventory turnover, sales performance, stock availability, and merchandise movement.",
            "Utilized SQL and ETL workflows to extract, aggregate, transform, and consolidate operational data from multiple enterprise sources.",
            "Developed dimensional data models and analytical measures using Power Query and DAX to support inventory and sales reporting.",
            "Performed data reconciliation, cleansing, and validation while supporting automated reporting and scheduled data refresh workflows.",
            "Analyzed historical sales trends and inventory movement to identify demand patterns, replenishment opportunities, and operational inefficiencies.",
            "Collaborated with warehouse operations and merchandising stakeholders to deliver actionable business insights."
        ],
        skills: [
            "Microsoft Azure",
            "Microsoft Fabric",
            "Microsoft Power BI",
            "IBM AS/400",
            "SQL",
            "DAX",
            "Power Query",
            "ETL",
            "Data Modeling",
            "Data Visualization",
            "Business Intelligence",
            "Retail Analytics"
        ]
    },
    {
        position: "Computer Systems & IT Specialist",
        company: "Geek Squad",
        time: "November 2023 – February 2026",
        employmentType: "Permanent Part-time",
        location: "Toronto, Ontario, Canada",
        workplace: "On-site",
        isExpanded: false,
        descriptionItems: [
            "Diagnosed and resolved hardware, software, and operating system issues across Windows and macOS environments using Dell SupportAssist, Apple Diagnostics, Bash, and internal diagnostic tools.",
            "Performed data recovery, system migrations, disk imaging, and partition management using Acronis and Disk Utility while maintaining data security and integrity.",
            "Troubleshot network connectivity issues involving TCP/IP, DNS, DHCP, LAN, and wireless networks.",
            "Conducted operating system installations, system recovery, malware removal, hardware upgrades, and performance optimization.",
            "Communicated technical solutions and preventative maintenance recommendations to customers to support system reliability and security."
        ],
        skills: [
            "Windows",
            "macOS",
            "Bash",
            "Acronis",
            "Disk Utility",
            "Dell SupportAssist",
            "Apple Diagnostics",
            "Data Recovery",
            "Data Security",
            "Computer Networking",
            "System Diagnostics",
            "Technical Troubleshooting"
        ]
    },
    {
        position: "Data Engineer – ETL & Data Integration",
        company: "Equinix",
        time: "October 2023 – July 2025",
        employmentType: "Contract Full-time",
        location: "Markham, Ontario, Canada",
        workplace: "Remote",
        isExpanded: false,
        descriptionItems: [
            "Developed and maintained ETL pipelines to integrate data from relational databases, REST APIs, enterprise applications, and infrastructure management systems.",
            "Utilized Python, Pandas, and SQL to process structured and semi-structured datasets supporting data center operations, infrastructure performance, and capacity utilization.",
            "Optimized SQL queries, stored procedures, and transformation logic to improve data processing efficiency and downstream analytical performance.",
            "Utilized Microsoft Excel, Power Query, PivotTables, and advanced formulas for data reconciliation, discrepancy analysis, and operational reporting.",
            "Automated recurring data processing workflows and implemented data validation, exception handling, and quality checks to maintain data integrity.",
            "Monitored ETL pipeline execution, investigated processing failures, and performed root cause analysis to support reliable data delivery.",
            "Collaborated with data engineering and infrastructure teams to deliver integrated datasets supporting enterprise analytics and operational decision-making."
        ],
        skills: [
            "Python",
            "Pandas",
            "SQL",
            "Microsoft Excel",
            "Power Query",
            "REST APIs",
            "ETL",
            "Data Engineering",
            "Data Integration",
            "Data Pipelines",
            "Data Quality",
            "Workflow Automation"
        ]
    },
    {
        position: "Junior Data Analyst",
        company: "Zuma Motors",
        time: "April 2023 – September 2023",
        employmentType: "Contract Full-time",
        location: "Mississauga, Ontario, Canada",
        workplace: "On-site",
        isExpanded: false,
        descriptionItems: [
            "Collected and analyzed customer and vehicle inventory data to support automotive retail operations and business decision-making.",
            "Developed and maintained a MongoDB-based inventory and CRM system to centralize customer and vehicle records.",
            "Performed data organization, cleansing, and validation to maintain accurate and accessible business information.",
            "Established a Dockerized local server environment to facilitate secure file sharing and reliable data access.",
            "Resolved database and application-related issues to maintain data integrity and streamline internal information management."
        ],
        skills: [
            "MongoDB",
            "NoSQL",
            "Docker",
            "CRM",
            "Data Analysis",
            "Data Management",
            "Database Development",
            "Data Cleansing",
            "Data Integrity"
        ]
    },
    {
        position: "Frontend Developer",
        company: "National Society of Black Engineers (NSBE Professionals)",
        time: "November 2022 – February 2023",
        employmentType: "Contract Full-time",
        location: "Toronto, Ontario, Canada",
        workplace: "Hybrid",
        isExpanded: false,
        descriptionItems: [
            "Developed and maintained a responsive promotional website using JavaScript, HTML, and CSS to enhance the organization's digital presence.",
            "Utilized Google Analytics to evaluate website traffic, user engagement, and digital performance metrics.",
            "Conducted keyword research and implemented SEO strategies to improve organic traffic and search engine visibility.",
            "Collaborated with design and marketing teams to translate organizational requirements into functional web solutions.",
            "Applied Agile development methodologies to coordinate deliverables, troubleshoot technical issues, and implement website enhancements."
        ],
        skills: [
            "JavaScript",
            "HTML",
            "CSS",
            "Google Analytics",
            "Web Analytics",
            "SEO",
            "Agile Methodologies",
            "Frontend Development",
            "Responsive Web Design"
        ]
    },
    {
        position: "Web Developer & Product Management Intern",
        company: "PropertySpark",
        time: "September 2017 – January 2018",
        employmentType: "Internship",
        location: "Greater Toronto Area, Canada",
        isExpanded: false,
        descriptionItems: [
            "Assisted with the development and maintenance of real estate marketing websites using WordPress and React.",
            "Supported website feature development, user interface enhancements, and digital product improvements.",
            "Conducted market research to identify real estate industry trends, customer requirements, and product opportunities.",
            "Supported product management initiatives through research, development, and collaboration with technical and business teams."
        ],
        skills: [
            "WordPress",
            "React.js",
            "JavaScript",
            "Web Development",
            "Market Research",
            "Product Management",
            "Product Development"
        ]
    }
]

export default timelineData
