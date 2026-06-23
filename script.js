// Mobile Navigation Menu Toggle
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const closeMenu = document.getElementById("close-menu");

if (menuToggle && mobileMenu && closeMenu) {
    menuToggle.addEventListener("click", () => {
        mobileMenu.classList.remove("hidden");
    });
    
    closeMenu.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
    });

    mobileMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.add("hidden");
        });
    });
}

// ----------------------------------------------------
// Interactive Developer Terminal
// ----------------------------------------------------
const terminalInput = document.getElementById("terminal-input");
const terminalBody = document.getElementById("terminal-body");
const terminalCmdBtns = document.querySelectorAll(".terminal-cmd-btn");

const COMMANDS = {
    help: `
        <div class="text-cyan-400 font-bold">Available Commands:</div>
        <div class="grid grid-cols-2 gap-x-4 max-w-sm mt-1">
            <div><span class="text-white font-semibold">whoami</span> - Display background info</div>
            <div><span class="text-white font-semibold">skills</span> - Display technical stack</div>
            <div><span class="text-white font-semibold">projects</span> - Display featured projects</div>
            <div><span class="text-white font-semibold">journey</span> - Print interactive milestones</div>
            <div><span class="text-white font-semibold">clear</span> - Clear console output</div>
            <div><span class="text-white font-semibold">help</span> - Display this menu</div>
        </div>
    `,
    whoami: `
        <div class="text-cyan-400 font-bold">Utkarsh Sutar - Aspiring Software Engineer</div>
        <p class="text-sm text-gray-400 mt-1">
            Computer Science student focusing on web systems, design paradigms, and scalable engineering.
            Deeply committed to mastering Data Structures, Algorithms, and engineering principles.
        </p>
    `,
    skills: `
        <div class="text-cyan-400 font-bold">Technical Skills Matrix:</div>
        <div class="flex flex-col gap-1 mt-1 text-sm text-gray-400">
            <div>🚀 <span class="text-white font-semibold">Languages:</span> Java, JavaScript, Python, C</div>
            <div>⚛️ <span class="text-white font-semibold">Frontend:</span> HTML5, CSS3, React.js, Tailwind CSS</div>
            <div>☕ <span class="text-white font-semibold">Backend:</span> Node.js, Express.js, REST APIs</div>
            <div>🗄️ <span class="text-white font-semibold">Databases:</span> MySQL, PostgreSQL, SQL, Firebase</div>
            <div>🛠️ <span class="text-white font-semibold">Tools:</span> Git, GitHub, VS Code</div>
        </div>
    `,
    projects: `
        <div class="text-cyan-400 font-bold">Featured Projects:</div>
        <div class="flex flex-col gap-2 mt-1 text-xs">
            <div>
                <span class="text-white font-bold">📚 EngiWorld:</span> 
                Academic resource portal built with React and Firebase database. 
                <span class="text-cyan-400 font-semibold">[Simulatable below]</span>
            </div>
            <div>
                <span class="text-white font-bold">🗓️ Timetable Scheduler:</span> 
                Constraint-solving algorithmic system generating conflict-free timetables in Python & SQLite.
            </div>
            <div>
                <span class="text-white font-bold">💻 Developer Portfolio:</span> 
                This responsive terminal-powered portfolio SPA using modern CSS layouts.
            </div>
        </div>
    `,
    journey: `
        <div class="text-cyan-400 font-bold">Journey Landmarks:</div>
        <div class="flex flex-col gap-1 mt-1 text-sm text-gray-400">
            <div>1. <span class="text-white font-medium">School Academic Foundations</span> ➔ Basic math and sciences.</div>
            <div>2. <span class="text-white font-medium">Computer Science Program</span> ➔ Software engineering fundamentals.</div>
            <div>3. <span class="text-white font-medium">DSA Core Practices</span> ➔ Algo challenges, Java-based logic.</div>
            <div>4. <span class="text-white font-medium">Web Systems</span> ➔ Building Full Stack SPAs.</div>
            <div>5. <span class="text-white font-medium">Software Intern</span> ➔ Hands-on professional industry experience.</div>
            <div>6. <span class="text-white font-medium">SWE Goal</span> ➔ Constructing performance systems.</div>
        </div>
    `
};

