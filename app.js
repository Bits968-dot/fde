// ===== DATA =====


const phases = [
  {
    id: 1,
    title: 'Programming Foundations & CS Basics',
    duration: 'Months 1–3 (Jul – Sep 2026)',
    color: '#2563eb',
    description: 'Build an unshakeable programming foundation. You have ECE background so you\'re not starting from zero — but you need to fill gaps in Python, SQL, Git, and terminal automation. FDEs spend half their time inside SSH terminal sessions on client networks; CLI and version control mastery are non-negotiable.',
    goals: ['Python fluency', 'SQL proficiency', 'Gitflow Workflow', 'Linux CLI Basics', 'Terminal Automation'],
    courses: [
      {
        title: 'CS50\'s Introduction to Programming with Python (CS50P)',
        author: 'David J. Malan — Harvard University',
        platform: 'edx',
        platformLabel: 'edX / YouTube',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'World-class, rigorous course that teaches you to THINK like a programmer. Covers functions, conditionals, loops, exceptions, libraries, unit testing, file I/O, and more. Not just syntax — teaches debugging and clean code.',
        tags: ['Python', 'CS Fundamentals', 'Testing', 'Problem Solving'],
        url: 'https://cs50.harvard.edu/python/'
      },
      {
        title: '100 Days of Code: The Complete Python Pro Bootcamp',
        author: 'Angela Yu',
        platform: 'udemy',
        platformLabel: 'Udemy',
        price: '~₹450 on sale',
        priceClass: 'paid',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Build 100 real projects over 100 days: web scraping, APIs, automation, Flask, data science, and GUIs. Perfect for building project muscle memory. Buy ONLY during Udemy sales.',
        tags: ['Python', 'Projects', 'Flask', 'APIs', 'Automation'],
        url: 'https://www.udemy.com/course/100-days-of-code/'
      },
      {
        title: 'The Complete SQL Bootcamp: Go from Zero to Hero',
        author: 'Jose Portilla',
        platform: 'udemy',
        platformLabel: 'Udemy',
        price: '~₹450 on sale',
        priceClass: 'paid',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'SQL is NON-NEGOTIABLE for FDSE. Learn SELECT, JOINs, GROUP BY, subqueries, window functions, CTEs using PostgreSQL. Practice every single exercise.',
        tags: ['SQL', 'PostgreSQL', 'Data', 'Queries'],
        url: 'https://www.udemy.com/course/the-complete-sql-bootcamp/'
      },
      {
        title: 'Git & GitHub Crash Course',
        author: 'freeCodeCamp',
        platform: 'youtube',
        platformLabel: 'YouTube',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Learn version control from scratch: init, commit, branch, merge, pull requests, resolving conflicts. Start using Git for EVERY project from Day 1.',
        tags: ['Git', 'GitHub', 'Version Control'],
        url: 'https://www.youtube.com/watch?v=RGOj5yH7evk'
      },
      {
        title: 'SQLBolt — Interactive SQL Lessons',
        author: 'SQLBolt Team',
        platform: 'web',
        platformLabel: 'Web (Free)',
        price: 'Free',
        priceClass: 'free',
        priority: 'recommended',
        priorityLabel: '⬤ Recommended',
        description: 'Quick, hands-on SQL drills you can do in the browser. Great for daily SQL practice alongside the Udemy course.',
        tags: ['SQL', 'Interactive', 'Practice'],
        url: 'https://sqlbolt.com/'
      },
      {
        title: 'GitHub Skills — Interactive Git Practice',
        author: 'GitHub',
        platform: 'github',
        platformLabel: 'GitHub (Free)',
        price: 'Free',
        priceClass: 'free',
        priority: 'recommended',
        priorityLabel: '⬤ Recommended',
        description: 'Hands-on, repo-based exercises that teach Git workflows by actually doing them — not just watching videos. Covers branching, PRs, merge conflicts, GitHub Actions, and Pages. Use alongside the freeCodeCamp crash course.',
        tags: ['Git', 'GitHub', 'Interactive', 'Hands-On'],
        url: 'https://skills.github.com/'
      },
      {
        title: 'Linux Journey — Command Line Basics',
        author: 'Linux Journey Team',
        platform: 'web',
        platformLabel: 'Web (Free)',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'FDEs are constantly deployed in shell environments. Learn Linux navigation, permissions, shell setup, package management, process monitoring, and commands (tar, grep, find, awk). Essential foundation.',
        tags: ['Linux', 'CLI', 'Bash', 'Security'],
        url: 'https://linuxjourney.com/'
      },
      {
        title: 'Gitflow Workflow Tutorial',
        author: 'Atlassian Git Guides',
        platform: 'web',
        platformLabel: 'Web (Free)',
        price: 'Free',
        priceClass: 'free',
        priority: 'recommended',
        priorityLabel: '⬤ Recommended',
        description: 'Master the branch management workflow used by enterprise software teams. Understand features, releases, hotfixes, and pull request reviews in a high-stakes team context.',
        tags: ['Gitflow', 'Collaboration', 'Best Practices'],
        url: 'https://www.atlassian.com/git/tutorials/comparing-workflows/gitflow-workflow'
      }
    ]
  },
  {
    id: 2,
    title: 'DSA & Core Engineering',
    duration: 'Months 4–7 (Oct 2026 – Jan 2027)',
    color: '#facc15',
    description: 'This is the grind phase. Build deep algorithmic thinking, Java OOP proficiency, and practical debugging skills. You need to solve 250+ LeetCode problems and master production debugging — reading stack traces and logs under pressure is a core FDE skill tested in the onsite rounds.',
    goals: ['250+ LeetCode problems', 'Java OOP Mastery', 'Production Debugging & Log Tracing', 'FastAPI & DB Schemas', 'Learning Interview Drills'],
    courses: [
      {
        title: 'Striver\'s A2Z DSA Course & Sheet',
        author: 'Raj Vikramaditya (Striver) — takeUforward',
        platform: 'youtube',
        platformLabel: 'YouTube + Website',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'THE gold standard for DSA in India. 400+ curated problems organized from basics to advanced. Every problem is explained Brute → Better → Optimal. Follow the A2Z sheet on takeuforward.org topic by topic. Do NOT skip.',
        tags: ['DSA', 'Arrays', 'Trees', 'Graphs', 'DP', 'Greedy'],
        url: 'https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/'
      },
      {
        title: 'NeetCode 150',
        author: 'NeetCode',
        platform: 'youtube',
        platformLabel: 'YouTube + Website',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Use this ALONGSIDE Striver\'s sheet for pattern recognition. 150 curated problems organized by pattern (Two Pointers, Sliding Window, Binary Search, etc.). Watch NeetCode\'s video explanations when stuck — his visual approach builds intuition fast.',
        tags: ['DSA Patterns', 'LeetCode', 'Interview Prep'],
        url: 'https://neetcode.io/practice'
      },
      {
        title: 'Java Programming MOOC (Parts I & II)',
        author: 'University of Helsinki',
        platform: 'helsinki',
        platformLabel: 'Helsinki MOOC',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'The best free Java course that exists. University-grade curriculum with auto-graded exercises via the TMC plugin. Covers OOP deeply: classes, inheritance, polymorphism, collections, streams, generics. You NEED Java for Palantir.',
        tags: ['Java', 'OOP', 'Generics', 'Collections'],
        url: 'https://java-programming.mooc.fi/'
      },
      {
        title: 'Grokking the Coding Interview: Patterns for Coding Questions',
        author: 'Design Gurus',
        platform: 'educative',
        platformLabel: 'Educative',
        price: '~₹2,500',
        priceClass: 'paid',
        priority: 'recommended',
        priorityLabel: '⬤ Recommended',
        description: 'If you can afford it, this teaches you 16 coding PATTERNS (not just individual problems). Sliding Window, Two Pointers, BFS/DFS, Top-K, Merge Intervals, etc. Helps you recognize patterns in unseen problems.',
        tags: ['Patterns', 'Interview', 'Problem Solving'],
        url: 'https://www.designgurus.io/course/grokking-the-coding-interview'
      },
      {
        title: 'LeetCode Premium (Optional but Valuable)',
        author: 'LeetCode',
        platform: 'web',
        platformLabel: 'Web',
        price: '~₹1,300/month',
        priceClass: 'paid',
        priority: 'recommended',
        priorityLabel: '⬤ Recommended',
        description: 'Company-tagged questions let you see exactly what Palantir asks. Worth it when you start applying. Don\'t buy until Month 6+.',
        tags: ['Practice', 'Company Tags', 'Interview'],
        url: 'https://leetcode.com/subscribe/'
      },
      {
        title: 'FastAPI — Official Tutorial (Build REST APIs)',
        author: 'Sebastián Ramírez',
        platform: 'web',
        platformLabel: 'Web (Free)',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'FDSEs build backend services constantly. FastAPI is the fastest way to learn REST APIs in Python — auto-docs, type hints, async support. Build a real API project (CRUD app, data ingestion service) alongside this tutorial.',
        tags: ['FastAPI', 'REST APIs', 'Python', 'Backend'],
        url: 'https://fastapi.tiangolo.com/tutorial/'
      },
      {
        title: 'PostgreSQL Official Tutorial + MongoDB Basics',
        author: 'PostgreSQL Docs / MongoDB University',
        platform: 'web',
        platformLabel: 'Web (Free)',
        price: 'Free',
        priceClass: 'free',
        priority: 'recommended',
        priorityLabel: '⬤ Recommended',
        description: 'Go deeper than just SQL queries — learn schema design, indexing, constraints, and transactions in PostgreSQL. Then add basic MongoDB to understand NoSQL document stores. FDSEs work with both relational and NoSQL databases.',
        tags: ['PostgreSQL', 'MongoDB', 'NoSQL', 'Schema Design'],
        url: 'https://www.postgresql.org/docs/current/tutorial.html'
      },
      {
        title: 'Production Debugging & Stack Trace Analysis Guide',
        author: 'Real-world Practice (Various Guides)',
        platform: 'web',
        platformLabel: 'Web (Free)',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'FDEs are graded on debugging complex live issues. Practice downloading application log files, tracing stack dumps, finding thread locks/memory leaks, and reading logs using CLI tools (grep, tail, awk). Find an open-source repo, introduce bugs, and trace them using a debugger.',
        tags: ['Debugging', 'Logs', 'Troubleshooting', 'CLI Tools'],
        url: 'https://github.com/donnemartin/system-design-primer#logs'
      },
      {
        title: 'Learning Interview Prep Framework (45-Min Challenge)',
        author: 'Self-Directed Mock Drills',
        platform: 'free',
        platformLabel: 'Self-Study',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'The Learning Interview tests your speed at picking up new tech. Perform drills: pick a library you have NEVER seen before (e.g. `peewee` ORM, `networkx`, `Stripe API docs`). Set a 45-minute timer, read the docs, and implement a CRUD script or logic flow using it without tutorials.',
        tags: ['Learning Interview', 'Documentation', 'Rapid Coding', 'API Discovery'],
        url: 'https://tryexponent.com/blog/palantir-interview-guide'
      }
    ]
  },
  {
    id: 3,
    title: 'Data Engineering & Cloud',
    duration: 'Months 8–11 (Feb – May 2027)',
    color: '#2563eb',
    description: 'This is what separates you from generic SDE candidates. FDSEs work with messy, unstructured, and malformed enterprise data hourly. You must master data pipelines, cloud infrastructure, ORMs, and automated data quality assertions to ensure data integrity at scale.',
    goals: ['Data Quality Assertions', 'PySpark Pipelines', 'ORM Databases (SQLAlchemy)', 'Cloud & Docker Basics', 'ETL Schema Evolution'],
    courses: [
      {
        title: 'Data Engineering Zoomcamp',
        author: 'DataTalks.Club',
        platform: 'youtube',
        platformLabel: 'YouTube + GitHub',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'THE best free data engineering course. 10 weeks covering Docker, Terraform, BigQuery, dbt, Spark, Kafka, and workflow orchestration. Build real production-grade pipelines. Self-paced materials available year-round on GitHub.',
        tags: ['Data Engineering', 'Docker', 'Spark', 'dbt', 'GCP'],
        url: 'https://github.com/DataTalksClub/data-engineering-zoomcamp'
      },
      {
        title: 'Apache Spark with Python — PySpark',
        author: 'Various (search for Frank Kane or Ansh Lamba)',
        platform: 'udemy',
        platformLabel: 'Udemy / YouTube',
        price: 'Free–₹450',
        priceClass: 'paid',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Palantir Foundry runs on Spark. Learn PySpark DataFrames, transformations, aggregations, joins, and window functions. Practice with real datasets. Ansh Lamba\'s YouTube "Spark Zero to Pro" is an excellent free alternative.',
        tags: ['PySpark', 'Big Data', 'DataFrames', 'Transformations'],
        url: 'https://www.youtube.com/watch?v=94w6hPk7nkM'
      },
      {
        title: 'AWS Cloud Practitioner Certification',
        author: 'Amazon Web Services (free training)',
        platform: 'free',
        platformLabel: 'AWS (Free)',
        price: 'Free training, ₹8,500 exam',
        priceClass: 'paid',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Cloud knowledge is mandatory. This entry-level cert teaches core AWS services (EC2, S3, IAM, Lambda, VPC). The training is free on AWS Skill Builder. The exam fee is the only cost. A cert on your resume signals cloud literacy.',
        tags: ['AWS', 'Cloud', 'Certification', 'Infrastructure'],
        url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/'
      },
      {
        title: 'SQL for Data Science (Advanced SQL)',
        author: 'UC Davis — Coursera',
        platform: 'coursera',
        platformLabel: 'Coursera',
        price: 'Free to audit',
        priceClass: 'free',
        priority: 'recommended',
        priorityLabel: '⬤ Recommended',
        description: 'Level up your SQL with advanced topics: complex JOINs, window functions (RANK, LAG, LEAD), CTEs, pivot tables, and performance optimization. Essential for data-heavy FDSE work.',
        tags: ['Advanced SQL', 'Window Functions', 'CTEs', 'Analytics'],
        url: 'https://www.coursera.org/specializations/learn-sql-basics-data-science'
      },
      {
        title: 'Docker for Beginners — Full Course',
        author: 'TechWorld with Nana',
        platform: 'youtube',
        platformLabel: 'YouTube',
        price: 'Free',
        priceClass: 'free',
        priority: 'recommended',
        priorityLabel: '⬤ Recommended',
        description: 'Containers are everywhere in modern infra. Learn Docker fundamentals: images, containers, Dockerfile, docker-compose, networking, volumes. Short and practical.',
        tags: ['Docker', 'Containers', 'DevOps'],
        url: 'https://www.youtube.com/watch?v=3c-iBn73dDE'
      },
      {
        title: 'System Design Primer (GitHub Repository)',
        author: 'Donne Martin',
        platform: 'github',
        platformLabel: 'GitHub',
        price: 'Free',
        priceClass: 'free',
        priority: 'recommended',
        priorityLabel: '⬤ Recommended',
        description: 'Comprehensive open-source system design study guide. Covers load balancing, caching, database sharding, CAP theorem, and common design problems. Read alongside ByteByteGo videos.',
        tags: ['System Design', 'Architecture', 'Scalability'],
        url: 'https://github.com/donnemartin/system-design-primer'
      },
      {
        title: 'M2 Apple Silicon Docker & PySpark Setup Guide',
        author: 'Various (Medium / StackOverflow)',
        platform: 'web',
        platformLabel: 'Web (Free)',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Working with big data tools on Apple Silicon (M1/M2) has specific gotchas (ARM vs AMD64 architectures). Master configuring Docker for multi-arch builds and setting up PySpark natively on your Mac.',
        tags: ['Docker', 'M2', 'Apple Silicon', 'PySpark', 'Setup'],
        url: 'https://towardsdatascience.com/'
      },
      {
        title: 'Data Quality & Validation (Pydantic / Great Expectations)',
        author: 'Real-world Practice & Documentation',
        platform: 'web',
        platformLabel: 'Web (Free)',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Enterprise data is always broken. Learn to use Pydantic for runtime type verification and Great Expectations for running assertions on database states (e.g., checking if columns are null, formatting is uniform, IDs are unique) before loading data into your pipelines.',
        tags: ['Data Validation', 'Pydantic', 'Data Pipelines', 'Data Quality'],
        url: 'https://docs.pydantic.dev/'
      },
      {
        title: 'SQLAlchemy & Object-Relational Mapping (ORM)',
        author: 'SQLAlchemy Tutorials',
        platform: 'web',
        platformLabel: 'Web (Free)',
        price: 'Free',
        priceClass: 'free',
        priority: 'recommended',
        priorityLabel: '⬤ Recommended',
        description: 'Understand how modern apps query databases using object-oriented code instead of raw strings. Master SQLAlchemy models, sessions, relationships, lazy vs eager loading, and schema migrations using Alembic. Essential for building clean full-stack backends.',
        tags: ['ORM', 'SQLAlchemy', 'Python', 'Databases'],
        url: 'https://docs.sqlalchemy.org/en/20/tutorial/index.html'
      }
    ]
  },
  {
    id: 4,
    title: 'FDSE-Specific Skills & Projects',
    duration: 'Months 12–14 (Jun – Aug 2027)',
    color: '#facc15',
    description: 'Now you differentiate yourself. Build the consulting, communication, and AI system-thinking skills that separate an FDE from a traditional backend engineer. Modern FDEs at Palantir, Databricks, and OpenAI are expected to build agentic workflows and AI pipelines. Master LLMs, RAG, high-level/low-level system design, type safety, and Palantir-style Ontology graph modeling.',
    goals: ['Applied AI & Agentic Workflows', 'LLMs & RAG Pipelines', 'Decomposition Cases', 'Ontology Graph Modeling', 'TypeScript Integration'],
    courses: [
      {
        title: 'LangChain for LLM Application Development & RAG',
        author: 'DeepLearning.AI',
        platform: 'web',
        platformLabel: 'DeepLearning.AI',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Crucial for 2026 FDEs. Learn how to build agentic workflows and AI pipelines. Covers LangChain, building and evaluating advanced Retrieval-Augmented Generation (RAG) applications.',
        tags: ['LLM', 'RAG', 'Applied AI', 'LangChain'],
        url: 'https://www.deeplearning.ai/short-courses/'
      },
      {
        title: 'LLM Engineering: Master AI, Large Language Models & Agents',
        author: 'Ed Donner',
        platform: 'udemy',
        platformLabel: 'Udemy',
        price: '~₹450 on sale',
        priceClass: 'paid',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Deep dive into LLM engineering. Learn to design, evaluate, and deploy scalable AI agents and workflows — a mandatory skill for modern AI-driven product engineering roles.',
        tags: ['LLMs', 'AI Agents', 'Engineering', 'Workflows'],
        url: 'https://www.udemy.com/course/llm-engineering/'
      },
      {
        title: 'ByteByteGo — System Design Interview Course',
        author: 'Alex Xu',
        platform: 'youtube',
        platformLabel: 'YouTube + Newsletter',
        price: 'Free (YouTube) / $79 (Full)',
        priceClass: 'paid',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Alex Xu\'s visual system design content is the best in the industry. Start with the free YouTube channel, then consider the full course. Covers: rate limiters, notification systems, chat systems, URL shorteners, and more.',
        tags: ['System Design', 'Architecture', 'Interviews'],
        url: 'https://www.youtube.com/@ByteByteGo'
      },
      {
        title: 'Gaurav Sen — System Design Playlist',
        author: 'Gaurav Sen',
        platform: 'youtube',
        platformLabel: 'YouTube',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Conversational, deep-dive system design videos. Great for Indian engineers. Covers HLD and LLD with real examples. Perfect complement to ByteByteGo.',
        tags: ['System Design', 'HLD', 'LLD', 'Scalability'],
        url: 'https://www.youtube.com/playlist?list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX'
      },
      {
        title: 'TypeScript Full Course for Beginners',
        author: 'Dave Gray',
        platform: 'youtube',
        platformLabel: 'YouTube',
        price: 'Free',
        priceClass: 'free',
        priority: 'recommended',
        priorityLabel: '⬤ Recommended',
        description: 'TypeScript is increasingly used in Palantir\'s front-end work. This comprehensive course covers types, interfaces, generics, utility types, and integration with React. Learn after Python + Java are solid.',
        tags: ['TypeScript', 'Frontend', 'Type Safety'],
        url: 'https://www.youtube.com/watch?v=gieEQFIfgYc'
      },
      {
        title: 'Palantir Decomposition Interview Case Library',
        author: 'Palantir Prep Framework',
        platform: 'free',
        platformLabel: 'Self-Study',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Practice the Decomposition round out loud with a study partner using a 5-step framework (Clarify Goals, Entity/Ontology Modeling, Workflow Design, API Contracts, and Trade-offs). Drill these 5 core cases: (1) Crisis Response & Emergency Logistics, (2) Hospital Bed Flow Management, (3) Smart Cargo Port Bottleneck Resolution, (4) Airport Delays & Scheduling, (5) Retail Supply Chain Disruptions.',
        tags: ['Decomposition', 'Palantir', 'Case Study', 'Problem Solving'],
        url: 'https://www.palantir.com/careers/'
      },
      {
        title: 'Effective Communication for Engineers',
        author: 'Various (book: "The Pyramid Principle" by Barbara Minto)',
        platform: 'free',
        platformLabel: 'Book + Practice',
        price: '~₹500',
        priceClass: 'paid',
        priority: 'recommended',
        priorityLabel: '⬤ Recommended',
        description: 'FDSEs present to C-suite executives. Read "The Pyramid Principle" for structured communication. Practice explaining technical concepts to non-technical friends. Join Toastmasters if possible. This skill alone can make or break your interview.',
        tags: ['Communication', 'Consulting', 'Presentation'],
        url: 'https://www.amazon.in/Pyramid-Principle-Logic-Writing-Thinking/dp/0273710516'
      },
      {
        title: 'Grokking the System Design Interview',
        author: 'Design Gurus',
        platform: 'educative',
        platformLabel: 'Educative',
        price: '~₹3,000',
        priceClass: 'paid',
        priority: 'recommended',
        priorityLabel: '⬤ Recommended',
        description: 'Different from the coding patterns course — this one focuses on designing systems like URL shorteners, Instagram, Dropbox, and Twitter. Interactive, hands-on exercises. Excellent for Palantir\'s Decomposition round prep.',
        tags: ['System Design', 'Architecture', 'HLD', 'Interviews'],
        url: 'https://www.designgurus.io/course/grokking-the-system-design-interview'
      },
      {
        title: 'Ontology Graph Modeling & Digital Twin Architecture',
        author: 'Palantir Foundry Documentation',
        platform: 'web',
        platformLabel: 'Web (Free)',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Palantir\'s core technology revolves around the "Ontology" (a digital twin object graph of an organization). Learn how to model real-world business assets (e.g. flight, crew, truck, part) as graph Nodes (Object Types), Links (relationships), and Actions (state changes) rather than flat DB tables.',
        tags: ['Ontology', 'Graph Modeling', 'Digital Twins', 'Data Architecture'],
        url: 'https://www.palantir.com/platforms/foundry/'
      }
    ]
  },
  {
    id: 5,
    title: 'Interview Prep & Applications',
    duration: 'Months 15–18 (Sep – Dec 2027)',
    color: '#2563eb',
    description: 'Execute. You have built the technical, system design, and communication skills — now package yourself for FDE loops. Drill the unique components: the outsourced Karat technical screen, the rapid-learning onsite challenge, and mission-aligned behavioral interviews.',
    goals: ['Karat Speed Coding', 'Learning Round Simulator', 'STAR Value Alignment', 'Systematic Apply & Referral', 'Offer Negotiation'],
    courses: [
      {
        title: 'Striver\'s SDE Sheet (Revision)',
        author: 'Raj Vikramaditya (Striver)',
        platform: 'youtube',
        platformLabel: 'YouTube + Website',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Revise the top 191 problems from Striver\'s SDE Sheet. This is your final DSA revision — one topic per day. Time yourself: each medium problem in 25 minutes, each hard in 40 minutes.',
        tags: ['DSA Revision', 'Interview', 'Time Pressure'],
        url: 'https://takeuforward.org/interviews/strivers-sde-sheet-top-coding-interview-problems/'
      },
      {
        title: 'Behavioral Interview Prep — STAR Method',
        author: 'Various (see description)',
        platform: 'youtube',
        platformLabel: 'YouTube + Practice',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Prepare 10 STAR stories from TCS: conflicts resolved, deadlines met, projects led, mistakes recovered from. Palantir specifically asks about mission alignment and working in ambiguous environments. Practice with friends or on Pramp.com (free mock interviews).',
        tags: ['Behavioral', 'STAR', 'Communication'],
        url: 'https://www.pramp.com/'
      },
      {
        title: 'Palantir-Specific Company Research',
        author: 'Palantir blog, investor reports, and case studies',
        platform: 'web',
        platformLabel: 'Web',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Study Palantir\'s products (Foundry, Gotham, AIP, Apollo), their customers, and recent case studies. Read their blog and S-1 filing. Understand the difference between Government and Commercial tracks. Know WHY you want to be an FDSE — generic answers will get you rejected.',
        tags: ['Palantir', 'Company Research', 'Products'],
        url: 'https://www.palantir.com/newsroom/'
      },
      {
        title: 'Resume & LinkedIn Optimization',
        author: 'Self (use templates from r/EngineeringResumes)',
        platform: 'free',
        platformLabel: 'Reddit + Self',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Use the r/EngineeringResumes format. Every bullet = "Accomplished [X] by doing [Y] which resulted in [Z]." Include your projects, certifications, and quantified TCS impact. No photos, no objectives, no "skills bars."',
        tags: ['Resume', 'LinkedIn', 'Branding'],
        url: 'https://www.reddit.com/r/EngineeringResumes/'
      },
      {
        title: 'Mock Technical Interviews on Pramp & Interviewing.io',
        author: 'Pramp / Interviewing.io',
        platform: 'web',
        platformLabel: 'Web (Free)',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Do at least 15 mock interviews before applying. Pramp is free and pairs you with other candidates. Interviewing.io offers anonymous practice with real engineers. The ability to code under pressure while communicating is a LEARNED SKILL.',
        tags: ['Mock Interview', 'Practice', 'Pressure'],
        url: 'https://www.pramp.com/'
      },
      {
        title: 'Tech Interview Handbook — Full Guide',
        author: 'Yangshun Tay (ex-Meta)',
        platform: 'web',
        platformLabel: 'Web (Free)',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'The single best free resource for end-to-end interview prep. Covers resume writing, behavioral interview frameworks, coding interview strategies, and negotiation tactics. Written by an ex-Meta engineer. Read the resume and behavioral sections cover-to-cover.',
        tags: ['Interview', 'Resume', 'Behavioral', 'Negotiation'],
        url: 'https://www.techinterviewhandbook.org/'
      },
      {
        title: 'Karat Technical Interview Preparation Blueprint',
        author: 'Karat Practice Guidelines',
        platform: 'web',
        platformLabel: 'Web (Free)',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'Palantir screens candidates using Karat. This is a fast-paced 45-minute coding interview where you are expected to solve 3 progressive coding questions. To pass, you must solve at least 2.5 questions with clean time complexity. Practice speed coding under strict time constraints.',
        tags: ['Karat', 'Speed Coding', 'Technical Screen', 'Interview Prep'],
        url: 'https://karat.com/blog/posts/candidate-preparation/how-to-prepare-for-your-karat-interview/'
      },
      {
        title: 'FDE Behavioral Framework & Value Alignment Matrix',
        author: 'Palantir Core Values',
        platform: 'web',
        platformLabel: 'Web (Free)',
        price: 'Free',
        priceClass: 'free',
        priority: 'essential',
        priorityLabel: '⬤ Essential',
        description: 'FDEs must show alignment with Palantir\'s unique mission: (1) Extreme ownership, (2) Empathy for client operational struggles, (3) Navigating deep domain ambiguity, (4) Ability to push back on bad technical requests from users. Map all 10 of your STAR stories directly to these 4 principles.',
        tags: ['Behavioral', 'Culture Fit', 'Values Alignment', 'Consulting'],
        url: 'https://tryexponent.com/blog/palantir-behavioral-interview-questions'
      }
    ]
  }
];

