import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './ExperienceSection.css';

const EXPERIENCES = [
  {
    id: "jpmorgan",
    dates: "Mar 2025 - Present",
    start: [2025, 2],
    end: 'Present',
    title: "Software Engineer, AI Platform (Contract)",
    company: "JPMorgan Chase & Co.",
    location: "Massachusetts, USA",
    logo: "/images/JPMorganChaseLogo.png",
    metricValue: "35%",
    metricLabel: "faster advisor request handling",
    summary: "A wealth management platform where 120 advisors service client accounts on regulated financial data. AI had to speed up servicing without seeing data it shouldn't or writing anything unapproved.",
    bullets: [
      "Built Java 17 and Spring Boot 3 microservices that carry servicing requests through Kafka (Amazon MSK), with idempotent consumers, backoff retries and DLQ replay across 350K events a day, cutting manual ops escalations by 30%.",
      "Engineered LangGraph agents with read-only Java servicing APIs exposed as MCP tools and checkpointed human approval before writes, cutting handling time 35% with zero authorization failures across 400+ security tests.",
      "Implemented hybrid RAG over 40K documents in OpenSearch with BM25, reranking and entitlement filters, behind CI gates for groundedness and tool-call accuracy that caught 12 regressions before production.",
      "Enforced advisor-level access with PostgreSQL Row-Level Security and Redis-cached entitlements (p95 210ms to 55ms), and masked PII via NER before Azure OpenAI saw any of the 8K documents ingested daily."
    ],
    tags: ["Java 17", "Spring Boot 3", "Kafka (MSK)", "PostgreSQL", "Redis", "FastAPI", "LangGraph", "MCP", "OpenSearch", "Azure OpenAI", "Langfuse", "EKS", "Terraform", "Jenkins"]
  },
  {
    id: "intuit",
    dates: "Sep 2024 - Feb 2025",
    start: [2024, 8],
    end: [2025, 1],
    title: "Software Engineer Co-op",
    company: "Intuit",
    location: "Remote, USA",
    logo: "/images/IntuitLogo.png",
    metricValue: "780ms → 350ms",
    metricLabel: "p95 at 150 RPS",
    summary: "TurboTax Live connects customers with tax experts. A good match has to account for tax complexity, state licensing and expert availability, and it has to stay fast during peak tax season.",
    bullets: [
      "Developed a Python and FastAPI matching engine that ranks customer-expert matches on tax complexity, state licensing and availability.",
      "Optimized a three-stage matching pipeline using Aurora PostgreSQL, pgvector and asynchronous scoring, cutting retrieval latency from 520ms to 230ms across 12K expert profiles.",
      "Implemented pgvector similarity search to find qualified experts for each customer's requirements, ranking by semantic similarity to produce personalized expert shortlists.",
      "Added DynamoDB DAX caching and Amazon SQS background workers for peak season, cutting end-to-end p95 matching latency from 780ms to 350ms at 150 RPS.",
      "Automated Pact contract testing and regression validation with Argo CD canary deployments, cutting deployment time from 35 to 12 minutes with zero rollbacks."
    ],
    tags: ["Python", "FastAPI", "Aurora PostgreSQL", "pgvector", "DynamoDB DAX", "Amazon SQS", "Pact", "Argo CD"]
  },
  {
    id: "cognizant",
    dates: "Feb 2021 - Jul 2023",
    start: [2021, 1],
    end: [2023, 6],
    title: "Software Engineer",
    company: "Cognizant",
    location: "Chennai, India",
    logo: "/images/cognizant-logo.webp",
    metricValue: "2.5M+",
    metricLabel: "monthly transactions",
    summary: "An enterprise timekeeping platform serving 10,000+ users globally, where a bad release had a payroll consequence.",
    bullets: [
      "Engineered RESTful microservices with Spring Boot, Spring Data JPA and Hibernate, and fixed month-end reporting slowdowns with composite indexes and native SQL, sustaining 99.95% uptime at 2.5M+ monthly transactions.",
      "Replaced server-side sessions with stateless JWT and Spring Security RBAC so instances could scale horizontally, making authorization checks 40% faster.",
      "Automated Docker builds and Jenkins pipelines to AWS, cutting deployment turnaround from four hours to fifteen minutes.",
      "Built JUnit and Mockito test suites that took service-layer coverage to 88% and cut defects escaping to QA by 35%."
    ],
    tags: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "Spring Security", "JWT", "Docker", "Jenkins", "AWS", "JUnit", "Mockito"]
  }
];

const YEARS = [2021, 2022, 2023, 2024, 2025, 2026];