function writeToTerminal(inputVal) {
    const cleanCmd = inputVal.trim().toLowerCase();
    
    // Add command echo line
    const cmdEcho = document.createElement("div");
    cmdEcho.innerHTML = `<span class="text-cyan-400 font-semibold">guest@utkarsh:~$</span> <span class="text-white">${inputVal}</span>`;
    terminalBody.appendChild(cmdEcho);

    if (cleanCmd === "clear") {
        terminalBody.innerHTML = `
            <div>Console output cleared.</div>
            <div>Type <span class="text-cyan-400 font-semibold">help</span> to list options.</div>
            <div class="border-b border-white/5 pb-2">--------------------------------------------------</div>
        `;
    } else if (COMMANDS[cleanCmd]) {
        const responseDiv = document.createElement("div");
        responseDiv.innerHTML = COMMANDS[cleanCmd];
        terminalBody.appendChild(responseDiv);
    } else {
        const errDiv = document.createElement("div");
        errDiv.innerHTML = `<span class="text-rose-500 font-semibold">Command not found: "${inputVal}"</span>. Type <span class="text-cyan-400">help</span> for guidelines.`;
        terminalBody.appendChild(errDiv);
    }

    // Scroll to bottom
    terminalBody.scrollTop = terminalBody.scrollHeight;
}

if (terminalInput) {
    terminalInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            const val = terminalInput.value;
            writeToTerminal(val);
            terminalInput.value = "";
        }
    });
}

// Attach quick button actions
if (terminalCmdBtns) {
    terminalCmdBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const cmd = btn.getAttribute("data-cmd");
            if (cmd) {
                writeToTerminal(cmd);
            }
        });
    });
}


// ----------------------------------------------------
// Interactive Journey Map Landmarks
// ----------------------------------------------------
const journeyNodes = document.querySelectorAll(".journey-node");
const journeyDetail = document.getElementById("journey-detail");

const JOURNEY_DATA = {
    school: {
        title: "Schooling & Foundations",
        description: "Focus on establishing core mathematical abilities, basic scientific inquiry, and first contacts with computer programming fundamentals."
    },
    cs: {
        title: "Computer Science Coursework",
        description: "Engaging in-depth with core CS pillars: Operating Systems, Computer Architecture, Database Management Systems (DBMS), and Software Engineering methodologies."
    },
    dsa: {
        title: "Algorithms & Problem Solving",
        description: "Intense focus on Java programming and Data Structures & Algorithms. Developing a strong logical approach to problem-solving and optimization."
    },
    webdev: {
        title: "Web Development Studies",
        description: "Self-directed mastery of frontend styling (HTML5, CSS3, responsive systems), React.js frameworks, server logic (Node.js, Express.js), and Postgres DB structures."
    },
    internship: {
        title: "Software Development Internship",
        description: "Contributing to real software systems. Collaborating in team environments, implementing features, testing components, and utilizing Git version controls."
    },
    swe: {
        title: "Future Software Engineer",
        description: "Goal is to write performant, clean, well-documented applications and design robust technical services to address complex engineering demands."
    }
};