const targetRoles = [
  {
    timing: 'Now — Month 6',
    title: 'Stay at TCS Digital (But Strategically)',
    description: 'Don\'t quit yet. Use TCS for: (1) building work experience on your resume, (2) learning enterprise patterns, (3) asking for data-related or cloud projects internally. Volunteer for AWS/Python projects. Build side projects at night.',
    companies: ['TCS Digital', 'Internal Transfers', 'Side Projects']
  },
  {
    timing: 'Month 7–10',
    title: 'SDE-1 / Associate Engineer at Product Companies',
    description: 'Your first jump. Target product-based companies that value problem-solving over pedigree. Aim for companies that work with data, B2B SaaS, or analytics. These interviews are realistic but less brutal than Palantir.',
    companies: ['Atlassian', 'Razorpay', 'Freshworks', 'Zoho', 'Postman', 'PhonePe', 'Groww', 'Zerodha']
  },
  {
    timing: 'Month 10–14',
    title: 'Data Engineer / Solutions Engineer',
    description: 'The bridge role. Data Engineer roles teach you pipelines, Spark, and cloud — exactly what FDSEs do. Solutions Engineer roles teach you client-facing technical problem solving. Either path is excellent preparation.',
    companies: ['Databricks', 'Snowflake', 'dbt Labs', 'Confluent', 'ThoughtSpot', 'Fractal Analytics', 'Tiger Analytics']
  },
  {
    timing: 'Month 14–18',
    title: 'FDSE / FDE at Target Companies',
    description: 'The final push. Apply to Palantir FDSE (Commercial track for India-based roles), and similar roles at other companies. Your stepping-stone experience + portfolio + decomposition skills make you a strong candidate.',
    companies: ['Palantir', 'Databricks', 'Confluent', 'Elastic', 'Datadog', 'MongoDB', 'HashiCorp', 'Anduril', 'Salesforce (FDE)']
  }
];

