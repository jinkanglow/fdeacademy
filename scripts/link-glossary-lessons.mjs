import fs from 'node:fs';
import path from 'node:path';

const lessonLinks = {
  'api-integration': ['api-design-patterns', 'system-integration-patterns'],
  'change-management': ['change-management'],
  'client-engagement': ['discovery-process', 'stakeholder-mapping'],
  'continuous-integration': ['platform-tooling', 'project-delivery'],
  'data-governance': ['data-quality-management', 'enterprise-security'],
  'data-modeling': ['domain-driven-design', 'data-engineering-fundamentals'],
  'data-pipeline': ['data-engineering-fundamentals'],
  'deployment-pattern': ['model-deployment', 'system-integration-patterns'],
  'domain-modeling': ['domain-driven-design', 'business-process-modeling'],
  etl: ['data-engineering-fundamentals'],
  'feature-flag': ['platform-tooling', 'continuous-optimization'],
  'forward-deployed-engineer': ['what-is-fde'],
  'knowledge-graph': ['rag-architecture', 'domain-driven-design'],
  'model-evaluation': ['model-engineering', 'model-monitoring'],
  observability: ['observability-monitoring', 'model-monitoring'],
  ontology: ['industry-data-patterns', 'domain-driven-design'],
  'production-readiness': ['platform-tooling', 'model-deployment'],
  'prompt-engineering': ['model-engineering', 'ai-application-design'],
  'rapid-prototyping': ['requirements-to-solution'],
  'scope-management': ['requirements-to-solution', 'project-delivery'],
  'service-level-agreement': ['observability-monitoring', 'platform-tooling'],
  'solution-architecture': ['solution-design', 'architecture-evaluation'],
  sprint: ['project-delivery'],
  'stakeholder-mapping': ['stakeholder-mapping'],
  'technical-debt': ['technical-debt', 'architecture-evaluation'],
};

const directory = path.join(process.cwd(), 'src/content/glossary');
const lessonsRoot = path.join(process.cwd(), 'src/content/lessons');
const available = new Set();
for (const locale of ['en', 'zh']) {
  for (const section of fs.readdirSync(path.join(lessonsRoot, locale))) {
    const sectionPath = path.join(lessonsRoot, locale, section);
    if (!fs.statSync(sectionPath).isDirectory()) continue;
    for (const file of fs.readdirSync(sectionPath)) {
      if (file.endsWith('.mdx')) available.add(file.slice(0, -4));
    }
  }
}

for (const [slug, relatedLessons] of Object.entries(lessonLinks)) {
  const file = path.join(directory, `${slug}.json`);
  const entry = JSON.parse(fs.readFileSync(file, 'utf8'));
  const missing = relatedLessons.filter((lesson) => !available.has(lesson));
  if (missing.length) throw new Error(`${slug}: unknown lesson(s): ${missing.join(', ')}`);
  entry.relatedLessons = relatedLessons;
  fs.writeFileSync(file, `${JSON.stringify(entry, null, 2)}\n`, 'utf8');
}

console.log(`Added contextual lesson links to ${Object.keys(lessonLinks).length} glossary entries.`);