if (journeyNodes && journeyDetail) {
    journeyNodes.forEach(node => {
        node.addEventListener("click", () => {
            // Remove active classes
            journeyNodes.forEach(n => n.classList.remove("active"));
            
            // Add active to current
            node.classList.add("active");
            
            const nodeKey = node.getAttribute("data-node");
            const data = JOURNEY_DATA[nodeKey];
            
            if (data) {
                journeyDetail.style.opacity = 0;
                journeyDetail.style.transform = "translateY(5px)";
                
                setTimeout(() => {
                    journeyDetail.innerHTML = `
                        <h4 class="text-cyan-400 font-bold text-base flex items-center gap-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span> ${data.title}
                        </h4>
                        <p class="text-gray-400 text-sm mt-2 leading-relaxed">${data.description}</p>
                    `;
                    journeyDetail.style.opacity = 1;
                    journeyDetail.style.transform = "translateY(0px)";
                }, 200);
            }
        });
    });
}


// ----------------------------------------------------
// EngiWorld Flow Simulator
// ----------------------------------------------------
const triggerSimBtn = document.getElementById("trigger-simulator");
const closeSimBtn = document.getElementById("close-simulator");
const simContainer = document.getElementById("simulator-container");
const simBody = document.getElementById("sim-body");
const simSteps = document.querySelectorAll(".sim-step");

let simState = {
    step: 1,
    year: "",
    dept: "",
    resource: ""
};

function renderSimStep() {
    // Update step UI indicators
    simSteps.forEach(stepEl => {
        const stepNum = parseInt(stepEl.getAttribute("data-sim-step"));
        if (stepNum <= simState.step) {
            stepEl.classList.add("text-cyan-400");
            stepEl.classList.remove("text-gray-500");
            stepEl.querySelector("div").style.borderColor = "#00adb5";
            if (stepNum < simState.step) {
                stepEl.querySelector("div").style.background = "rgba(0, 173, 181, 0.2)";
                stepEl.querySelector("div").innerHTML = "✓";
            } else {
                stepEl.querySelector("div").style.background = "rgba(0, 173, 181, 0.1)";
                stepEl.querySelector("div").innerHTML = stepNum;
            }
        } else {
            stepEl.classList.add("text-gray-500");
            stepEl.classList.remove("text-cyan-400");
            stepEl.querySelector("div").style.borderColor = "rgba(255,255,255,0.1)";
            stepEl.querySelector("div").style.background = "transparent";
            stepEl.querySelector("div").innerHTML = stepNum;
        }
    });

    // Render inner content panels based on state
    if (simState.step === 1) {
        simBody.innerHTML = `
            <div class="sim-panel flex flex-col gap-4 items-center animate-fade">
                <h4 class="text-white font-bold text-base">Select Academic Year</h4>
                <div class="flex flex-wrap justify-center gap-3 mt-2">
                    <button class="sim-option-btn px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/5 text-sm text-gray-300 font-semibold hover:text-cyan-400 transition-all" data-val="1st Year">1st Year</button>
                    <button class="sim-option-btn px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/5 text-sm text-gray-300 font-semibold hover:text-cyan-400 transition-all" data-val="2nd Year">2nd Year</button>
                    <button class="sim-option-btn px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/5 text-sm text-gray-300 font-semibold hover:text-cyan-400 transition-all" data-val="3rd Year">3rd Year</button>
                    <button class="sim-option-btn px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/5 text-sm text-gray-300 font-semibold hover:text-cyan-400 transition-all" data-val="4th Year">4th Year</button>
                </div>
            </div>
        `;
    } else if (simState.step === 2) {
        simBody.innerHTML = `
            <div class="sim-panel flex flex-col gap-4 items-center animate-fade">
                <h4 class="text-white font-bold text-base">Select Branch Department</h4>
                <p class="text-xs text-gray-500 font-medium">Selected: ${simState.year}</p>
                <div class="flex flex-wrap justify-center gap-3 mt-2">
                    <button class="sim-option-btn px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/5 text-sm text-gray-300 font-semibold hover:text-cyan-400 transition-all" data-val="Computer Science">Computer Science</button>
                    <button class="sim-option-btn px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/5 text-sm text-gray-300 font-semibold hover:text-cyan-400 transition-all" data-val="Information Tech">Information Tech</button>
                    <button class="sim-option-btn px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/5 text-sm text-gray-300 font-semibold hover:text-cyan-400 transition-all" data-val="Electronics">Electronics</button>
                    <button class="sim-option-btn px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/5 text-sm text-gray-300 font-semibold hover:text-cyan-400 transition-all" data-val="Mechanical">Mechanical</button>
                </div>
            </div>
        `;
    } else if (simState.step === 3) {
        simBody.innerHTML = `
            <div class="sim-panel flex flex-col gap-4 items-center animate-fade">
                <h4 class="text-white font-bold text-base">Select Syllabus / Material Resource</h4>
                <p class="text-xs text-gray-500 font-medium">Selected: ${simState.year} | ${simState.dept}</p>
                <div class="flex flex-wrap justify-center gap-3 mt-2">
                    <button class="sim-option-btn px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/5 text-sm text-gray-300 font-semibold hover:text-cyan-400 transition-all" data-val="Syllabus PDF">Syllabus PDF</button>
                    <button class="sim-option-btn px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/5 text-sm text-gray-300 font-semibold hover:text-cyan-400 transition-all" data-val="Previous Year Papers">Previous Year Papers</button>
                    <button class="sim-option-btn px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/5 text-sm text-gray-300 font-semibold hover:text-cyan-400 transition-all" data-val="Lecture Notes">Lecture Notes</button>
                </div>
            </div>
        `;
    } else if (simState.step === 4) {
        simBody.innerHTML = `
            <div class="sim-panel flex flex-col gap-5 items-center max-w-sm w-full animate-fade">
                <h4 class="text-white font-bold text-base">Simulating Material Download...</h4>
                <p class="text-xs text-cyan-400 font-semibold font-mono tracking-wide" id="progress-val">Connecting to Firebase node...</p>
                
                <!-- Linear Progress Bar -->
                <div class="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                    <div class="bg-[#00adb5] h-full rounded-full transition-all duration-100" id="progress-bar-el" style="width: 0%"></div>
                </div>
            </div>
        `;
        
        simulateDownload();
    }
}