const weeklySchedule = [
  {
    day: 'Monday',
    items: [
      { time: '6:30 AM', task: 'DSA: 2 LeetCode problems (Striver/NeetCode)' },
      { time: '9 PM', task: 'Course lecture (1 hr)' },
      { time: '10 PM', task: 'Code along / exercises (30 min)' }
    ]
  },
  {
    day: 'Tuesday',
    items: [
      { time: '6:30 AM', task: 'DSA: 2 LeetCode problems' },
      { time: '9 PM', task: 'Project work (1.5 hrs)' },
      { time: '10:30 PM', task: 'SQL practice on SQLBolt (30 min)' }
    ]
  },
  {
    day: 'Wednesday',
    items: [
      { time: '6:30 AM', task: 'DSA: 2 LeetCode problems' },
      { time: '9 PM', task: 'Course lecture (1 hr)' },
      { time: '10 PM', task: 'System design reading (30 min)' }
    ]
  },
  {
    day: 'Thursday',
    items: [
      { time: '6:30 AM', task: 'DSA: 2 LeetCode problems' },
      { time: '9 PM', task: 'Project work (1.5 hrs)' },
      { time: '10:30 PM', task: 'Write a blog post / notes (30 min)' }
    ]
  },
  {
    day: 'Friday',
    items: [
      { time: '6:30 AM', task: 'DSA: 1 LeetCode problem (hard)' },
      { time: '9 PM', task: 'Course + review notes (1 hr)' },
      { time: '10 PM', task: 'Open source exploration (30 min)' }
    ]
  },
  {
    day: 'Saturday',
    items: [
      { time: '9 AM', task: 'DSA contest (LeetCode weekly)' },
      { time: '11 AM', task: 'Course deep dive (2 hrs)' },
      { time: '2 PM', task: 'Project work (2 hrs)' },
      { time: '7 PM', task: 'Mock interview or Decomposition practice' }
    ]
  },
  {
    day: 'Sunday',
    items: [
      { time: '10 AM', task: 'Week review & planning (1 hr)' },
      { time: '11 AM', task: 'Project work / portfolio (3 hrs)' },
      { time: '3 PM', task: 'System design study (1 hr)' },
      { time: '5 PM', task: 'Rest, exercise, recharge' }
    ]
  }
];




