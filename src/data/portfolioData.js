/** Portfolio copy sourced from PRASHANT_ROSHAN_RESUME.pdf */

export const profile = {
  name: 'Prashant Roshan',
  title: 'Software Developer',
  location: 'Noida, Uttar Pradesh, India',
  heroTagline:
    'I optimize performance, modernize legacy systems, and build data-driven solutions with Java, AWS, and React.',
  heroIntro:
    'Experienced software developer with nearly five years of work optimizing application performance, modernizing legacy systems, and delivering integrations across Java, AWS, and CI/CD—with strong hands-on frontend work in React and jQuery.',
  aboutLead:
    'I focus on scalable engineering: Spring Boot microservices, secure REST and SOAP integrations, SQL-heavy reporting, and cloud deployments backed by solid version control and Agile delivery.',
  aboutBody:
    'At Coforge (Channel 4), I helped migrate a legacy Windows application to a web-based Java platform, improved engagement through UI modernization, and supported AWS releases through Jenkins pipelines with an eye on reliability. Earlier roles sharpened my work across microservices, Hibernate/JPA, and collaboration with analysts and DevOps. I hold a B.Tech in Computer Science Engineering from Greater Noida Institute of Technology (AKTU, 2016–2020).',
  backendHighlight:
    'Java 8, Spring Boot, Spring MVC, microservices, Hibernate, JPA, REST & SOAP, JUnit, Mockito, SQL (MySQL, Oracle, MS SQL), stored procedures and ETL-style workflows.',
  frontendHighlight:
    'React, jQuery, HTML, CSS, Bootstrap, Thymeleaf—partnering with UX and analysts for dashboards and reporting.',
  contact: {
    email: 'dev.prashantroshan@gmail.com',
    phone: '+91 99051 17496',
    linkedin: 'https://www.linkedin.com/in/prashantroshan/',
    github: 'https://github.com/dev-prashantroshan',
  },
  resumeFile: 'PRASHANT_ROSHAN_RESUME.pdf',
}

export const skills = [
  { name: 'Core Java / Java 8', category: 'Languages' },
  { name: 'JavaScript', category: 'Languages' },
  { name: 'SQL', category: 'Languages' },
  { name: 'Spring Boot', category: 'Backend' },
  { name: 'Spring MVC', category: 'Backend' },
  { name: 'Microservices', category: 'Backend' },
  { name: 'Hibernate & JPA', category: 'Backend' },
  { name: 'JUnit & Mockito', category: 'Quality' },
  { name: 'REST & SOAP', category: 'Integration' },
  { name: 'React', category: 'Frontend' },
  { name: 'jQuery', category: 'Frontend' },
  { name: 'HTML / CSS / Bootstrap', category: 'Frontend' },
  { name: 'Thymeleaf', category: 'Frontend' },
  { name: 'AWS', category: 'Cloud' },
  { name: 'MySQL / Oracle / MS SQL', category: 'Data' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'Kubernetes', category: 'DevOps' },
  { name: 'Jenkins & GitLab CI', category: 'DevOps' },
  { name: 'Git / GitLab / SVN', category: 'Tools' },
  { name: 'JIRA', category: 'Tools' },
  { name: 'JMS / MQ', category: 'Integration' },
  { name: 'Agile / Waterfall', category: 'Delivery' },
]

export const experiences = [
  {
    company: 'Bounteous x Accolite (MS)',
    role: 'Lead Software Engineer',
    location: 'Gurugram, Haryana',
    start: 'Aug 2025',
    end: 'Oct 2025',
    summary:
      'Contributed to Tedra, a cloud-native financial validation platform, supporting Spring Boot microservices and delivery ceremonies.',
    responsibilities: [
      'Fixed bugs, added utility methods, and assisted with debugging across existing modules.',
      'Implemented minor Spring Boot enhancements including input validation and API response formatting.',
      'Wrote and validated SQL, supported performance checks, and participated in Agile sprint rituals.',
    ],
    achievements: [
      'Ramped quickly on a security reference data fabric serving broker-bound transaction flows.',
    ],
  },
  {
    company: 'Coforge (Channel 4)',
    role: 'Senior Software Engineer',
    location: 'Noida, Uttar Pradesh',
    start: 'Jan 2021',
    end: 'Jul 2025',
    summary:
      'Delivered Channel 4 initiatives including Interstellar, Agency Portal, Pick Your Own, and VOD Metrics—spanning media delivery, advertising workflows, and analytics.',
    responsibilities: [
      'Built and maintained Java microservices with environment-specific configuration and production-grade logging.',
      'Developed secure RESTful APIs for ingestion, transformation, and delivery of media content and campaign data.',
      'Collaborated with DevOps on Jenkins and GitLab CI/CD for automated build, test, and multi-environment deployments.',
      'Partnered with business analysts on reporting modules using SQL/PL-SQL and dashboard-oriented features.',
      'Optimized SQL and indexes for high-volume transactional workloads; enforced business rules for premium booking flows.',
      'Used Git for branching, pull requests, and release versioning in support of collaborative delivery.',
      'Applied Hibernate and JPA to tune entity mappings, queries, and consistency across services.',
      'Leveraged GitHub Copilot, ChatGPT, and similar tools to speed development and improve code quality.',
    ],
    achievements: [
      'Improved performance and upgraded legacy UI layouts, contributing to roughly 25% higher user engagement.',
      'Migrated a legacy Windows application to a web-based Java stack using Spring Boot, microservices, and REST APIs—improving accessibility and lowering maintenance cost.',
      'Ran AWS deployments through Jenkins pipelines with a focus on fewer failed releases and zero-downtime patterns.',
      'Addressed findings from static analysis and penetration testing to strengthen security posture.',
    ],
  },
]

export const projects = [
  {
    name: 'Tedra (Security Reference Data Fabrics)',
    description:
      'Aug 2025 – Oct 2025 · Cloud-native validation, processing, and monitoring of financial transactions before routing to the stockbroker platform.',
    stack: ['Spring Boot', 'Java', 'Microservices', 'AWS', 'Maven', 'Docker'],
  },
  {
    name: 'Interstellar',
    description:
      'Dec 2022 – Jul 2025 · Cloud-native web platform for scalable media content delivery and orchestration, with high-volume processing and third-party integrations.',
    stack: ['Spring Boot', 'Microservices', 'React', 'Hibernate', 'JPA', 'AWS', 'Docker', 'Maven'],
  },
  {
    name: 'Agency Portal',
    description:
      'Mar 2021 – Present · E-commerce style portal for advertisers and agencies to book ad slots, manage campaigns, and view analytics on impressions, reach, and ROI.',
    stack: ['Spring Boot', 'Microservices', 'REST', 'MySQL', 'Hibernate', 'Java 8', 'AWS'],
  },
  {
    name: 'Pick Your Own',
    description:
      'Jun 2022 – Dec 2022 · Premium extension for reserving high-visibility slots with advanced filtering, personalization, and dynamic pricing on top of Agency Portal.',
    stack: ['Spring Boot', 'Spring MVC', 'Hibernate', 'JPA', 'MySQL', 'AWS', 'REST'],
  },
  {
    name: 'VOD Metrics',
    description:
      'Feb 2023 – Jun 2023 · Video-on-demand analytics bridging BI systems and clients—computing engagement metrics and serving structured data for dashboards.',
    stack: ['Spring Boot', 'REST', 'MySQL', 'Hibernate', 'JPA', 'AWS'],
  },
]
