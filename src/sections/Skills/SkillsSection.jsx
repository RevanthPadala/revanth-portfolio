import React, { useState, useEffect, useRef } from 'react';
import './SkillsSection.css';

const SKILLS_DATA = [
  // Interface
  { name: 'JavaScript', layer: 'Interface', core: false, contexts: ['Projects'] },
  { name: 'HTML/CSS', layer: 'Interface', core: false, contexts: ['Projects'] },
  { name: 'React', layer: 'Interface', core: false, contexts: ['Projects'] },

  // API
  { name: 'Spring Boot 3', layer: 'API', core: true, contexts: ['JPMorgan Chase', 'Cognizant', 'Projects'] },
  { name: 'FastAPI', layer: 'API', core: true, contexts: ['JPMorgan Chase', 'Intuit', 'Projects'] },
  { name: 'REST API design', layer: 'API', core: false, contexts: ['JPMorgan Chase', 'Intuit', 'Cognizant'] },
  { name: 'Spring Security', layer: 'API', core: false, contexts: ['Cognizant'] },
  { name: 'JWT', layer: 'API', core: false, contexts: ['Cognizant'] },
  { name: 'RBAC', layer: 'API', core: false, contexts: ['JPMorgan Chase', 'Cognizant'] },
  { name: 'MCP (JSON-RPC)', layer: 'API', core: false, contexts: ['JPMorgan Chase'] },

  // Services
  { name: 'Java 17', layer: 'Services', core: true, contexts: ['JPMorgan Chase', 'Cognizant', 'Projects'] },
  { name: 'Python', layer: 'Services', core: true, contexts: ['JPMorgan Chase', 'Intuit', 'Projects'] },
  { name: 'Apache Kafka (Amazon MSK)', layer: 'Services', core: true, contexts: ['JPMorgan Chase', 'Projects'] },
  { name: 'Microservices', layer: 'Services', core: false, contexts: ['JPMorgan Chase', 'Cognizant'] },
  { name: 'Event-driven architecture', layer: 'Services', core: false, contexts: ['JPMorgan Chase', 'Projects'] },
  { name: 'Amazon SQS', layer: 'Services', core: false, contexts: ['Intuit'] },
  { name: 'Idempotency', layer: 'Services', core: false, contexts: ['JPMorgan Chase', 'Projects'] },
  { name: 'Retries and DLQ', layer: 'Services', core: false, contexts: ['JPMorgan Chase'] },
  { name: 'Transactional Outbox', layer: 'Services', core: false, contexts: ['Projects'] },
  { name: 'Resilience4j', layer: 'Services', core: false, contexts: ['Projects'] },

  // AI infrastructure
  { name: 'LangGraph', layer: 'AI infrastructure', core: true, contexts: ['JPMorgan Chase', 'Projects'] },
  { name: 'RAG', layer: 'AI infrastructure', core: true, contexts: ['JPMorgan Chase', 'Projects'] },
  { name: 'Agentic AI', layer: 'AI infrastructure', core: false, contexts: ['JPMorgan Chase', 'Projects'] },
  { name: 'Hybrid search (BM25, reranking)', layer: 'AI infrastructure', core: false, contexts: ['JPMorgan Chase', 'Projects'] },
  { name: 'Tool calling', layer: 'AI infrastructure', core: false, contexts: ['JPMorgan Chase'] },
  { name: 'Human-in-the-loop', layer: 'AI infrastructure', core: false, contexts: ['JPMorgan Chase'] },
  { name: 'Azure OpenAI', layer: 'AI infrastructure', core: false, contexts: ['JPMorgan Chase'] },
  { name: 'LLM evaluation', layer: 'AI infrastructure', core: false, contexts: ['JPMorgan Chase'] },
  { name: 'Langfuse', layer: 'AI infrastructure', core: false, contexts: ['JPMorgan Chase', 'Projects'] },
  { name: 'PII redaction and NER', layer: 'AI infrastructure', core: false, contexts: ['JPMorgan Chase'] },
  { name: 'OpenSearch', layer: 'AI infrastructure', core: false, contexts: ['JPMorgan Chase'] },
  { name: 'pgvector', layer: 'AI infrastructure', core: false, contexts: ['Intuit'] },
  { name: 'Pinecone', layer: 'AI infrastructure', core: false, contexts: ['Projects'] },

  // Data
  { name: 'PostgreSQL (Aurora, Row-Level Security)', layer: 'Data', core: true, contexts: ['JPMorgan Chase', 'Intuit', 'Projects'] },
  { name: 'Redis', layer: 'Data', core: true, contexts: ['JPMorgan Chase', 'Projects'] },
  { name: 'DynamoDB (DAX)', layer: 'Data', core: false, contexts: ['Intuit'] },
  { name: 'Spring Data JPA', layer: 'Data', core: false, contexts: ['Cognizant'] },
  { name: 'Hibernate', layer: 'Data', core: false, contexts: ['Cognizant'] },
  { name: 'Query optimization and indexing', layer: 'Data', core: false, contexts: ['Cognizant'] },
  { name: 'SQL', layer: 'Data', core: false, contexts: ['JPMorgan Chase', 'Intuit', 'Cognizant', 'Projects'] },

  // Platform
  { name: 'AWS (EC2, EKS, S3, RDS)', layer: 'Platform', core: true, contexts: ['JPMorgan Chase', 'Intuit', 'Cognizant'] },
  { name: 'Docker', layer: 'Platform', core: true, contexts: ['JPMorgan Chase', 'Cognizant'] },
  { name: 'Kubernetes (EKS)', layer: 'Platform', core: false, contexts: ['JPMorgan Chase'] },
  { name: 'Terraform', layer: 'Platform', core: false, contexts: ['JPMorgan Chase'] },
  { name: 'Jenkins', layer: 'Platform', core: false, contexts: ['JPMorgan Chase', 'Cognizant'] },
  { name: 'Argo CD', layer: 'Platform', core: false, contexts: ['Intuit'] },
  { name: 'CI/CD', layer: 'Platform', core: false, contexts: ['JPMorgan Chase', 'Intuit', 'Cognizant'] },
  { name: 'JUnit', layer: 'Platform', core: false, contexts: ['Cognizant'] },
  { name: 'Mockito', layer: 'Platform', core: false, contexts: ['Cognizant'] },
  { name: 'Pact contract testing', layer: 'Platform', core: false, contexts: ['Intuit'] },
  { name: 'Integration and regression testing', layer: 'Platform', core: false, contexts: ['Intuit', 'Cognizant'] },

  // Tools and workflow
  { name: 'Git', layer: 'Tools and workflow', core: false, contexts: ['JPMorgan Chase', 'Intuit', 'Cognizant', 'Projects'] },
  { name: 'Claude', layer: 'Tools and workflow', core: false, contexts: ['Projects'] },
  { name: 'Cursor', layer: 'Tools and workflow', core: false, contexts: ['Projects'] },
  { name: 'GitHub Copilot', layer: 'Tools and workflow', core: false, contexts: ['Projects'] },
  { name: 'Agentic workflows', layer: 'Tools and workflow', core: false, contexts: ['Projects'] },
  { name: 'IntelliJ', layer: 'Tools and workflow', core: false, contexts: ['Cognizant'] },
  { name: 'VS Code', layer: 'Tools and workflow', core: false, contexts: ['Projects'] },
  { name: 'Agile', layer: 'Tools and workflow', core: false, contexts: ['Cognizant', 'Projects'] }
];