// ===== RENDER FUNCTIONS =====



function renderPhases() {
  const container = document.getElementById('phaseContents');
  container.innerHTML = phases.map(phase => `
    <div class="phase-content ${phase.id === 1 ? 'active' : ''}" data-phase="${phase.id}">
      <div class="phase-header-card animate-on-scroll">
        <div class="phase-number" style="background: ${phase.color}">
          ${phase.id}
        </div>
        <div>
          <h3>${phase.title}</h3>
          <div class="phase-duration">📅 ${phase.duration}</div>
          <p>${phase.description}</p>
          <div class="phase-goals">
            ${phase.goals.map(g => `<span class="phase-goal-tag">${g}</span>`).join('')}
          </div>
        </div>
      </div>
      <div class="courses-grid">
        ${phase.courses.map(course => `
          <div class="course-card animate-on-scroll">
            <div class="course-card-top">
              <div class="course-meta">
                <span class="course-platform platform-${course.platform}">${course.platformLabel}</span>
                <span class="course-price price-${course.priceClass}">${course.price}</span>
              </div>
              <h4>${course.title}</h4>
              <div class="course-author">by ${course.author}</div>
              <p class="course-desc">${course.description}</p>
              <div class="course-tags">
                ${course.tags.map(t => `<span class="course-tag">${t}</span>`).join('')}
              </div>
            </div>
            <div class="course-card-bottom">
              <span class="course-priority priority-${course.priority}">${course.priorityLabel}</span>
              <a href="${course.url}" target="_blank" rel="noopener" class="course-link">Open →</a>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function renderTargetRoles() {
  const container = document.getElementById('rolesTimeline');
  container.innerHTML = targetRoles.map((role, i) => `
    <div class="role-item animate-on-scroll" style="animation-delay: ${i * 0.15}s">
      <div class="role-card">
        <div class="role-timing">${role.timing}</div>
        <h3>${role.title}</h3>
        <p>${role.description}</p>
        <div class="role-companies">
          ${role.companies.map(c => `<span class="role-company">${c}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

function renderSchedule() {
  const container = document.getElementById('scheduleGrid');
  container.innerHTML = weeklySchedule.map(day => `
    <div class="schedule-day animate-on-scroll">
      <h4>${day.day}</h4>
      ${day.items.map(item => `
        <div class="schedule-item">
          <span class="time">${item.time}</span>
          <span>${item.task}</span>
        </div>
      `).join('')}
    </div>
  `).join('');
}






// Phase tabs
document.getElementById('phaseTabs').addEventListener('click', (e) => {
  const tab = e.target.closest('.phase-tab');
  if (!tab) return;

  const phase = tab.dataset.phase;

  document.querySelectorAll('.phase-tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');

  document.querySelectorAll('.phase-content').forEach(c => c.classList.remove('active'));
  document.querySelector(`.phase-content[data-phase="${phase}"]`).classList.add('active');

  // Re-trigger animations for new phase
  document.querySelectorAll('.phase-content.active .animate-on-scroll').forEach(el => {
    el.classList.remove('visible');
    requestAnimationFrame(() => {
      el.classList.add('visible');
    });
  });
});

// Scroll animations
const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

function observeScrollAnimations() {
  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    scrollObserver.observe(el);
  });
}

// Navbar scroll effect
let lastScrollY = 0;
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  navbar.classList.toggle('scrolled', window.scrollY > 50);

  // Update progress bar
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  document.getElementById('navProgressBar').style.width = scrolled + '%';

  // Update active nav link
  const sections = ['roadmap', 'target-roles', 'schedule'];
  let current = '';
  sections.forEach(id => {
    const section = document.getElementById(id);
    if (section && section.offsetTop - 200 <= window.scrollY) {
      current = id;
    }
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });

  lastScrollY = window.scrollY;
});

// Mobile menu toggle
document.getElementById('mobileMenuToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});


// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {

  renderPhases();
  renderTargetRoles();
  renderSchedule();
  observeScrollAnimations();
});
