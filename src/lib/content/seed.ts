import type { SiteContent, OpenSourceProject } from "./types";
/** Curated from the supplied December 2026 contribution records. */
const openSourceProjects: OpenSourceProject[] = [
  {
    "slug": "facepalm-maven-plugin",
    "title": "Facepalm Maven Plugin",
    "summary": "Contributions to a Maven secret-scanning tool, including keyword prefiltering, selectable reporting, reactor exclusions, and tested developer integrations.",
    "description": "<h2>Repository overview</h2><p>A Maven plugin that scans source files for secrets and credentials before they are committed, with a standalone CLI for use outside Maven projects.</p><h2>My contributions</h2><p>I contributed to this upstream project as Ashfaq-Riyaldeen, working on the improvements detailed below.</p><h2>Pull request evidence</h2><ul><li><a href=\"https://github.com/nikolas-charalambidis/facepalm-maven-plugin/pull/405\">#405: feat: report scoring adjustments for findings</a> <strong>Merged</strong>. Merged scoring explanations across console and JSON output, supported by the final diff and merge commit.</li><li><a href=\"https://github.com/nikolas-charalambidis/facepalm-maven-plugin/pull/406\">#406: test: cover extraction and scoring with jqwik</a> <strong>Merged</strong>. Four bounded, reproducible properties merged, verified from the final diff and local source.</li><li><a href=\"https://github.com/nikolas-charalambidis/facepalm-maven-plugin/pull/412\">#412: feat: fail the build on scan errors when enabled</a> <strong>Merged</strong>. Merged strict handling for unscannable paths, with default compatibility and combined diagnostics, verified in the final diff.</li><li><a href=\"https://github.com/nikolas-charalambidis/facepalm-maven-plugin/pull/415\">#415: Feature/issue 79 custom patterns</a> <strong>Merged</strong>. Merged additive, validated custom-pattern configuration and four integration fixtures; verified in the final diff.</li><li><a href=\"https://github.com/nikolas-charalambidis/facepalm-maven-plugin/pull/419\">#419: docs: document scanner architecture and key decisions</a> <strong>Merged</strong>. Merged five ADRs, thirteen requirements, an architecture guide, roadmap, and integration into contributor tooling. Final code resolves the previously recorded review revisions.</li><li><a href=\"https://github.com/nikolas-charalambidis/facepalm-maven-plugin/pull/431\">#431: feat: add a pre-commit framework hook</a> <strong>Merged</strong>. Merged pre-commit integration for staged scans, verified CLI acquisition/cache handling, 15 wrapper test methods, acceptance coverage, and compatibility workflow integration, supported by the final diff.</li><li><a href=\"https://github.com/nikolas-charalambidis/facepalm-maven-plugin/pull/432\">#432: feat: run the CLI with JBang</a> <strong>Merged</strong>. Merged JBang catalog alias, release-version synchronization, maintenance-release protection, and usage documentation; verified in the final diff.</li><li><a href=\"https://github.com/nikolas-charalambidis/facepalm-maven-plugin/pull/433\">#433: ci: attach complete CLI assets to GitHub releases</a> <strong>Merged</strong>. Merged checksum generation and resumable CLI asset completion with preservation/conflict checks, verification documentation, and eight regression tests; verified in the final diff.</li><li><a href=\"https://github.com/nikolas-charalambidis/facepalm-maven-plugin/pull/460\">#460: feat: add opt-in reactor module exclusions</a> <strong>Merged</strong>. Merged opt-in prevention of duplicate parent/child findings, with five retained integration scenarios and compatibility-sensitive parent coverage; supported by the merged diff and local source.</li><li><a href=\"https://github.com/nikolas-charalambidis/facepalm-maven-plugin/pull/461\">#461: feat: add selectable HTML and SARIF scan reports</a> <strong>Merged</strong>. Merged selectable reporting in three formats across Maven and CLI with review-driven correctness fixes and regression coverage; supported by the merged diff, merge metadata, and local source.</li><li><a href=\"https://github.com/nikolas-charalambidis/facepalm-maven-plugin/pull/462\">#462: perf: prefilter secret patterns with line keywords</a> <strong>Merged</strong>. Merged keyword filtering and overhead reductions with differential safeguards and unchanged tested findings, supported by the merged diff, historical validation, and merge metadata.</li></ul><p>Statuses reflect the supplied contribution record, verified 13 Dec 2026. These are contributions to an existing upstream project, not claims of project ownership or production adoption.</p><p>The 3.16� result is a historical local Linux Docker/Java 17 scan-only measurement, not a universal speedup or staged-scan result. Published release inclusion and production adoption were not verified.</p>",
    "highlights": [
      "Reduced median scan-only time from 29.258 s to 9.260 s (3.16�) in a historical local Linux benchmark; tested findings were preserved.",
      "Added opt-in reactor-module exclusions with five integration scenarios.",
      "Integrated selectable JSON, HTML and SARIF output across Maven and CLI workflows.",
      "Contributed eleven documented merged PRs covering diagnostics, testing and developer integrations."
    ],
    "repoUrl": "https://github.com/nikolas-charalambidis/facepalm-maven-plugin",
    "contributionsUrl": "https://github.com/nikolas-charalambidis/facepalm-maven-plugin/pulls?q=is%3Apr+is%3Amerged+author%3AAshfaq-Riyaldeen",
    "websiteUrl": "https://www.nikolas-charalambidis.com/facepalm-maven-plugin/",
    "forkUrl": "https://github.com/Ashfaq-Riyaldeen/facepalm-maven-plugin",
    "lastVerified": "13 Dec 2026",
    "published": true
  },
  {
    "slug": "jvm-mcp",
    "title": "JVM-MCP",
    "summary": "Contributions to JVM diagnostics for AI assistants: PostgreSQL query and pool lifecycle fixes, MCP tool contracts, JMX resource cleanup, and server startup validation.",
    "description": "<h2>Repository overview</h2><p>A Java diagnostic tool that gives AI assistants live insight into JVM memory, threads and application behavior through MCP and a terminal CLI, without modifying the target application.</p><h2>My contributions</h2><p>I contributed to this upstream project as Ashfaq-Riyaldeen, working on the improvements detailed below.</p><h2>Pull request evidence</h2><ul><li><a href=\"https://github.com/oscarbol09/jvm-mcp/pull/322\">#322: fix(spring): validate actuator probe URLs and surface rejections</a> <strong>Merged</strong>. Explicit validation failures and consistent URL normalization across bean discovery and CLI handling; six changed files. Diff.</li><li><a href=\"https://github.com/oscarbol09/jvm-mcp/pull/323\">#323: fix(memory): unify heap histogram attach and JMX fallback</a> <strong>Merged</strong>. Unified retrieval strategy across the CLI and MCP histogram tool, with six changed files and no new dependencies. Diff.</li><li><a href=\"https://github.com/oscarbol09/jvm-mcp/pull/324\">#324: fix(transport): preserve in-flight responses and correlate internal errors</a> <strong>Merged</strong>. Accepted requests can finish within the configured timeout plus grace; unexpected failures retain valid request correlation. Default grace changed from five to 20 seconds. Six changed files. Diff.</li><li><a href=\"https://github.com/oscarbol09/jvm-mcp/pull/327\">#327: fix(pg): resolve foreign key table names from pg_class</a> <strong>Merged</strong>. Exact foreign-key relation names independent of search_path formatting; two changed files. Final review approved the catalog joins and regression coverage. Diff.</li><li><a href=\"https://github.com/oscarbol09/jvm-mcp/pull/330\">#330: fix(install): handle checksums and unsafe archive paths</a> <strong>Merged</strong>. Addressed four installer bug categories across four files, with archive validation performed before changes to an existing installation. Diff.</li><li><a href=\"https://github.com/oscarbol09/jvm-mcp/pull/331\">#331: fix(pg): aggregate visible PostgreSQL column counts</a> <strong>Merged</strong>. Removed per-table correlated column counting while preserving visibility and table-size behavior; two changed files. The measured query-plan scope is 130 repeated subplans replaced by one aggregation. Diff.</li><li><a href=\"https://github.com/oscarbol09/jvm-mcp/pull/332\">#332: fix(pg): rank slow queries by total execution time</a> <strong>Merged</strong>. Exposed cumulative timing in milliseconds and prioritized statements by total database execution time; six changed files, with compatibility checked against two PostgreSQL major versions. Diff.</li><li><a href=\"https://github.com/oscarbol09/jvm-mcp/pull/388\">#388: fix(spring): match glob wildcards across line breaks</a> <strong>Merged</strong>. Wildcards consume line terminators through both matcher APIs; two changed files and 19 added cases.</li><li><a href=\"https://github.com/oscarbol09/jvm-mcp/pull/399\">#399: fix(core): detect relative framework jars without target cwd</a> <strong>Merged</strong>. Restored relative-JAR manifest inspection for three supported frameworks when the target working directory is unknown; three changed files.</li><li><a href=\"https://github.com/oscarbol09/jvm-mcp/pull/404\">#404: fix(pg): reduce missing-index heuristic false positives</a> <strong>Merged</strong>. Excluded balanced-scan fixtures while retaining qualifying scan-heavy candidates and avoiding arithmetic overflow; three changed files and four added tests.</li><li><a href=\"https://github.com/oscarbol09/jvm-mcp/pull/405\">#405: fix(server): align tool schemas with diagnostic behavior</a> <strong>Merged</strong>. Published consistent argument schemas and metadata across 15 existing diagnostic tools, supported by registry and serialization contracts; no new runtime dependencies. This contribution improves tool definitions rather than adding 15 new tools.</li><li><a href=\"https://github.com/oscarbol09/jvm-mcp/pull/482\">#482: fix(pg): defer closing evicted PostgreSQL pools</a> <strong>Merged</strong>. Prevented LRU eviction from closing pools still leased by in-flight database operations; 21 added regression cases, five changed files, and no new runtime dependencies.</li><li><a href=\"https://github.com/oscarbol09/jvm-mcp/pull/485\">#485: fix(jmx): prevent connector leaks and guarantee VM detachment</a> <strong>Merged</strong>. Closed the late-connector ownership gap and ensured a VM detachment attempt after connector-close failure; two changed files with no new runtime dependencies or public API changes.</li><li><a href=\"https://github.com/oscarbol09/jvm-mcp/pull/493\">#493: fix(cli): validate serve targets and clean up shutdown hooks</a> <strong>Merged</strong>. Removed the 32-bit startup PID limit, rejected invalid targets before serving, and connected JVM shutdown to registry cleanup; eleven changed files and packaged-JAR smoke evidence.</li></ul><p>Statuses reflect the supplied contribution record, verified 13 Dec 2026. These are contributions to an existing upstream project, not claims of project ownership or production adoption.</p>",
    "highlights": [
      "Replaced 130 repeated column-count subplan executions with one aggregation on a 130-table schema; this is a query-plan comparison, not a runtime speedup.",
      "Protected active PostgreSQL operations from pool eviction using reference-counted leases, with 21 added regression cases.",
      "Aligned schemas and behavior metadata across 15 existing MCP diagnostic tools.",
      "Contributed fourteen documented merged PRs, including JMX cleanup and server lifecycle fixes."
    ],
    "repoUrl": "https://github.com/oscarbol09/jvm-mcp",
    "contributionsUrl": "https://github.com/oscarbol09/jvm-mcp/pulls?q=is%3Apr+is%3Amerged+author%3AAshfaq-Riyaldeen",
    "websiteUrl": "https://github.com/oscarbol09/jvm-mcp#readme",
    "forkUrl": "https://github.com/Ashfaq-Riyaldeen/jvm-mcp",
    "lastVerified": "13 Dec 2026",
    "published": true
  },
  {
    "slug": "spring-transactional-outbox",
    "title": "Spring Transactional Outbox",
    "summary": "Contributions to a Spring Boot outbox/inbox example, covering API documentation, build validation, contributor configuration, and service observability.",
    "description": "<h2>Repository overview</h2><p>An example of reliable communication between Spring Boot services using transactional outbox/inbox patterns, PostgreSQL and Kafka. Business data and outbox records commit together; asynchronous publication and inbox deduplication handle retries.</p><h2>My contributions</h2><p>I contributed to this upstream project as Ashfaq-Riyaldeen, working on the improvements detailed below.</p><h2>Pull request evidence</h2><ul><li><a href=\"https://github.com/dmitriy-iliyov/spring-transactional-outbox/pull/38\">#38: Repository-wide EditorConfig</a> <strong>Merged</strong>. Added shared encoding, whitespace, indentation and platform-specific line-ending settings.</li><li><a href=\"https://github.com/dmitriy-iliyov/spring-transactional-outbox/pull/40\">#40: Document order creation rate limits</a> <strong>Merged</strong>. Documented the existing HTTP 429 response and Retry-After header, with generated OpenAPI regression tests.</li><li><a href=\"https://github.com/dmitriy-iliyov/spring-transactional-outbox/pull/41\">#41: Enforce Java 21 and Maven 3.9</a> <strong>Merged</strong>. Bound inherited Maven Enforcer checks to validate so unsupported toolchains fail early.</li><li><a href=\"https://github.com/dmitriy-iliyov/spring-transactional-outbox/pull/42\">#42: Build and Git information on Actuator</a> <strong>Implemented; awaiting upstream merge</strong>. Implemented build metadata and Git information for both services, with configuration, documentation and tests.</li><li><a href=\"https://github.com/dmitriy-iliyov/spring-transactional-outbox/pull/43\">#43: Complete notification API documentation</a> <strong>Merged</strong>. Completed notification API contracts, response examples and documentation tests.</li></ul><p>Statuses reflect the supplied contribution record, last verified Dec 2026.</p>",
    "highlights": [
      "Documented order rate limits, retry guidance and notification API responses.",
      "Enforced minimum Java and Maven versions early in the build.",
      "Added consistent repository-wide editor configuration.",
      "Implemented build and Git information on Actuator endpoints; upstream merge remains pending in the supplied record."
    ],
    "repoUrl": "https://github.com/dmitriy-iliyov/spring-transactional-outbox",
    "contributionsUrl": "https://github.com/dmitriy-iliyov/spring-transactional-outbox/pulls?q=is%3Apr+state%3Amerged+author%3AAshfaq-Riyaldeen",
    "websiteUrl": "https://github.com/dmitriy-iliyov/spring-transactional-outbox#readme",
    "forkUrl": "https://github.com/Ashfaq-Riyaldeen/spring-transactional-outbox",
    "lastVerified": "Dec 2026",
    "published": true
  }
];