const ARCHITECTURE_LAYERS = ['Interface', 'API', 'Services', 'AI infrastructure', 'Data', 'Platform'];
const WORKFLOW_LAYER = 'Tools and workflow';
const FILTER_CONTEXTS = ['JPMorgan Chase', 'Intuit', 'Cognizant', 'Projects'];

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState(null);
  const containerRef = useRef(null);
  const dotRef = useRef(null);
  const bandRefs = useRef([]);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !dotRef.current || !containerRef.current) return;

    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;
      if (entry.isIntersecting && !hasAnimated.current) {
        hasAnimated.current = true;
        
        const containerTop = containerRef.current.getBoundingClientRect().top;
        const validBands = bandRefs.current.filter(Boolean);
        
        const keyframes = validBands.reduce((acc, band) => {
          const bandRect = band.getBoundingClientRect();
          const yCenter = (bandRect.top - containerTop) + (bandRect.height / 2);
          acc.push({ transform: `translateY(${yCenter}px)` });
          return acc;
        }, [{ transform: `translateY(0px)` }]);

        dotRef.current.animate(keyframes, {
          duration: 2000,
          easing: 'ease-in-out',
          fill: 'forwards'
        });
      }
    }, { threshold: 0.4 });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const toggleFilter = (context) => {
    setActiveFilter(prev => prev === context ? null : context);
  };

  const renderBand = (layer, index, isWorkflow = false) => {
    const items = SKILLS_DATA.filter(skill => skill.layer === layer);
    if (!items.length) return null;

    return (
      <section 
        key={layer}
        ref={el => bandRefs.current[index] = el}
        className={`skills-band ${isWorkflow ? 'skills-band-workflow' : 'skills-band-standard'}`}
      >
        <h3 className="skills-layer-title">
          {layer}
        </h3>
        <ul className="skills-chip-list">
          {items.map((skill) => {
            const isDimmed = activeFilter && !skill.contexts.includes(activeFilter);
            return (
              <li 
                key={skill.name}
                className={`skills-chip ${skill.core ? 'skills-chip-core' : 'skills-chip-regular'} ${isDimmed ? 'opacity-30' : 'opacity-100'}`}
              >
                {skill.name}
              </li>
            );
          })}
        </ul>
      </section>
    );
  };

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        
        {/* Section Heading */}
        <div className="mb-12">
          <h2 className="skills-heading">
            Skills
          </h2>
          <p className="skills-subtitle">
            Where each thing sits in a system I'd build.
          </p>
        </div>

        {/* Optional Filter Rail */}
        <div className="skills-filter-rail" role="group" aria-label="Filter skills by context">
          {FILTER_CONTEXTS.map(context => (
            <button
              key={context}
              onClick={() => toggleFilter(context)}
              className={`skills-filter-btn ${activeFilter === context ? 'skills-filter-btn-active' : 'skills-filter-btn-inactive'}`}
            >
              {context}
            </button>
          ))}
        </div>

        {/* The Stack */}
        <div className="skills-stack-wrapper" ref={containerRef}>
          
          {/* The Descending Dot Gutter (Desktop Only) */}
          <div className="skills-gutter" aria-hidden="true">
            <div 
              ref={dotRef}
              className="skills-gutter-dot"
            />
          </div>

          {/* Stack Layers */}
          <div className="flex flex-col gap-3">
            {ARCHITECTURE_LAYERS.map((layer, index) => renderBand(layer, index))}
            
            <div className="mt-6">
              {renderBand(WORKFLOW_LAYER, ARCHITECTURE_LAYERS.length, true)}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