function simulateDownload() {
    let progress = 0;
    const progressVal = document.getElementById("progress-val");
    const progressBarEl = document.getElementById("progress-bar-el");
    
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 5;
        if (progress > 100) progress = 100;
        
        if (progressBarEl) {
            progressBarEl.style.width = `${progress}%`;
        }
        if (progressVal) {
            progressVal.innerHTML = `Downloading ${simState.resource}... ${progress}%`;
        }
        
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                showDownloadSuccess();
            }, 300);
        }
    }, 120);
}

function showDownloadSuccess() {
    simSteps.forEach(stepEl => {
        if (stepEl.getAttribute("data-sim-step") === "4") {
            stepEl.querySelector("div").style.background = "rgba(0, 173, 181, 0.2)";
            stepEl.querySelector("div").innerHTML = "✓";
        }
    });

    simBody.innerHTML = `
        <div class="sim-panel flex flex-col gap-4 items-center animate-fade">
            <span class="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center text-xl font-bold">✓</span>
            <h4 class="text-white font-bold text-base mt-2">Download Completed Successfully!</h4>
            <div class="bg-[#0b0c13] border border-white/5 p-3 rounded-lg text-xs max-w-xs text-gray-400 text-left flex flex-col gap-1 mt-1">
                <div>📁 <span class="text-white">Resource:</span> ${simState.resource}</div>
                <div>📍 <span class="text-white">Department:</span> ${simState.dept}</div>
                <div>🎓 <span class="text-white">Curriculum:</span> ${simState.year}</div>
            </div>
            <button class="mt-4 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-600 text-black font-semibold text-xs transition-all" id="restart-sim">
                Restart Simulator
            </button>
        </div>
    `;
    
    document.getElementById("restart-sim").addEventListener("click", () => {
        simState = { step: 1, year: "", dept: "", resource: "" };
        renderSimStep();
    });
}

