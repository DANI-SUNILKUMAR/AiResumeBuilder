const STEPS_DATA = {
    "/rb/01-problem": {
        step: 1,
        breadcrumb: "Define the Challenge",
        heading: "Is Resume Overload Real?",
        subtext: "Manual resume tailoring is dead. We need to solve the scale.",
        prompt: "Context: I am building an AI Resume Builder that tailors resumes to specific job descriptions using LLMs.\nTask: Draft a problem statement that highlights the inefficiency of manual tailoring and the mismatch between generic resumes and ATS algorithms.\nConstraints: Focused on time-to-apply and accuracy.",
        expectedArtifact: "problem_statement"
    },
    "/rb/02-market": {
        step: 2,
        breadcrumb: "Market Fit",
        heading: "Who Actually Needs This?",
        subtext: "Identifying our high-intent users and existing gaps.",
        prompt: "Task: Conduct a brief market analysis. Identify 3 competitor types (traditional builders, AI wrappers, manual services) and define our Unique Value Proposition (UVP).\nConstraints: Aim for a concise table format.",
        expectedArtifact: "market_analysis"
    },
    "/rb/03-architecture": {
        step: 3,
        breadcrumb: "System Design",
        heading: "The Engine Under the Hood",
        subtext: "How the data flows from PDF to Tailored Resume.",
        prompt: "Task: Outline the high-level system architecture. Include: PDF Parser, LLM Orchestrator (LangChain/Vercel AI SDK), and Resume Exporter (PDF/DOCX).\nConstraints: List components and their primary responsibilities.",
        expectedArtifact: "architecture_diagram"
    },
    "/rb/04-hld": {
        step: 4,
        breadcrumb: "High Level Design",
        heading: "Infrastructure & Scalability",
        subtext: "Choosing the stack and database schema.",
        prompt: "Task: Design the HLD. Specify the stack (e.g., Next.js, Supabase, OpenAI). Outline the core database tables (User, Resume, JobDescription, TailoredResume).\nConstraints: JSON schema style for tables.",
        expectedArtifact: "hld_spec"
    },
    "/rb/05-lld": {
        step: 5,
        breadcrumb: "Low Level Design",
        heading: "Component Logic",
        subtext: "Detailing the prompt engineering and state management.",
        prompt: "Task: Write the LLD for the 'Resume Tailoring Engine'. Describe the prompt template structure and the fallback logic if the LLM output is malformed.\nConstraints: Focus on the 'TailorResume' function signature.",
        expectedArtifact: "lld_spec"
    },
    "/rb/06-build": {
        step: 6,
        breadcrumb: "Execution",
        heading: "Building the MVP",
        subtext: "Setting up the repo and core interface.",
        prompt: "Task: Initialize the project repo. Set up the basic UI layout for 'Upload Resume' and 'Input Job Description' components.\nConstraints: Provide a link to the Lovable project or GitHub repo.",
        expectedArtifact: "build_url"
    },
    "/rb/07-test": {
        step: 7,
        breadcrumb: "Quality Assurance",
        heading: "Testing the AI",
        subtext: "Verifying output quality and edge cases.",
        prompt: "Task: Create a test checklist with 5 items: PDF parse accuracy, prompt hallucination check, ATS score improvement, multi-page support, and download functionality.\nConstraints: Mark each as passed in the workspace.",
        expectedArtifact: "test_checklist"
    },
    "/rb/08-ship": {
        step: 8,
        breadcrumb: "Deployment",
        heading: "Going Live",
        subtext: "Deploying to production and final verification.",
        prompt: "Task: Deploy the application (Vercel/Netlify). Run one final end-to-end test with a real job description.\nConstraints: Provide the live deployment URL.",
        expectedArtifact: "deploy_url"
    }
};

const PROOF_LINKS_KEY = "rb_final_links";
const STEP_ARTIFACT_PREFIX = "rb_step_";
const STEP_ARTIFACT_SUFFIX = "_artifact";