export default function ExperienceSection() {
  const [activeRoleId, setActiveRoleId] = useState(null);

  const currentDate = new Date();
  const totalMonths = (currentDate.getFullYear() - 2021) * 12 + currentDate.getMonth();

  const getTimelineStyle = (startArr, endArr) => {
    const startMonths = (startArr[0] - 2021) * 12 + startArr[1];
    const endMonths = endArr === 'Present' 
      ? totalMonths 
      : (endArr[0] - 2021) * 12 + endArr[1];
    
    return {
      left: `${(startMonths / totalMonths) * 100}%`,
      width: `${((endMonths - startMonths) / totalMonths) * 100}%`
    };
  };

  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">

        {/* Section Heading */}
        <div className="mb-16">
          <h2 className="experience-heading">
            Experience
          </h2>
        </div>

        {/* Timeline Rail (Desktop Only) */}
        <div 
          className="experience-timeline"
          role="img" 
          aria-label="Timeline showing chronological sequence of roles from 2021 to present, with a concurrent Master's degree overlapping recent experience."
        >
          {/* Lanes Container */}
          <div className="relative h-[68px]">
            {/* Lane 1: Roles (Top: 0) */}
            {EXPERIENCES.map(exp => (
              <button 
                key={exp.id}
                onClick={() => document.getElementById(exp.id)?.scrollIntoView({ behavior: 'smooth' })}
                onMouseEnter={() => setActiveRoleId(exp.id)}
                onMouseLeave={() => setActiveRoleId(null)}
                onFocus={() => setActiveRoleId(exp.id)}
                onBlur={() => setActiveRoleId(null)}
                className={`experience-role-bar ${activeRoleId === null || activeRoleId === exp.id ? 'opacity-100' : 'opacity-40'}`}
                style={getTimelineStyle(exp.start, exp.end)}
                aria-label={`Jump to ${exp.title} at ${exp.company}, ${exp.dates}`}
              >
                <div className="experience-role-bar-label">
                  {exp.company}
                </div>
              </button>
            ))}

            {/* Lane 2: Degree (Top: 40px) */}
            <div 
              className="experience-degree-bar"
              style={getTimelineStyle([2023, 8], [2025, 11])}
            >
              <div className="experience-degree-bar-label">
                MS Information Systems
              </div>
            </div>
          </div>

          {/* Axis */}
          <div className="experience-axis">
            {YEARS.map(year => {
              const leftPct = ((year - 2021) * 12 / totalMonths) * 100;
              if (leftPct > 100) return null;
              return (
                <div key={year} className="absolute top-0" style={{ left: `${leftPct}%` }}>
                  <div className="experience-axis-tick" />
                  <div className="experience-axis-year">
                    {year}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Experience Blocks */}
        <div className="flex flex-col">
          {EXPERIENCES.map((exp, index) => (
            <React.Fragment key={exp.id}>
              {index !== 0 && (
                <hr className="experience-divider" />
              )}

              <motion.div 
                id={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6 }}
                onMouseEnter={() => setActiveRoleId(exp.id)}
                onMouseLeave={() => setActiveRoleId(null)}
                className={`experience-entry ${activeRoleId === null || activeRoleId === exp.id ? 'opacity-100' : 'opacity-40'}`}
              >
                {/* Dates Rail */}
                <div className="experience-dates">
                  {exp.dates}
                </div>

                {/* Content Block */}
                <div className="space-y-5">
                  {/* Header with Logo */}
                  <div className="flex items-center gap-4">
                    {exp.logo && (
                      <div className="experience-logo-wrapper">
                        <img
                          src={exp.logo}
                          alt={exp.company}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}
                    <div>
                      <h3 className="experience-role-title">
                        {exp.title}
                      </h3>
                      <p className="experience-company-line">
                        {exp.company} <span className="font-normal text-gray-500">· {exp.location}</span>
                      </p>
                    </div>
                  </div>

                  {/* Metric Highlight */}
                  <div className="experience-metric-row">
                    <span className="experience-metric-value">
                      {exp.metricValue}
                    </span>
                    <span className="experience-metric-label">
                      {exp.metricLabel}
                    </span>
                  </div>

                  {/* Summary */}
                  <p className="experience-summary">
                    {exp.summary}
                  </p>

                  {/* Bullets */}
                  <ul className="experience-bullets">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i} className="leading-relaxed">
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  {/* Stack Tags */}
                  <div className="experience-tags">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="experience-tag"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </React.Fragment>
          ))}
        </div>

      </div>
    </section>
  );
}