// Attach Simulator Panel Listeners
if (simBody) {
    simBody.addEventListener("click", (e) => {
        const btn = e.target.closest(".sim-option-btn");
        if (btn) {
            const val = btn.getAttribute("data-val");
            if (simState.step === 1) {
                simState.year = val;
                simState.step = 2;
            } else if (simState.step === 2) {
                simState.dept = val;
                simState.step = 3;
            } else if (simState.step === 3) {
                simState.resource = val;
                simState.step = 4;
            }
            renderSimStep();
        }
    });
}

if (triggerSimBtn) {
    triggerSimBtn.addEventListener("click", () => {
        simState = { step: 1, year: "", dept: "", resource: "" };
        simContainer.classList.remove("hidden");
        renderSimStep();
        setTimeout(() => {
            simContainer.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 100);
    });
}

if (closeSimBtn) {
    closeSimBtn.addEventListener("click", () => {
        simContainer.classList.add("hidden");
    });
}


// ----------------------------------------------------
// Dynamic GitHub Contributions Graph Generator
// ----------------------------------------------------
const githubGrid = document.getElementById("github-grid");

if (githubGrid) {
    // Standard contribution shades (Github Dark Theme)
    const shades = [
        "bg-[#161b22]", // Level 0 (no activity)
        "bg-[#0e4429]", // Level 1
        "bg-[#006d32]", // Level 2
        "bg-[#26a641]", // Level 3
        "bg-[#39d353]"  // Level 4
    ];
    
    // We will render 53 weeks x 7 columns (371 days)
    // To make it look realistic, let's create a patterns generator
    // Weekdays are generally busier than weekends, holidays have gaps, and certain months are high activity.
    let cellsHtml = "";
    
    for (let week = 0; week < 53; week++) {
        cellsHtml += `<div class="grid grid-rows-7 gap-1">`;
        
        for (let day = 0; day < 7; day++) {
            // Determine level based on random stats + standard distribution
            let level = 0;
            const rand = Math.random();
            
            // Weekdays (1-5) get higher commits, weekends (0, 6) get less
            const isWeekend = (day === 0 || day === 6);
            
            if (isWeekend) {
                if (rand > 0.85) level = 1;
                else if (rand > 0.95) level = 2;
                else level = 0;
            } else {
                if (rand > 0.85) level = 4;
                else if (rand > 0.65) level = 3;
                else if (rand > 0.45) level = 2;
                else if (rand > 0.20) level = 1;
                else level = 0;
            }
            
            // Add some completely empty streaks/weeks to look natural
            if (week === 12 || week === 13 || week === 34) {
                level = 0;
            }
            // Add some high-velocity project periods (streaks)
            if ((week >= 20 && week <= 22) || (week >= 44 && week <= 46)) {
                if (level < 3) level += 1;
            }
            
            cellsHtml += `<div class="git-day w-2 sm:w-2.5 h-2 sm:h-2.5 ${shades[level]}" title="Contributions on day ${day}, week ${week}: ${level * 2} commits"></div>`;
        }
        
        cellsHtml += `</div>`;
    }
    
    githubGrid.innerHTML = cellsHtml;
}


// ----------------------------------------------------
// Clipboard Operations (Copy Email)
// ----------------------------------------------------
const copyEmailBtn = document.getElementById("copy-email-btn");

if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
        const emailAddress = copyEmailBtn.getAttribute("data-email");
        if (emailAddress) {
            navigator.clipboard.writeText(emailAddress).then(() => {
                // Temporary button UI feedback
                const origText = copyEmailBtn.innerText;
                copyEmailBtn.innerText = "✓ Copied!";
                copyEmailBtn.style.color = "#50fa7b";
                
                setTimeout(() => {
                    copyEmailBtn.innerText = origText;
                    copyEmailBtn.style.color = "";
                }, 2000);
            }).catch(err => {
                console.error("Clipboard copy failed:", err);
            });
        }
    });
}
