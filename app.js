// Routing and App Logic
const app = {
    currentRoute: "/rb/01-problem",
    artifacts: {},

    init() {
        this.cacheDOM();
        this.bindEvents();
        this.loadState();
        this.handleRouting();

        // Handle browser back/forward
        window.addEventListener("popstate", () => this.handleRouting());
    },

    cacheDOM() {
        this.navLinks = document.querySelectorAll(".kp-nav-link");
        this.routeBody = document.getElementById("kp-route-body");
        this.breadcrumb = document.getElementById("kp-breadcrumb");
        this.heading = document.getElementById("kp-route-heading");
        this.subtext = document.getElementById("kp-route-subtext");
        this.stepProgress = document.getElementById("kp-step-progress");
        this.statusBadge = document.getElementById("kp-status-badge");
        this.workspaceTitle = document.getElementById("kp-workspace-title");
        this.lovablePrompt = document.getElementById("lovable-prompt");

        this.btnNext = document.getElementById("btn-next-step");
        this.proofFooter = document.getElementById("proof-footer");
        this.btnCopyPrompt = document.getElementById("btn-copy-prompt");
        this.btnItWorked = document.getElementById("btn-it-worked");
        this.btnError = document.getElementById("btn-error");
        this.btnAddScreenshot = document.getElementById("btn-add-screenshot");
    },

    bindEvents() {
        document.addEventListener("click", (e) => {
            if (e.target.matches(".kp-nav-link")) {
                e.preventDefault();
                const route = e.target.getAttribute("data-route");
                this.navigate(route);
            }
        });

        this.btnCopyPrompt.addEventListener("click", () => {
            navigator.clipboard.writeText(this.lovablePrompt.value);
            const originalText = this.btnCopyPrompt.innerText;
            this.btnCopyPrompt.innerText = "Copied!";
            setTimeout(() => this.btnCopyPrompt.innerText = originalText, 2000);
        });

        this.btnItWorked.addEventListener("click", () => this.saveArtifact("Success: System verified."));
        this.btnError.addEventListener("click", () => alert("Keep refining the prompt until it works!"));
        this.btnAddScreenshot.addEventListener("click", () => {
            const url = prompt("Enter artifact URL (Image or Link):");
            if (url) this.saveArtifact(url);
        });

        this.btnNext.addEventListener("click", () => {
            const currentStep = STEPS_DATA[this.currentRoute]?.step;
            if (currentStep && currentStep < 8) {
                const nextRoute = Object.keys(STEPS_DATA).find(r => STEPS_DATA[r].step === currentStep + 1);
                if (nextRoute) this.navigate(nextRoute);
            } else if (currentStep === 8) {
                this.navigate("/rb/proof");
            }
        });
    },

    loadState() {
        for (let i = 1; i <= 8; i++) {
            const key = `${STEP_ARTIFACT_PREFIX}${i}${STEP_ARTIFACT_SUFFIX}`;
            this.artifacts[i] = localStorage.getItem(key);
        }
    },

    saveArtifact(value) {
        const step = STEPS_DATA[this.currentRoute]?.step;
        if (!step) return;

        const key = `${STEP_ARTIFACT_PREFIX}${step}${STEP_ARTIFACT_SUFFIX}`;
        localStorage.setItem(key, value);
        this.artifacts[step] = value;

        alert("Artifact saved! Next step unlocked.");
        this.updateGating();
        this.render();
    },

    navigate(route) {
        const step = STEPS_DATA[route]?.step;

        // Gating Check: Cannot go to step X if X-1 artifact is missing
        if (step > 1) {
            for (let i = 1; i < step; i++) {
                if (!this.artifacts[i]) {
                    alert(`Step ${i} is not complete. Please finish it first.`);
                    return;
                }
            }
        }

        if (route === "/rb/proof") {
            // Check all 8 steps
            for (let i = 1; i <= 8; i++) {
                if (!this.artifacts[i]) {
                    alert(`Please complete all 8 steps before accessing Proof.`);
                    return;
                }
            }
        }

        window.history.pushState({}, "", route);
        this.handleRouting();
    },

    handleRouting() {
        const path = window.location.pathname;
        const hash = window.location.hash.replace('#', '');

        // Handle routes from path or hash (more robust for local files)
        let route = hash || path;

        // If it's a file path (contains index.html or doesn't start with /rb), default to first step
        if (!route.startsWith("/rb") || route.includes("index.html")) {
            route = "/rb/01-problem";
        }

        this.currentRoute = route;
        this.render();
        window.scrollTo(0, 0);
    },

    updateGating() {
        const data = STEPS_DATA[this.currentRoute];
        if (!data) {
            this.proofFooter.style.display = "none";
            return;
        }

        this.proofFooter.style.display = "block";
        const isCurrentComplete = !!this.artifacts[data.step];
        this.btnNext.disabled = !isCurrentComplete;

        // Update nav links disabled state
        this.navLinks.forEach(link => {
            const route = link.getAttribute("data-route");
            const step = STEPS_DATA[route]?.step || 9; // Proof is 9

            let allowed = true;
            if (step > 1) {
                for (let i = 1; i < step; i++) {
                    if (!this.artifacts[i]) {
                        allowed = false;
                        break;
                    }
                }
            }

            if (allowed) {
                link.classList.remove("disabled");
                link.style.opacity = "1";
                link.style.pointerEvents = "auto";
            } else {
                link.classList.add("disabled");
                link.style.opacity = "0.4";
                link.style.pointerEvents = "none";
            }
        });
    },

    render() {
        const data = STEPS_DATA[this.currentRoute];

        // Update Nav Active State
        this.navLinks.forEach(link => {
            link.classList.toggle("active", link.getAttribute("data-route") === this.currentRoute);
        });

        if (this.currentRoute === "/rb/proof") {
            this.renderProofPage();
            return;
        }

        if (!data) {
            this.routeBody.innerHTML = "<h2>404 - Page Not Found</h2>";
            return;
        }

        // Update Headers
        this.breadcrumb.innerText = data.breadcrumb;
        this.heading.innerText = data.heading;
        this.subtext.innerText = data.subtext;
        this.stepProgress.innerText = `Project 3 — Step ${data.step} of 8`;

        const isComplete = !!this.artifacts[data.step];
        this.statusBadge.innerText = isComplete ? "Completed" : "In Progress";
        this.statusBadge.className = `kp-status-badge ${isComplete ? 'kp-status-complete' : 'kp-status-not-started'}`;

        this.workspaceTitle.innerText = `${data.breadcrumb} Workspace`;
        this.lovablePrompt.value = data.prompt;

        // Render Workspace Content
        this.routeBody.innerHTML = `
            <div class="workspace-content">
                <h3 class="serif">Your Task</h3>
                <p>${data.prompt.replace(/\n/g, '<br>')}</p>
                
                <div class="artifact-status mt-4 p-4" style="background: var(--kp-color-bg); border-radius: 8px;">
                    <h4 class="kp-heading-small">Artifact Status</h4>
                    ${isComplete ?
                `<p style="color: var(--kp-color-accent); font-weight: 600;">✓ Submited: ${this.artifacts[data.step]}</p>` :
                `<p>No artifact uploaded yet. Use the build panel to submit.</p>`
            }
                </div>
            </div>
        `;

        this.updateGating();
    },

    renderProofPage() {
        this.breadcrumb.innerText = "Final Submission";
        this.heading.innerText = "Proof of Work";
        this.subtext.innerText = "Summarize your build and submit your project links.";
        this.stepProgress.innerText = "Project 3 — Complete";
        this.statusBadge.innerText = "Ready to Ship";
        this.workspaceTitle.innerText = "Submission Summary";
        this.proofFooter.style.display = "none";

        const links = JSON.parse(localStorage.getItem(PROOF_LINKS_KEY) || '{"lovable":"", "github":"", "deploy":""}');

        let stepsHtml = "";
        for (let i = 1; i <= 8; i++) {
            const stepData = Object.values(STEPS_DATA).find(s => s.step === i);
            stepsHtml += `
                <div class="proof-step-row">
                    <div class="proof-step-info">
                        <div class="proof-status-dot complete"></div>
                        <div>
                            <span style="font-weight: 600;">Step ${i}: ${stepData.breadcrumb}</span>
                            <p class="kp-text-muted">${this.artifacts[i]}</p>
                        </div>
                    </div>
                </div>
            `;
        }

        this.routeBody.innerHTML = `
            <div class="proof-container">
                <div class="proof-steps-summary mb-4">
                    <h3 class="serif mb-2">Step Completion</h3>
                    ${stepsHtml}
                </div>

                <div class="proof-links-form mt-4">
                    <h3 class="serif">Final Project Links</h3>
                    
                    <div class="form-group mb-2">
                        <label class="kp-heading-small">Lovable Project Link</label>
                        <input type="text" id="link-lovable" class="kp-input" placeholder="https://lovable.dev/projects/..." value="${links.lovable}">
                    </div>
                    
                    <div class="form-group mb-2">
                        <label class="kp-heading-small">GitHub Repository Link</label>
                        <input type="text" id="link-github" class="kp-input" placeholder="https://github.com/..." value="${links.github}">
                    </div>
                    
                    <div class="form-group mb-4">
                        <label class="kp-heading-small">Deployment URL</label>
                        <input type="text" id="link-deploy" class="kp-input" placeholder="https://project-name.vercel.app" value="${links.deploy}">
                    </div>

                    <button id="btn-save-links" class="kp-btn kp-btn-secondary w-full mb-2">Save Links</button>
                    <button id="btn-copy-submission" class="kp-btn kp-btn-primary w-full">Copy Final Submission</button>
                </div>
            </div>
        `;

        // Bind Proof Events
        document.getElementById("btn-save-links").onclick = () => {
            const newLinks = {
                lovable: document.getElementById("link-lovable").value,
                github: document.getElementById("link-github").value,
                deploy: document.getElementById("link-deploy").value
            };
            localStorage.setItem(PROOF_LINKS_KEY, JSON.stringify(newLinks));
            alert("Links saved!");
        };

        document.getElementById("btn-copy-submission").onclick = () => {
            const l = JSON.parse(localStorage.getItem(PROOF_LINKS_KEY) || '{}');
            const summary = `AI RESUME BUILDER - FINAL SUBMISSION\n\n` +
                `Steps 1-8: COMPLETED\n` +
                `Lovable: ${l.lovable || 'N/A'}\n` +
                `GitHub: ${l.github || 'N/A'}\n` +
                `Deploy: ${l.deploy || 'N/A'}`;
            navigator.clipboard.writeText(summary);
            alert("Submission summary copied to clipboard!");
        };
    }
};

app.init();