/** Curated from the supplied November 2026 records. Also used by the content migration. */
export const seed: SiteContent = {
  openSourceProjects,
  "profile": {
    "name": "Ashfaq Riyaldeen",
    "roles": [
      "Software Engineer",
      "Full Stack Developer"
    ],
    "tagline": "Building reliable applications, intelligent systems, and data pipelines.",
    "bio": "<p>I have over one year of software project experience across international and local client work, including an internship and a university client project. I graduated with First-Class Honours in Computer Engineering from the Faculty of Engineering, University of Ruhuna, with a CGPA of 3.77/4.0.</p><p>My work connects user interfaces, APIs, and data: React applications and Spring Boot services, Python pipelines, cloud deployments, and tested delivery workflows. My coursework and research also span retrieval-based AI applications, machine learning, streaming analytics, and secure networked systems.</p><p>I enjoy turning requirements into dependable software, testing the details, and explaining how a system works. Beyond engineering, I have led budgeting and fundraising as a community association treasurer and worked with teams across client and academic projects.</p>",
    "quickFacts": [
      {
        "label": "Degree",
        "value": "BSc.Eng (Hons), Computer Engineering"
      },
      {
        "label": "University",
        "value": "University of Ruhuna"
      },
      {
        "label": "Class",
        "value": "First-Class Honours · 3.77/4.0"
      },
      {
        "label": "Interests",
        "value": "Software · AI/ML · Data"
      }
    ],
    "currentlyLearning": [],
    "avatarUrl": "/ashfaq-portrait-65e74ac4bfb3.png",
    "resumeUrl": "/documents/Ashfaq_Riyaldeen_CV.pdf",
    "email": "ashfaq.riyaldeen@gmail.com",
    "location": "Colombo, Sri Lanka",
    "socials": [
      {
        "platform": "GitHub",
        "url": "https://github.com/Ashfaq-Riyaldeen"
      },
      {
        "platform": "LinkedIn",
        "url": "https://www.linkedin.com/in/ashfaq-riyaldeen/"
      }
    ]
  },
  "settings": {
    "siteTitle": "Ashfaq Riyaldeen",
    "metaDescription": "Computer Engineering graduate building full-stack applications, AI and machine learning projects, data pipelines, and cloud platforms. Explore Ashfaq Riyaldeen’s work.",
    "ogImageUrl": null,
    "accentColor": "#7c3aed"
  },
  "sections": [
    {
      "key": "hero",
      "title": "Home",
      "navLabel": "Home",
      "visible": true,
      "sortOrder": 1
    },
    {
      "key": "about",
      "title": "About Me",
      "navLabel": "About",
      "visible": true,
      "sortOrder": 2
    },
    {
      "key": "stats",
      "title": "Highlights",
      "navLabel": "Highlights",
      "visible": true,
      "sortOrder": 3
    },
    {
      "key": "experience",
      "title": "Experience",
      "navLabel": "Experience",
      "visible": true,
      "sortOrder": 4
    },
    {
      "key": "projects",
      "title": "Selected Projects",
      "navLabel": "Projects",
      "visible": true,
      "sortOrder": 5
    },
    {
      "key": "open-source",
      "title": "Open Source Projects",
      "navLabel": "Open Source",
      "visible": true,
      "sortOrder": 6
    },
    {
      "key": "skills",
      "title": "Technical Skills",
      "navLabel": "Skills",
      "visible": true,
      "sortOrder": 7
    },
    {
      "key": "publications",
      "title": "Research",
      "navLabel": "Research",
      "visible": true,
      "sortOrder": 8
    },
    {
      "key": "education",
      "title": "Education",
      "navLabel": "Education",
      "visible": true,
      "sortOrder": 9
    },
    {
      "key": "certifications",
      "title": "Certifications",
      "navLabel": "Certifications",
      "visible": true,
      "sortOrder": 10
    },
    {
      "key": "achievements",
      "title": "Awards & Competitions",
      "navLabel": "Awards",
      "visible": true,
      "sortOrder": 11
    },
    {
      "key": "resume",
      "title": "Resume / CV",
      "navLabel": "Resume",
      "visible": true,
      "sortOrder": 12
    },
    {
      "key": "volunteering",
      "title": "Leadership & Volunteering",
      "navLabel": "Leadership",
      "visible": true,
      "sortOrder": 13
    },
    {
      "key": "languages",
      "title": "Languages",
      "navLabel": "Languages",
      "visible": true,
      "sortOrder": 14
    },
    {
      "key": "coding-profiles",
      "title": "GitHub & Coding Profiles",
      "navLabel": "Profiles",
      "visible": true,
      "sortOrder": 15
    },
    {
      "key": "blogs",
      "title": "Technical Blogs",
      "navLabel": "Blog",
      "visible": false,
      "sortOrder": 16
    },
    {
      "key": "testimonials",
      "title": "Testimonials",
      "navLabel": "Testimonials",
      "visible": false,
      "sortOrder": 17
    },
    {
      "key": "gallery",
      "title": "Gallery",
      "navLabel": "Gallery",
      "visible": false,
      "sortOrder": 18
    },
    {
      "key": "services",
      "title": "Services",
      "navLabel": "Services",
      "visible": false,
      "sortOrder": 19
    },
    {
      "key": "faq",
      "title": "FAQ",
      "navLabel": "FAQ",
      "visible": false,
      "sortOrder": 20
    },
    {
      "key": "contact",
      "title": "Contact",
      "navLabel": "Contact",
      "visible": true,
      "sortOrder": 21
    }
  ],
  "stats": [
    {
      "label": "Projects & Research",
      "value": 20,
      "suffix": "+"
    },
    {
      "label": "CGPA",
      "value": 3.77,
      "suffix": "/4.0"
    },
    {
      "label": "Experience",
      "value": 1,
      "suffix": "+ years"
    }
  ],
  "education": [
    {
      "institution": "University of Ruhuna",
      "degree": "BSc.Eng (Hons)",
      "field": "Computer Engineering",
      "startDate": "2022-02",
      "endDate": "2026-10",
      "grade": "First-Class Honours · CGPA 3.77/4.0",
      "logoUrl": null,
      "highlights": [
        "Faculty of Engineering, Galle, Sri Lanka",
        "Completed October 2026",
        "Final-year research in secure vehicular networks, graph learning, and auditable AI"
      ]
    },
    {
      "institution": "Azhar College Akurana",
      "degree": "G.C.E. Advanced Level",
      "field": "Physical Science",
      "startDate": "2018-03",
      "endDate": "2020-10",
      "grade": "2AB · Z Score 1.7778",
      "logoUrl": null,
      "highlights": []
    },
    {
      "institution": "Institute of English, Sri Lanka",
      "degree": "Diploma of Education",
      "field": "English",
      "startDate": "2018-01",
      "endDate": "2018-07",
      "grade": null,
      "logoUrl": null,
      "highlights": []
    }
  ],
  "skillCategories": [
    {
      "name": "Languages",
      "skills": [
        {
          "name": "Java",
          "icon": null,
          "level": null
        },
        {
          "name": "Python",
          "icon": null,
          "level": null
        },
        {
          "name": "SQL",
          "icon": null,
          "level": null
        },
        {
          "name": "JavaScript",
          "icon": null,
          "level": null
        },
        {
          "name": "TypeScript",
          "icon": null,
          "level": null
        },
        {
          "name": "Go",
          "icon": null,
          "level": null
        },
        {
          "name": "C++",
          "icon": null,
          "level": null
        }
      ]
    },
    {
      "name": "Frontend",
      "skills": [
        {
          "name": "HTML",
          "icon": null,
          "level": null
        },
        {
          "name": "CSS",
          "icon": null,
          "level": null
        },
        {
          "name": "React",
          "icon": null,
          "level": null
        },
        {
          "name": "Next.js",
          "icon": null,
          "level": null
        },
        {
          "name": "Material UI",
          "icon": null,
          "level": null
        },
        {
          "name": "Tailwind CSS",
          "icon": null,
          "level": null
        },
        {
          "name": "Shadcn UI",
          "icon": null,
          "level": null
        },
        {
          "name": "React Hook Form",
          "icon": null,
          "level": null
        },
        {
          "name": "Zod",
          "icon": null,
          "level": null
        }
      ]
    },
    {
      "name": "Backend & APIs",
      "skills": [
        {
          "name": "Spring Boot",
          "icon": null,
          "level": null
        },
        {
          "name": "Node.js",
          "icon": null,
          "level": null
        },
        {
          "name": "Express",
          "icon": null,
          "level": null
        },
        {
          "name": "FastAPI",
          "icon": null,
          "level": null
        },
        {
          "name": "Spring Security",
          "icon": null,
          "level": null
        },
        {
          "name": "JPA / Hibernate",
          "icon": null,
          "level": null
        },
        {
          "name": "REST APIs",
          "icon": null,
          "level": null
        },
        {
          "name": "gRPC",
          "icon": null,
          "level": null
        }
      ]
    },
    {
      "name": "Architecture & Messaging",
      "skills": [
        {
          "name": "Microservices",
          "icon": null,
          "level": null
        },
        {
          "name": "Event-Driven Architecture",
          "icon": null,
          "level": null
        },
        {
          "name": "Apache Kafka",
          "icon": null,
          "level": null
        },
        {
          "name": "Saga Pattern",
          "icon": null,
          "level": null
        },
        {
          "name": "Spring Cloud Gateway",
          "icon": null,
          "level": null
        },
        {
          "name": "Resilience4j",
          "icon": null,
          "level": null
        }
      ]
    },
    {
      "name": "Databases",
      "skills": [
        {
          "name": "PostgreSQL",
          "icon": null,
          "level": null
        },
        {
          "name": "MySQL",
          "icon": null,
          "level": null
        },
        {
          "name": "MongoDB",
          "icon": null,
          "level": null
        },
        {
          "name": "Redis",
          "icon": null,
          "level": null
        },
        {
          "name": "pgvector",
          "icon": null,
          "level": null
        },
        {
          "name": "Cassandra",
          "icon": null,
          "level": null
        },
        {
          "name": "SQL modelling & transactions",
          "icon": null,
          "level": null
        }
      ]
    },
    {
      "name": "AI & Machine Learning",
      "skills": [
        {
          "name": "PyTorch",
          "icon": null,
          "level": null
        },
        {
          "name": "TensorFlow / Keras",
          "icon": null,
          "level": null
        },
        {
          "name": "scikit-learn",
          "icon": null,
          "level": null
        },
        {
          "name": "Gemini",
          "icon": null,
          "level": null
        },
        {
          "name": "LangGraph",
          "icon": null,
          "level": null
        },
        {
          "name": "RAG",
          "icon": null,
          "level": null
        },
        {
          "name": "Model evaluation",
          "icon": null,
          "level": null
        }
      ]
    },
    {
      "name": "Data & Analytics",
      "skills": [
        {
          "name": "Apache Spark",
          "icon": null,
          "level": null
        },
        {
          "name": "Apache Airflow",
          "icon": null,
          "level": null
        },
        {
          "name": "Avro / Schema Registry",
          "icon": null,
          "level": null
        },
        {
          "name": "Pandas",
          "icon": null,
          "level": null
        },
        {
          "name": "NumPy",
          "icon": null,
          "level": null
        },
        {
          "name": "Jupyter Notebook",
          "icon": null,
          "level": null
        },
        {
          "name": "Matplotlib",
          "icon": null,
          "level": null
        },
        {
          "name": "Seaborn",
          "icon": null,
          "level": null
        }
      ]
    },
    {
      "name": "Cloud & Delivery",
      "skills": [
        {
          "name": "AWS S3 / EC2 / EKS / ECR",
          "icon": null,
          "level": null
        },
        {
          "name": "Docker",
          "icon": null,
          "level": null
        },
        {
          "name": "Docker Compose",
          "icon": null,
          "level": null
        },
        {
          "name": "Kubernetes",
          "icon": null,
          "level": null
        },
        {
          "name": "Jenkins",
          "icon": null,
          "level": null
        },
        {
          "name": "GitHub Actions",
          "icon": null,
          "level": null
        },
        {
          "name": "Nginx",
          "icon": null,
          "level": null
        },
        {
          "name": "Terraform",
          "icon": null,
          "level": null
        },
        {
          "name": "Ansible",
          "icon": null,
          "level": null
        }
      ]
    },
    {
      "name": "Testing & Engineering",
      "skills": [
        {
          "name": "JUnit",
          "icon": null,
          "level": null
        },
        {
          "name": "Mockito",
          "icon": null,
          "level": null
        },
        {
          "name": "Jest",
          "icon": null,
          "level": null
        },
        {
          "name": "Playwright",
          "icon": null,
          "level": null
        },
        {
          "name": "SonarQube",
          "icon": null,
          "level": null
        },
        {
          "name": "Git",
          "icon": null,
          "level": null
        },
        {
          "name": "Jira / Agile",
          "icon": null,
          "level": null
        },
        {
          "name": "Prometheus / Grafana",
          "icon": null,
          "level": null
        }
      ]
    },
    {
      "name": "Security & Systems",
      "skills": [
        {
          "name": "JWT",
          "icon": null,
          "level": null
        },
        {
          "name": "Keycloak / OIDC",
          "icon": null,
          "level": null
        },
        {
          "name": "OWASP API Security",
          "icon": null,
          "level": null
        },
        {
          "name": "Burp Suite",
          "icon": null,
          "level": null
        },
        {
          "name": "Zero-Knowledge Proofs",
          "icon": null,
          "level": null
        },
        {
          "name": "Linux",
          "icon": null,
          "level": null
        },
        {
          "name": "SSH",
          "icon": null,
          "level": null
        }
      ]
    },
    {
      "name": "Mobile",
      "skills": [
        {
          "name": "Flutter",
          "icon": null,
          "level": null
        },
        {
          "name": "Dart",
          "icon": null,
          "level": null
        },
        {
          "name": "Firebase",
          "icon": null,
          "level": null
        },
        {
          "name": "Cloud Firestore",
          "icon": null,
          "level": null
        }
      ]
    }
  ],
  "projects": [
    {
      "slug": "dn-dental-clinic",
      "title": "DN Dental Clinic Management Platform",
      "summary": "A clinic platform with public appointment booking and a separate React staff console, backed by Spring Boot and MySQL.",
      "description": "<p>University client project. Client engagement: June 2024 to March 2025; technical project work continued through May 2025. Delivered for use by clinic staff and patients.</p><h2>What I built</h2><ul><li>Built two React interfaces for public booking and staff workflows, with responsive layouts and form validation.</li><li>Implemented Spring Boot services for appointments, schedules, patient records, and reporting, with over 60 REST endpoints across 11 services and 11 JPA repositories.</li><li>Applied appointment-slot locking, asynchronous email notifications, and S3 presigned file transfers.</li><li>Automated three Jenkins pipelines and packaged the application, database, and monitoring in Docker Compose.</li></ul><h2>Results</h2><ul><li>Delivered 22 documented functions: 17 staff functions and five patient-facing functions.</li><li>The project SonarQube assessment recorded 71.1% test coverage, an A grade, and 0.31% duplication.</li></ul><h2>Project scope</h2><p>This was a university client project, not clinic employment. AWS EC2 deployment and monitoring are documented for the project environment; the clinic’s operational hosting and user counts are not recorded.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "React",
        "Java",
        "Spring Boot",
        "MySQL",
        "Tailwind CSS",
        "AWS S3",
        "Docker",
        "Jenkins",
        "Prometheus",
        "Grafana"
      ],
      "categories": [
        "Full Stack",
        "Cloud & DevOps"
      ],
      "youtubeUrl": null,
      "githubUrl": null,
      "liveUrl": null,
      "featured": true,
      "published": true
    },
    {
      "slug": "playarena",
      "title": "PlayArena: Sports Facility Booking",
      "summary": "A React and Go booking platform combining live availability, dynamic pricing, and reliable booking workflows across seven microservices.",
      "description": "<p>Software Architecture coursework, May to September 2026. A complete prototype with public, player, facility-owner, and administrator interfaces.</p><h2>What I built</h2><ul><li>Built 29 React screens and seven Go services for identity, facilities, bookings, pricing, matches, billing, and notifications.</li><li>Protected booking consistency with row-level locking, a partial unique index, idempotent calls, and a transactional outbox.</li><li>Implemented saga compensation, server-side pricing rules, and Redis-backed availability search.</li><li>Designed the C4 architecture views and integrated service and browser checks into GitHub Actions.</li></ul><h2>Results</h2><ul><li>A 100-attempt concurrent booking test produced one successful booking and 99 clean conflicts for a single slot.</li><li>Release v1.2.0 recorded 77 passing service checks and 54 passing Playwright tests.</li><li>Bookings continued during a notification-service failure, with missed events replayed after restart.</li></ul><h2>Project scope</h2><p>Evaluated on one Docker Compose host. Payment and notification adapters are mocked; this was not a production service or a real-money payment system.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "React",
        "TypeScript",
        "Go",
        "PostgreSQL",
        "Kafka",
        "Redis",
        "Keycloak",
        "Docker Compose",
        "GitHub Actions",
        "Playwright"
      ],
      "categories": [
        "Full Stack",
        "Systems & Security"
      ],
      "youtubeUrl": null,
      "githubUrl": "https://github.com/Play-Arena-lk/Play-Arena.git",
      "liveUrl": null,
      "featured": true,
      "published": true
    },
    {
      "slug": "choojava",
      "title": "ChooJava: Cloud Retail Platform",
      "summary": "A React retail interface and six Spring Boot services deployed to Amazon EKS, with event-driven workflows and automated container delivery.",
      "description": "<p>Cloud Computing coursework, December 2025 to April 2026. Built and deployed on AWS during the project; the cluster has since been torn down.</p><h2>What I built</h2><ul><li>Built six Spring Boot services behind Spring Cloud Gateway and a React frontend for registration, catalogue browsing, inventory, and notifications.</li><li>Configured Kubernetes deployments, network policies, autoscaling, and external secret distribution on EKS.</li><li>Created Jenkins pipelines that publish versioned images to ECR and deploy through environment overlays.</li><li>Diagnosed Kafka consumer and database-pool failures, tuned circuit breakers, and enforced Keycloak JWT checks within services.</li></ul><h2>Results</h2><ul><li>Packaging pre-built JARs reduced measured Docker image builds to 3 to 5 seconds per service.</li><li>The coursework deployment used three AWS availability zones and six independently deployed services.</li></ul><h2>Project scope</h2><p>The deployment served no external customers or real orders. Autoscaling settings describe configuration, not measured capacity or production availability.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "React",
        "TypeScript",
        "Java",
        "Spring Boot",
        "PostgreSQL",
        "Kafka",
        "Kubernetes",
        "Amazon EKS",
        "Jenkins",
        "Keycloak"
      ],
      "categories": [
        "Full Stack",
        "Cloud & DevOps"
      ],
      "youtubeUrl": null,
      "githubUrl": null,
      "liveUrl": null,
      "featured": true,
      "published": true
    },
    {
      "slug": "prexon",
      "title": "PreXon: AI Exam Preparation",
      "summary": "A Next.js and FastAPI study prototype for document ingestion, cited tutoring, study materials, and evaluated past-paper grading.",
      "description": "<p>Advanced Artificial Intelligence coursework, December 2025 to April 2026. A study-platform prototype with a defined evaluation corpus.</p><h2>What I built</h2><ul><li>Built extraction paths for digital PDFs, scans, images, videos, and web pages, followed by chunking and embeddings in pgvector.</li><li>Implemented hybrid dense and lexical retrieval with reciprocal-rank fusion and reranking for cited answers.</li><li>Added validated study-material generation and a LangGraph retrieval and self-check workflow.</li><li>Connected question extraction and grading modules to a Next.js interface and a reproducible evaluation harness.</li></ul><h2>Results</h2><ul><li>On 28 verified queries, recall at five improved from 0.435 with dense-only search to 0.881 with the full retrieval stack.</li><li>Recovered 21 of 21 subparts from the evaluated scanned paper.</li><li>All 15 evaluated answers were graded within one mark of the human examiner; mean absolute error was 0.222 marks.</li></ul><h2>Project scope</h2><p>Results describe a small, defined corpus and one evaluated past paper. They do not establish generalisation to other subjects or high-stakes grading reliability.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "Next.js",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "pgvector",
        "Gemini",
        "LangGraph",
        "Tesseract",
        "Pydantic"
      ],
      "categories": [
        "Full Stack",
        "AI & ML",
        "Data & Analytics"
      ],
      "youtubeUrl": null,
      "githubUrl": null,
      "liveUrl": null,
      "featured": true,
      "published": true
    },
    {
      "slug": "hospital-vitals",
      "title": "Hospital Patient Vital Signs Monitoring",
      "summary": "A simulated monitoring pipeline using Kafka, Spark, Cassandra, and Airflow for validation, replayable scoring, alerts, and ward reports.",
      "description": "<p>Big Data Analytics coursework, May to September 2026. All patient observations and ward scenarios were simulated.</p><h2>What I built</h2><ul><li>Built Kafka topics and schemas, Cassandra storage, and the Docker Compose platform.</li><li>Implemented stream validation, NEWS2 scoring, lab joins, alert episodes, dead-letter handling, and event replay.</li><li>Added Airflow workflows, a FastAPI ward service, version comparisons, and monitoring dashboards.</li><li>Generated physiological inputs and checked pipeline behaviour against known patient scenarios.</li></ul><h2>Results</h2><ul><li>The measured run processed 13.3 readings per second across 40 patient keys, with median and P95 end-to-end times of 4.6 and 7.3 seconds.</li><li>All 406 impossible readings in the evaluated snapshot reached the dead-letter path.</li><li>The recorded project suite passed 533 automated tests.</li></ul><h2>Project scope</h2><p>Evaluated on one machine with one Kafka broker and one Cassandra node. This was not a real patient deployment or a clinically validated alerting system.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "Python",
        "Kafka",
        "Apache Spark",
        "Cassandra",
        "Apache Airflow",
        "FastAPI",
        "Avro",
        "Prometheus",
        "Grafana",
        "Docker Compose"
      ],
      "categories": [
        "Data & Analytics",
        "Cloud & DevOps"
      ],
      "youtubeUrl": null,
      "githubUrl": "https://github.com/munsif-dev/hospital-vitals-kappa",
      "liveUrl": null,
      "featured": true,
      "published": true
    },
    {
      "slug": "fazd-sdvn",
      "title": "FAZD-SDVN: Vehicular Network Defence",
      "summary": "Undergraduate research combining graph learning, an auditable LLM decision layer, blockchain, and zero-knowledge proofs against false accusations.",
      "description": "<p>Final-year undergraduate research, January to September 2026, University of Ruhuna. Supervised by Dr. P.A.D.S.N. Wijesekara.</p><h2>What I built</h2><ul><li>Designed a defence framework combining proof verification, ledger evidence, graph-neural-network classification, and an independent LLM decision stage.</li><li>Developed four Hyperledger Fabric chaincodes and a Go bridge connecting network simulation, blockchain peers, and Python inference services.</li><li>Trained and evaluated a heterogeneous GATv2 model and benchmarked four open-weight language-model checkpoints.</li><li>Built the NS-3/SUMO evaluation harness with baseline comparisons and component ablations.</li></ul><h2>Results</h2><ul><li>The held-out GNN evaluation recorded MCC 0.883 at a 3.93% false-positive rate.</li><li>Ledger commits had a median latency of 156 ms across 2,540 simulated accusation transactions.</li><li>The evaluated control-plane defence blocked 369 of 369 valid attack cases; simulation runs included 200 vehicles over 865 seconds.</li></ul><h2>Project scope</h2><p>This is an undergraduate research report, not a peer-reviewed publication. All results are simulated; measured full-mode overhead and false rejections limit deployment claims.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "Python",
        "PyTorch",
        "Go",
        "Hyperledger Fabric",
        "GNN",
        "LLMs",
        "zk-STARK",
        "NS-3",
        "SUMO",
        "gRPC"
      ],
      "categories": [
        "AI & ML",
        "Systems & Security",
        "Data & Analytics"
      ],
      "youtubeUrl": null,
      "githubUrl": null,
      "liveUrl": null,
      "featured": true,
      "published": true
    },
    {
      "slug": "shoezy",
      "title": "Shoezy: Shoe E-Commerce",
      "summary": "A React, Express, and MongoDB storefront with product discovery, server-backed carts, stock-aware orders, and management screens.",
      "description": "<p>Web Application degree project, January to May 2024.</p><h2>What I built</h2><ul><li>Built customer shopping and product-management flows across React and Express.</li><li>Implemented account, product, cart, order, and review workflows with Mongoose persistence.</li><li>Added stock-aware order creation, order history, and server-backed shopping carts.</li></ul><h2>Results</h2><ul><li>The source review identified 27 REST route definitions across five model areas.</li></ul><h2>Project scope</h2><p>No live deployment, user adoption, or benchmark results are recorded. The reviewed management routes do not establish server-enforced administrator roles.</p><h2>Source code</h2><ul><li><a href=\"https://github.com/Ashfaq-Riyaldeen/shoe-store-frontend.git\" target=\"_blank\" rel=\"noopener noreferrer\">Frontend repository</a></li><li><a href=\"https://github.com/Ashfaq-Riyaldeen/shoe-store-backend.git\" target=\"_blank\" rel=\"noopener noreferrer\">Backend repository</a></li></ul>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "React",
        "JavaScript",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "MongoDB",
        "Mongoose"
      ],
      "categories": [
        "Full Stack"
      ],
      "youtubeUrl": null,
      "githubUrl": "https://github.com/Ashfaq-Riyaldeen/shoe-store-frontend.git",
      "liveUrl": null,
      "featured": false,
      "published": true
    },
    {
      "slug": "articlehub",
      "title": "ArticleHub: Blogging API & Delivery",
      "summary": "A Spring Boot blogging API with MySQL persistence, authentication, and Jenkins-driven container delivery to an AWS project environment.",
      "description": "<p>DevOps degree project, December 2024 to March 2025.</p><h2>What I built</h2><ul><li>Built account, post, category, and comment APIs with JWT cookie authentication and role-based access.</li><li>Automated Maven packaging, Docker image publishing, and AWS EC2 Compose deployment through Jenkins.</li><li>Containerised the API and MySQL with readiness checks, persistent storage, and external configuration.</li><li>Documented infrastructure and host configuration through a separate Terraform and Ansible branch.</li></ul><h2>Results</h2><ul><li>The model supports eight blog categories and two roles.</li></ul><h2>Project scope</h2><p>The recorded automated application test is a context-load test; the active Jenkins packaging command skips tests. No broad coverage, production availability, or load results are claimed.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "Java",
        "Spring Boot",
        "Spring Security",
        "MySQL",
        "Docker",
        "Jenkins",
        "AWS EC2",
        "Terraform",
        "Ansible",
        "OpenAPI"
      ],
      "categories": [
        "Cloud & DevOps",
        "Full Stack"
      ],
      "youtubeUrl": null,
      "githubUrl": "https://github.com/ShamilKaleel/blog-app-ui.git",
      "liveUrl": null,
      "featured": false,
      "published": true
    },
    {
      "slug": "mushroom-classification",
      "title": "Mushroom Species Classification",
      "summary": "An image-classification experiment covering dataset exploration, augmentation, convolutional training, and multi-class evaluation.",
      "description": "<p>AI degree project, December 2024 to March 2025.</p><h2>What I built</h2><ul><li>Explored mushroom images photographed in natural habitats and prepared inputs through resizing and augmentation.</li><li>Trained convolutional classifiers and evaluated species predictions using classification reports and visual analysis.</li></ul><h2>Results</h2><ul><li>The recorded evaluation includes 3,513 images across 103 species.</li><li>One saved report records accuracy 0.96385 and macro F1 0.96491; these values identify that particular run.</li></ul><h2>Project scope</h2><p>An image-classification experiment without external field validation. It is not a tool for deciding whether a mushroom is safe to eat.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "Python",
        "TensorFlow",
        "Keras",
        "scikit-learn",
        "NumPy",
        "Matplotlib",
        "Seaborn"
      ],
      "categories": [
        "AI & ML",
        "Data & Analytics"
      ],
      "youtubeUrl": null,
      "githubUrl": null,
      "liveUrl": null,
      "featured": false,
      "published": true
    },
    {
      "slug": "insurance-cost-prediction",
      "title": "Medical Insurance Cost Prediction",
      "summary": "An exploratory and predictive analysis comparing linear regression and random forests for medical insurance charges.",
      "description": "<p>Machine Learning degree project, June to October 2024.</p><h2>What I built</h2><ul><li>Explored demographic and health-related attributes, preprocessed data, and compared regression models.</li><li>Evaluated held-out predictions using RMSE, MAE, and R-squared.</li></ul><h2>Results</h2><ul><li>The dataset contains 1,338 records with six input features.</li><li>Random forest test RMSE was 4,827.65 versus 5,954.51 for linear regression; R-squared was 0.83 versus 0.74.</li></ul><h2>Project scope</h2><p>A dataset-based evaluation without an external validation set or a production prediction service. Feature relationships are not causal conclusions.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "Python",
        "Pandas",
        "NumPy",
        "scikit-learn",
        "Matplotlib",
        "Seaborn",
        "Jupyter Notebook"
      ],
      "categories": [
        "AI & ML",
        "Data & Analytics"
      ],
      "youtubeUrl": null,
      "githubUrl": "https://github.com/Ashfaq-Riyaldeen/Insurance-Cost-Prediction.git",
      "liveUrl": null,
      "featured": false,
      "published": true
    },
    {
      "slug": "parallel-recommendation",
      "title": "Parallel Pearson Recommendation System",
      "summary": "Serial, threaded, distributed-memory, and GPU implementations of a Pearson-correlation recommender, compared on a shared synthetic workload.",
      "description": "<p>High Performance Computing coursework, December 2025 to April 2026.</p><h2>What I built</h2><ul><li>Implemented serial, shared-memory, distributed-memory, hybrid, and GPU versions of the same recommendation calculation.</li><li>Used a seeded synthetic ratings matrix to compare correctness and timings consistently.</li></ul><h2>Results</h2><ul><li>On the 1,000-user by 1,000-item benchmark, eight-thread OpenMP achieved a 6.26× speedup over the measured serial phases.</li><li>CUDA kernels took 0.2202 seconds on an RTX 3050, a reported 38.78× speedup for the measured phases.</li><li>Parallel outputs matched the serial implementation in the report’s correctness comparison.</li></ul><h2>Project scope</h2><p>Benchmarks ran on one node. Agreement with the serial implementation does not measure recommendation quality on real users.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "C",
        "OpenMP",
        "POSIX Threads",
        "MPI",
        "CUDA",
        "GCC"
      ],
      "categories": [
        "Data & Analytics",
        "Systems & Security"
      ],
      "youtubeUrl": null,
      "githubUrl": "https://github.com/Ashfaq-Riyaldeen/hpc-pearson-correlation.git",
      "liveUrl": null,
      "featured": false,
      "published": true
    },
    {
      "slug": "gland-segmentation-proposal",
      "title": "DCAN Gland Segmentation: Proposal",
      "summary": "A computer-vision proposal for a reproducible Deep Contour-Aware Network implementation and object-level evaluation on GlaS histology images.",
      "description": "<p>Image Processing and Computer Vision coursework, December 2025 to April 2026. Status: proposal.</p><h2>What I built</h2><ul><li>Specified a contour-aware gland-instance segmentation approach and a reproducible evaluation toolkit.</li><li>Planned evaluation against GlaS object-level measures using publicly labelled data.</li></ul><h2>Results</h2><ul><li>The proposal describes the 165-image GlaS collection and its 85 publicly labelled training images.</li></ul><h2>Project scope</h2><p>The supplied record is a proposal. No completed training run, model score, or achieved segmentation improvement is recorded.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "Python",
        "PyTorch",
        "CUDA",
        "OpenCV",
        "scikit-image",
        "Albumentations"
      ],
      "categories": [
        "AI & ML",
        "Data & Analytics"
      ],
      "youtubeUrl": null,
      "githubUrl": "https://github.com/jathurT/dcan-computer-vision-project.git",
      "liveUrl": null,
      "featured": false,
      "published": true
    },
    {
      "slug": "product-ordering-database",
      "title": "Product Ordering System Database",
      "summary": "A MySQL relational design for customers, products, carts, orders, payments, reviews, and fulfilment, with SQL query and tuning examples.",
      "description": "<p>Database Systems coursework, January to May 2024.</p><h2>What I built</h2><ul><li>Analysed ordering requirements and designed the ER model, tables, and foreign-key relationships.</li><li>Wrote CRUD, view, join, aggregation, set-operation, nested-query, and transaction examples.</li><li>Compared query forms in the database-tuning report.</li></ul><h2>Results</h2><ul><li>The documented design includes eleven entity tables.</li></ul><h2>Project scope</h2><p>A database coursework design with sample records, not a deployed storefront or a production benchmark.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "MySQL",
        "SQL",
        "ER Modelling",
        "Relational Design"
      ],
      "categories": [
        "Data & Analytics",
        "Full Stack"
      ],
      "youtubeUrl": null,
      "githubUrl": null,
      "liveUrl": null,
      "featured": false,
      "published": true
    },
    {
      "slug": "fitbody",
      "title": "FitBody: Fitness & Progress App",
      "summary": "A Flutter app combining guided workouts, progress history, BMI calculation, nutrition reference data, and Firebase-backed profiles.",
      "description": "<p>Mobile Application degree project, June to October 2024.</p><h2>What I built</h2><ul><li>Built onboarding, email/password authentication, session-aware routing, and a five-tab application shell.</li><li>Integrated guided exercise timers and saved completed workout progress in Firestore.</li><li>Implemented BMI, nutrition-reference, weekly-progress, and profile flows with loading states and error feedback.</li></ul><h2>Results</h2><ul><li>The app includes five main tabs, ten body-part categories, and six nutrition categories.</li></ul><h2>Project scope</h2><p>No app-store release, adoption figures, or automated test results are recorded. Personalised plans and offline synchronisation are outside the implemented scope.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "Flutter",
        "Dart",
        "Firebase Authentication",
        "Cloud Firestore",
        "ExerciseDB",
        "REST APIs"
      ],
      "categories": [
        "Mobile & Hardware"
      ],
      "youtubeUrl": null,
      "githubUrl": "https://github.com/Ashfaq-Riyaldeen/Fitness-App.git",
      "liveUrl": null,
      "featured": false,
      "published": true
    },
    {
      "slug": "secure-sdvn",
      "title": "Secure SDVN Communication Prototype",
      "summary": "A network-security prototype for authenticated vehicle, roadside-unit, and controller communication using classical and post-quantum protocol paths.",
      "description": "<p>Information Security degree project, December 2025 to April 2026.</p><h2>What I built</h2><ul><li>Designed certificate-based identities, revocation checks, and authenticated vehicle-to-roadside handshakes.</li><li>Protected zone-key delivery, beacons, accusations, and forwarded messages with encryption, signatures, and evidence hashes.</li><li>Demonstrated normal message flows and rejection of replayed or modified messages and impersonation attempts.</li></ul><h2>Results</h2><ul><li>Terminal demonstrations cover accepted normal traffic and rejected attack cases.</li></ul><h2>Project scope</h2><p>A prototype demonstration with no production deployment, independent security audit, or recorded latency or throughput benchmark.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "ECDSA",
        "ECDH",
        "AES-256-GCM",
        "HMAC-SHA256",
        "Kyber",
        "FALCON",
        "NS-3"
      ],
      "categories": [
        "Systems & Security"
      ],
      "youtubeUrl": null,
      "githubUrl": null,
      "liveUrl": null,
      "featured": false,
      "published": true
    },
    {
      "slug": "networked-tic-tac-toe",
      "title": "Networked Tic-Tac-Toe",
      "summary": "A Java Swing desktop game with two networked players, a central TCP server, synchronised turns, and shared session statistics.",
      "description": "<p>Operating Systems and Networking degree project, December 2024 to March 2025.</p><h2>What I built</h2><ul><li>Built the TCP server with per-client handlers and synchronised shared board state.</li><li>Defined messages for moves, turns, results, restarts, statistics, and session exit.</li><li>Implemented the Swing interface, background network listener, feedback, and game-result handling.</li></ul><h2>Results</h2><ul><li>Supports two concurrent player connections through one central server.</li></ul><h2>Project scope</h2><p>A desktop networking demonstration. Reconnection, encrypted transport, and complete malformed-command handling are not established by the source.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "Java",
        "Java Swing",
        "TCP Sockets",
        "Multithreading"
      ],
      "categories": [
        "Systems & Security"
      ],
      "youtubeUrl": null,
      "githubUrl": "https://github.com/Ashfaq-Riyaldeen/Networked-Tic-Tac-Toe-Game.git",
      "liveUrl": null,
      "featured": false,
      "published": true
    },
    {
      "slug": "budgetbliss",
      "title": "BudgetBliss: Personal Finance UI",
      "summary": "A browser-based finance interface for budgets, expense editing, balances, and example reports, built with HTML, CSS, and JavaScript.",
      "description": "<p>Computer Engineering GUI mini project, August to November 2023. Frontend prototype.</p><h2>What I built</h2><ul><li>Built seven connected screens covering sign-in, dashboard, budgeting, transactions, reports, and supporting pages.</li><li>Implemented browser-side expense add, edit, and delete actions with updated totals.</li><li>Added bar and area charts using sample report data.</li></ul><h2>Results</h2><ul><li>Seven HTML screens, three expense actions, and two chart types.</li></ul><h2>Project scope</h2><p>The sign-in screen uses demo credentials. There is no backend, persistent budget storage, bank integration, or live transaction data.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "HTML",
        "CSS",
        "JavaScript",
        "Parcel",
        "ApexCharts"
      ],
      "categories": [
        "Full Stack"
      ],
      "youtubeUrl": null,
      "githubUrl": "https://github.com/Ashfaq-Riyaldeen/Budget-Bliss",
      "liveUrl": null,
      "featured": false,
      "published": true
    },
    {
      "slug": "laptop-store",
      "title": "Laptop Store Management System",
      "summary": "A C++ data-structures program for inventory updates, low-stock review, sorting, sales changes, and recent history.",
      "description": "<p>Data Structures and Algorithms degree project, August to November 2023.</p><h2>What I built</h2><ul><li>Defined laptop records and linked-list operations for insertion, quantity changes, stock review, and sorting.</li><li>Added a queue for recent changes alongside an all-history view.</li></ul><h2>Results</h2><ul><li>The recent-history queue retains the latest 20 updates.</li></ul><h2>Project scope</h2><p>A data-structures demonstration without verified retail use, persistent storage, or performance measurements.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "C++",
        "Linked Lists",
        "Queues"
      ],
      "categories": [
        "Systems & Security"
      ],
      "youtubeUrl": null,
      "githubUrl": "https://github.com/Ashfaq-Riyaldeen/Laptop-Store-Management-System.git",
      "liveUrl": null,
      "featured": false,
      "published": true
    },
    {
      "slug": "rain-sensing-wiper",
      "title": "Automatic Rain-Sensing Wiper",
      "summary": "An Arduino prototype connecting a rain sensor, servo motor, and LCD, with simulation and a physical demonstration.",
      "description": "<p>Embedded Systems Design coursework, December 2024 to March 2025.</p><h2>What I built</h2><ul><li>Designed the sensor-to-controller-to-actuator flow and circuit connections.</li><li>Implemented rain detection, wiper actuation, and display feedback.</li><li>Demonstrated the design in Proteus and on physical hardware.</li></ul><h2>Results</h2><ul><li>The prototype uses one sensor, one controller, one servo, and a 16×2 LCD.</li></ul><h2>Project scope</h2><p>A laboratory prototype, not a vehicle-road deployment. Response time, durability, and safety improvements were not measured.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "Arduino Uno",
        "ATmega328P",
        "Rain Sensor",
        "Servo Motor",
        "Proteus"
      ],
      "categories": [
        "Mobile & Hardware"
      ],
      "youtubeUrl": null,
      "githubUrl": null,
      "liveUrl": null,
      "featured": false,
      "published": true
    },
    {
      "slug": "bjt-amplifier",
      "title": "Common Emitter BJT Amplifier",
      "summary": "A transistor amplifier project covering component calculations, circuit simulation, PCB layout, assembly, and frequency-response analysis.",
      "description": "<p>Electronics Project coursework, January to May 2024.</p><h2>What I built</h2><ul><li>Selected the transistor and calculated component values for the target voltage gain and bandwidth.</li><li>Created the schematic and PCB layout in Proteus and assembled a physical circuit.</li><li>Compared calculated and reported gain and frequency response.</li></ul><h2>Results</h2><ul><li>Reported input and output values imply gain 147.5 against a design target of 150.</li></ul><h2>Project scope</h2><p>Reported frequency-response figures come from simulation and analysis; a separately calibrated hardware bandwidth measurement is not established.</p>",
      "coverUrl": null,
      "gallery": [],
      "tech": [
        "BC546BP BJT",
        "Proteus",
        "PCB Design",
        "Oscilloscope"
      ],
      "categories": [
        "Mobile & Hardware"
      ],
      "youtubeUrl": null,
      "githubUrl": null,
      "liveUrl": null,
      "featured": false,
      "published": true
    }
  ],
  "publications": [
    {
      "title": "FAZD-SDVN: Blockchain, ZKP and GNN–LLM Defence Framework",
      "authors": [
        "Ashfaq Riyaldeen"
      ],
      "venue": "Undergraduate final-year research · University of Ruhuna",
      "year": 2026,
      "abstract": "Investigated false accusation attacks in software-defined vehicular networks through a combined defence using blockchain evidence, zero-knowledge proofs, graph learning, and an auditable LLM decision layer. Evaluated in NS-3/SUMO simulation with baseline comparisons and component ablations. This work is an undergraduate research report, not a peer-reviewed publication.",
      "link": "/projects/fazd-sdvn",
      "pdfUrl": null,
      "type": "thesis"
    }
  ],
  "experience": [
    {
      "company": "DevX",
      "role": "Software Engineer",
      "type": "part-time",
      "location": "Remote",
      "startDate": "2025-11",
      "endDate": "2026-01",
      "bullets": [
        "Delivered the live Canada Career College Network website for a Canadian client using React, Material UI, Node.js, Express, and MongoDB.",
        "Built searchable and filterable college and program listings with course timelines and guidance videos.",
        "Implemented booking and application workflows, including submission routing and email notifications.",
        "Manually verified discovery, booking, and application journeys end to end."
      ],
      "logoUrl": null
    },
    {
      "company": "Paralegal (Pvt) Ltd",
      "role": "Software Engineer Intern",
      "type": "internship",
      "location": "Remote",
      "startDate": "2025-05",
      "endDate": "2025-11",
      "bullets": [
        "Built a Node.js/Express service issuing five-minute AWS S3 presigned URLs for controlled access to paid legal reports.",
        "Implemented an approved subscriber-data access-control fix across backend authorization and affected frontend calls; verified it in test and production.",
        "Generated over 8,000 legal PDFs with a Python conversion pipeline, extending report coverage from 2014 to 2021, with error logging and failed-item reprocessing.",
        "Verified data consistency across S3, JSON, and MongoDB and documented setup and deployment handovers."
      ],
      "logoUrl": null
    },
    {
      "company": "DN Dental Clinic",
      "role": "Software Developer",
      "type": "university-project",
      "location": "Remote",
      "startDate": "2024-06",
      "endDate": "2025-03",
      "bullets": [
        "Delivered a university client project used by clinic staff and patients, replacing paper appointments with public booking and a staff console.",
        "Built two React interfaces covering 22 documented patient and clinic functions, with responsive forms and validation.",
        "Implemented a Spring Boot API with over 60 REST endpoints across 11 services and 11 JPA repositories.",
        "Automated three Jenkins pipelines and added Prometheus/Grafana monitoring in the project environment."
      ],
      "logoUrl": null
    }
  ],
  "certifications": [
    {
      "title": "Introduction to LangGraph - Python",
      "issuer": "LangChain",
      "issueDate": "",
      "credentialId": "m7zmkbagom",
      "credentialUrl": "https://academy.langchain.com/certificates/m7zmkbagom",
      "fileUrl": null,
      "skills": [
        "LangGraph",
        "Python"
      ]
    },
    {
      "title": "Java Spring Framework, Spring Boot, Spring AI - Gen AI",
      "issuer": "TELUSKO",
      "issueDate": "",
      "credentialId": "UC-7c8c541e-a105-4b11-9cc2-f6bbff5e8127",
      "credentialUrl": "https://www.udemy.com/certificate/UC-7c8c541e-a105-4b11-9cc2-f6bbff5e8127/",
      "fileUrl": null,
      "skills": [
        "Java",
        "Maven",
        "Spring Boot",
        "Spring AI"
      ]
    },
    {
      "title": "The OWASP API Security",
      "issuer": "ISC2",
      "issueDate": "",
      "credentialId": "3f24eea50104449dc0312313580516fc740e5c17bb7c3ff0472cf9c00758d460",
      "credentialUrl": "https://www.linkedin.com/learning/certificates/3f24eea50104449dc0312313580516fc740e5c17bb7c3ff0472cf9c00758d460?trk=share_certificate&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3B3nfd6kyIRMaUllnjUy6TDg%3D%3D",
      "fileUrl": null,
      "skills": [
        "OWASP",
        "API Security"
      ]
    },
    {
      "title": "Confluent Apache Kafka Fundamentals",
      "issuer": "Confluent, an IBM Company",
      "issueDate": "",
      "credentialId": "1162fec5-a799-4ce4-914d-591a5128ced8",
      "credentialUrl": "https://certificates.confluent.io/1162fec5-a799-4ce4-914d-591a5128ced8#acc.xW5hLUD7",
      "fileUrl": null,
      "skills": [
        "Apache Kafka"
      ]
    },
    {
      "title": "SQL (Intermediate)",
      "issuer": "HackerRank",
      "issueDate": "",
      "credentialId": "3c87186dd114",
      "credentialUrl": "https://www.hackerrank.com/certificates/3c87186dd114",
      "fileUrl": null,
      "skills": [
        "SQL",
        "MySQL"
      ]
    },
    {
      "title": "AI/ML Engineer - Stage 3",
      "issuer": "SLIIT",
      "issueDate": "",
      "credentialId": "s4kyfqzlou",
      "credentialUrl": "https://code.sliit.org/certificates/s4kyfqzlou",
      "fileUrl": null,
      "skills": [
        "Machine Learning",
        "Support Vector Machine (SVM)"
      ]
    }
  ],
  "achievements": [
    {
      "title": "Finalist: Code Aréna’25",
      "description": "Finalist in Code Aréna’25, organised by IET On Campus KDU.",
      "date": "2025",
      "issuer": "IET On Campus KDU",
      "imageUrl": null,
      "category": "competition"
    },
    {
      "title": "Finalist: J’pura CryptX 1.0",
      "description": "Finalist in the J’pura CryptX 1.0 Hackathon.",
      "date": "2025",
      "issuer": "University of Sri Jayewardenepura",
      "imageUrl": null,
      "category": "hackathon"
    }
  ],
  "codingProfiles": [
    {
      "platform": "GitHub",
      "username": "Ashfaq-Riyaldeen",
      "url": "https://github.com/Ashfaq-Riyaldeen"
    }
  ],
  "blogPosts": [],
  "testimonials": [],
  "volunteering": [
    {
      "organization": "Akurana Undergraduates and Young Graduates Association",
      "role": "Treasurer",
      "startDate": "2022-08",
      "endDate": "2025-08",
      "description": "Managed budgets and financial records during a three-year elected term. Led fundraising and oversaw the association’s financial transactions."
    },
    {
      "organization": "IESL: Ruhuna Engineering Students Chapter",
      "role": "Student Member",
      "startDate": "2024-04",
      "endDate": null,
      "description": "Student membership recorded from April 2024."
    },
    {
      "organization": "Azhar College Akurana",
      "role": "Student Prefect",
      "startDate": "2018-11",
      "endDate": "2020-10",
      "description": "Led student activities, resolved peer conflicts, and coordinated school events with prefects and teachers. Completed two prefect training programmes."
    }
  ],
  "gallery": [],
  "languages": [
    {
      "name": "Tamil",
      "proficiency": "Native"
    },
    {
      "name": "English",
      "proficiency": "Professional working"
    },
    {
      "name": "Sinhala",
      "proficiency": "Professional working"
    }
  ],
  "services": [],
  "faqs": []
};
