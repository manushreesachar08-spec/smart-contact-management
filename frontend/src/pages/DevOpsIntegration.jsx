import React from 'react';
import {
  GitBranch,
  Package,
  Container,
  Workflow,
  ShieldCheck,
  TestTube2,
  ArrowRight,
} from 'lucide-react';

const PIPELINE_STEPS = [
  'GitHub',
  'Jenkins',
  'Maven',
  'Unit Testing',
  'SonarQube',
  'Docker',
  'Deployment',
];

const TOOLS = [
  {
    name: 'GitHub',
    role: 'Source Code Management',
    icon: GitBranch,
    purpose: 'Hosts the monorepo (frontend, backend, selenium-tests, Jenkinsfile) and triggers CI/CD builds on push.',
    implementation: 'Configured via Git SCM checkout in Jenkinsfile stage 1.',
  },
  {
    name: 'Jenkins',
    role: 'CI/CD Pipeline Orchestration',
    icon: Workflow,
    purpose: 'Automates build, test, code analysis, containerization, and deployment in a declarative pipeline.',
    implementation: 'Defined in root Jenkinsfile with 8 stages, credentials, JUnit publishing, and artifact archiving.',
  },
  {
    name: 'Apache Maven',
    role: 'Build & Dependency Management',
    icon: Package,
    purpose: 'Compiles Java 17 Spring Boot backend, runs JUnit 5 tests, and packages executable JARs.',
    implementation: 'Configured in backend/pom.xml and selenium-tests/pom.xml.',
  },
  {
    name: 'Docker & Compose',
    role: 'Containerization & Orchestration',
    icon: Container,
    purpose: 'Packages React (Nginx), Spring Boot, and MySQL 8.0 into reproducible containers.',
    implementation: 'Multi-stage Dockerfiles in backend/ and frontend/ orchestrated by docker-compose.yml.',
  },
  {
    name: 'SonarQube',
    role: 'Static Code Analysis',
    icon: ShieldCheck,
    purpose: 'Inspects Java backend code for bugs, vulnerabilities, and code smells.',
    implementation: 'Configured via sonar-project.properties and executed with mvn sonar:sonar in Jenkins.',
  },
  {
    name: 'Selenium Java',
    role: 'Automated Functional Testing',
    icon: TestTube2,
    purpose: 'Verifies dashboard loading, contact CRUD, search, and form validation in Chrome.',
    implementation: 'TestNG suite in selenium-tests/ executed against the deployed app in Jenkins.',
  },
];

export default function DevOpsIntegration() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy-900">DevOps Integration</h1>
        <p className="text-sm text-slate-500">
          End-to-end CI/CD pipeline architecture and tool integrations
        </p>
      </div>

      {/* Visual CI/CD Workflow */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-base font-semibold text-navy-900 mb-4">
          CI/CD Pipeline Workflow
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          {PIPELINE_STEPS.map((step, index) => (
            <React.Fragment key={step}>
              <div className="px-4 py-2.5 rounded-xl bg-navy-900 text-white text-sm font-medium shadow-sm">
                {step}
              </div>
              {index < PIPELINE_STEPS.length - 1 && (
                <ArrowRight className="w-4 h-4 text-purple-600 flex-shrink-0" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Six Mandatory Tool Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {TOOLS.map((tool) => {
          const Icon = tool.icon;
          return (
            <div
              key={tool.name}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-purple-100 text-purple-700">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy-900">{tool.name}</h3>
                    <p className="text-xs text-purple-700 font-medium">{tool.role}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-600 mb-3">{tool.purpose}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 text-xs text-slate-500">
                <span className="font-semibold text-navy-800">Implementation: </span>
                {tool.implementation}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
