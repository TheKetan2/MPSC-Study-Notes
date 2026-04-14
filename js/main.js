const topics = [
    {
        id: "shivaji-admin",
        subject: "Maharashtra History",
        title: "Shivaji Maharaj: Administration and Ashtapradhan",
        priority: "high",
        expectedQuestions: 3,
        whyImportant: [
            "Asked repeatedly in prelims and mains short notes.",
            "High overlap with governance, military, and revenue themes.",
            "Easy scoring when office-role mapping is memorized clearly."
        ],
        highYield: [
            "Ashtapradhan posts and duties",
            "Revenue system: Chauth and Sardeshmukhi",
            "Fort management and military chain of command",
            "Naval policy and coastal defense strategy"
        ],
        mnemonics: [
            "PA-MA-SA-MA-SE-SU-NYA-PAN for core council order.",
            "4R rule for revision: Role, Rank, Revenue, Relevance."
        ],
        infographic: [
            { label: "Ashtapradhan Mapping", value: 95 },
            { label: "Revenue Terms", value: 88 },
            { label: "Military Structure", value: 82 },
            { label: "Naval Initiatives", value: 74 }
        ],
        quiz: [
            {
                question: "Which office in Ashtapradhan primarily handled finance?",
                options: ["Sumant", "Amatya", "Sachiv", "Senapati"],
                answer: 1,
                explanation: "Amatya handled revenue and accounts in the administration structure."
            },
            {
                question: "Chauth in Maratha administration broadly referred to:",
                options: [
                    "25% tax/tribute share",
                    "Land survey method",
                    "Judicial appeal process",
                    "Fort security tax only"
                ],
                answer: 0,
                explanation: "Chauth was generally one-fourth exaction from territories."
            }
        ]
    },
    {
        id: "peshwa-decline",
        subject: "Maharashtra History",
        title: "Peshwa Period and Decline of Maratha Power",
        priority: "high",
        expectedQuestions: 3,
        whyImportant: [
            "Treaty-based questions come frequently in objective exams.",
            "Cause-effect sequence helps in mains analytical answers.",
            "Panipat and post-Panipat politics are high-yield areas."
        ],
        highYield: [
            "Timeline of major Peshwas",
            "Third Battle of Panipat causes and outcomes",
            "Treaty of Bassein and British influence",
            "Internal factionalism and military fatigue"
        ],
        mnemonics: [
            "B-B-N-M for early Peshwa sequence in quick recall.",
            "PANI checklist: Politics, Alliances, Naval gaps, Internal conflict."
        ],
        infographic: [
            { label: "Panipat Impact", value: 92 },
            { label: "Treaty Questions", value: 89 },
            { label: "Leadership Transition", value: 80 },
            { label: "British Expansion Links", value: 85 }
        ],
        quiz: [
            {
                question: "Treaty of Bassein (1802) is associated with:",
                options: ["Balaji Vishwanath", "Madhavrao I", "Baji Rao II", "Nana Phadnavis"],
                answer: 2,
                explanation: "The treaty was signed by Baji Rao II with the British."
            },
            {
                question: "A major result of the Third Battle of Panipat was:",
                options: [
                    "Immediate British withdrawal",
                    "Strengthened Maratha northern expansion",
                    "Severe Maratha strategic setback",
                    "End of Peshwa institution in 1761 itself"
                ],
                answer: 2,
                explanation: "Panipat caused massive losses and strategic weakening."
            }
        ]
    },
    {
        id: "maha-geography",
        subject: "Geography",
        title: "Maharashtra Geography: Rivers, Relief, and Agro Zones",
        priority: "high",
        expectedQuestions: 4,
        whyImportant: [
            "Map-based and region-based MCQs appear every year.",
            "Links static geography with agriculture and climate current affairs.",
            "Fast revision area with high accuracy potential."
        ],
        highYield: [
            "West-flowing vs east-flowing rivers",
            "Konkan, Desh, and Vidarbha regional patterns",
            "Rainfall distribution and drought-prone belts",
            "Major soils and crop suitability"
        ],
        mnemonics: [
            "KDV frame: Konkan, Desh, Vidarbha for quick zonal recall.",
            "B-C-R: Basalt, Cotton soil, Rainfall contrast."
        ],
        infographic: [
            { label: "River System", value: 90 },
            { label: "Regional Mapping", value: 94 },
            { label: "Soil-Crop Match", value: 86 },
            { label: "Rainfall Pattern", value: 88 }
        ],
        quiz: [
            {
                question: "Which belt in Maharashtra receives the highest rainfall?",
                options: ["Vidarbha interior", "Konkan coast", "Marathwada plateau", "Western Khandesh"],
                answer: 1,
                explanation: "The Konkan coastal stretch receives the highest monsoon rainfall."
            },
            {
                question: "Black cotton soil in Maharashtra is strongly linked with:",
                options: ["Lateritic hills", "Basaltic Deccan trap region", "Deltaic plains", "Coastal alluvium"],
                answer: 1,
                explanation: "Deccan trap basalt weathering supports black cotton soil formation."
            }
        ]
    },
    {
        id: "polity-rights",
        subject: "Polity",
        title: "Fundamental Rights, DPSP, and Duties",
        priority: "high",
        expectedQuestions: 4,
        whyImportant: [
            "Constitutional articles are among the most repeatedly tested topics.",
            "Mains answers need rights-vs-duties balance.",
            "Easy to score with article-wise micro notes."
        ],
        highYield: [
            "Articles 12 to 35 mapping",
            "Reasonable restrictions and constitutional remedies",
            "DPSP classification and policy links",
            "Fundamental duties and civic application"
        ],
        mnemonics: [
            "R-E-C-C-R for key rights blocks: Equality, Freedom, Exploitation, Religion, Culture, Remedies.",
            "DPSP 3-track: Social, Gandhian, Liberal-intellectual."
        ],
        infographic: [
            { label: "Rights Articles", value: 96 },
            { label: "DPSP Themes", value: 82 },
            { label: "Duties Linkage", value: 78 },
            { label: "Case-based Questions", value: 84 }
        ],
        quiz: [
            {
                question: "Article 32 is commonly called:",
                options: [
                    "Right to Equality",
                    "Right against Exploitation",
                    "Right to Constitutional Remedies",
                    "Right to Education"
                ],
                answer: 2,
                explanation: "Article 32 enables constitutional remedies through courts."
            },
            {
                question: "Fundamental duties are listed in:",
                options: ["Part III", "Part IV", "Part IVA", "Part V"],
                answer: 2,
                explanation: "Fundamental duties are in Part IVA of the Constitution."
            }
        ]
    },
    {
        id: "economy-core",
        subject: "Economy",
        title: "Budget, Fiscal Deficit, RBI, and Inflation Basics",
        priority: "medium",
        expectedQuestions: 3,
        whyImportant: [
            "Economy basics are often tested through practical policy examples.",
            "Helpful for interpreting current affairs in prelims.",
            "Strong base topic for mains economy answers."
        ],
        highYield: [
            "Types of deficit and their implications",
            "Repo rate, reverse repo, and liquidity control",
            "Budget terms: revenue vs capital",
            "Inflation indicators and policy response"
        ],
        mnemonics: [
            "RCRD: Revenue, Capital, Receipts, Deficit.",
            "RRI loop: Rate change, Rupee flow, Inflation impact."
        ],
        infographic: [
            { label: "Deficit Terms", value: 84 },
            { label: "RBI Instruments", value: 87 },
            { label: "Budget Vocabulary", value: 81 },
            { label: "Inflation Analysis", value: 79 }
        ],
        quiz: [
            {
                question: "Repo rate is the rate at which:",
                options: [
                    "RBI borrows from public",
                    "Banks borrow short-term funds from RBI",
                    "Government borrows from foreign banks",
                    "Banks lend to customers"
                ],
                answer: 1,
                explanation: "Repo rate is the short-term borrowing rate for banks from RBI."
            }
        ]
    },
    {
        id: "environment-core",
        subject: "Environment",
        title: "Biodiversity, Western Ghats, and Environmental Laws",
        priority: "medium",
        expectedQuestions: 2,
        whyImportant: [
            "Environment gives direct MCQs with factual conservation links.",
            "Maharashtra-specific biodiversity hotspots are frequently asked.",
            "Acts and conventions are scoring with quick revision sheets."
        ],
        highYield: [
            "Biodiversity hotspots and endemic species logic",
            "Protected area categories and examples",
            "Environmental Protection Act and Wildlife Protection Act",
            "Climate commitments and adaptation terms"
        ],
        mnemonics: [
            "P-W-C: Protected Areas, Wildlife, Climate.",
            "LAW frame: Legislation, Areas, Wildlife."
        ],
        infographic: [
            { label: "Protected Areas", value: 83 },
            { label: "Law-Based MCQs", value: 86 },
            { label: "Climate Concepts", value: 74 },
            { label: "Maharashtra Biodiversity", value: 80 }
        ],
        quiz: [
            {
                question: "Western Ghats are important because they are:",
                options: [
                    "A desert ecosystem",
                    "A global biodiversity hotspot",
                    "An alluvial plain",
                    "A cold desert plateau"
                ],
                answer: 1,
                explanation: "Western Ghats are recognized as a major biodiversity hotspot."
            }
        ]
    }
];

const dom = {
    topicGrid: document.getElementById("topic-grid"),
    topicDetail: document.getElementById("topic-detail"),
    heroStats: document.getElementById("hero-stats"),
    searchInput: document.getElementById("search-input"),
    subjectFilter: document.getElementById("subject-filter"),
    priorityFilter: document.getElementById("priority-filter"),
    syllabusInput: document.getElementById("syllabus-input"),
    parseBtn: document.getElementById("parse-syllabus-btn"),
    syllabusPreview: document.getElementById("syllabus-preview")
};

let activeTopicId = topics[0].id;

function priorityClass(priority) {
    if (priority === "high") return "high";
    if (priority === "medium") return "medium";
    return "low";
}

function renderHeroStats() {
    const total = topics.length;
    const highPriority = topics.filter((t) => t.priority === "high").length;
    const totalQuestions = topics.reduce((sum, t) => sum + t.expectedQuestions, 0);
    const subjects = new Set(topics.map((t) => t.subject)).size;

    dom.heroStats.innerHTML = `
        <span class="stat-pill">${total} core topics loaded</span>
        <span class="stat-pill">${highPriority} high-priority topics</span>
        <span class="stat-pill">${totalQuestions}+ expected exam questions focus</span>
        <span class="stat-pill">${subjects} subjects in dashboard</span>
    `;
}

function renderSubjectFilter() {
    const subjects = [...new Set(topics.map((t) => t.subject))];
    subjects.forEach((subject) => {
        const option = document.createElement("option");
        option.value = subject;
        option.textContent = subject;
        dom.subjectFilter.appendChild(option);
    });
}

function getFilteredTopics() {
    const search = dom.searchInput.value.trim().toLowerCase();
    const subject = dom.subjectFilter.value;
    const priority = dom.priorityFilter.value;

    return topics.filter((topic) => {
        const matchesSearch =
            topic.title.toLowerCase().includes(search) ||
            topic.subject.toLowerCase().includes(search);
        const matchesSubject = subject === "all" || topic.subject === subject;
        const matchesPriority = priority === "all" || topic.priority === priority;
        return matchesSearch && matchesSubject && matchesPriority;
    });
}

function renderTopicGrid() {
    const filtered = getFilteredTopics();
    if (!filtered.length) {
        dom.topicGrid.innerHTML = "<p>No topics found. Try another filter.</p>";
        return;
    }

    dom.topicGrid.innerHTML = filtered.map((topic) => `
        <article class="topic-card ${activeTopicId === topic.id ? "active" : ""}" data-id="${topic.id}">
            <div class="topic-subject">${topic.subject}</div>
            <h3 class="topic-title">${topic.title}</h3>
            <div class="chips">
                <span class="chip ${priorityClass(topic.priority)}">${topic.priority.toUpperCase()}</span>
                <span class="chip low">${topic.expectedQuestions} Q Focus</span>
            </div>
        </article>
    `).join("");

    dom.topicGrid.querySelectorAll(".topic-card").forEach((card) => {
        card.addEventListener("click", () => {
            activeTopicId = card.getAttribute("data-id");
            renderTopicGrid();
            renderTopicDetail();
        });
    });
}

function renderTopicDetail() {
    const topic = topics.find((item) => item.id === activeTopicId);
    if (!topic) return;

    const quizHtml = topic.quiz.map((q, qIndex) => `
        <div class="quiz-item">
            <p>${qIndex + 1}. ${q.question}</p>
            <div class="quiz-options">
                ${q.options.map((option, optIndex) => `
                    <label>
                        <input type="radio" name="quiz-${topic.id}-${qIndex}" value="${optIndex}">
                        ${option}
                    </label>
                `).join("")}
            </div>
            <small id="exp-${topic.id}-${qIndex}"></small>
        </div>
    `).join("");

    const barHtml = topic.infographic.map((item) => `
        <div class="bar-row">
            <div class="bar-meta">
                <span>${item.label}</span>
                <span>${item.value}%</span>
            </div>
            <div class="bar-track">
                <div class="bar-fill" style="width: ${item.value}%;"></div>
            </div>
        </div>
    `).join("");

    dom.topicDetail.innerHTML = `
        <div class="topic-detail-wrap">
            <h3>${topic.title}</h3>
            <p class="topic-detail-meta">${topic.subject} | Priority: ${topic.priority.toUpperCase()} | Expected Questions: ${topic.expectedQuestions}</p>

            <div class="detail-grid">
                <section class="detail-card">
                    <h4>Why This Topic Is Important</h4>
                    <ul>${topic.whyImportant.map((point) => `<li>${point}</li>`).join("")}</ul>
                </section>

                <section class="detail-card">
                    <h4>High-Yield Subtopics</h4>
                    <ul>${topic.highYield.map((point) => `<li>${point}</li>`).join("")}</ul>
                </section>

                <section class="detail-card">
                    <h4>Mnemonic Wall</h4>
                    ${topic.mnemonics.map((m) => `<div class="mnemonic">${m}</div>`).join("")}
                </section>

                <section class="detail-card">
                    <h4>Infographic Priority Meter</h4>
                    ${barHtml}
                </section>
            </div>

            <section class="detail-card" style="margin-top: 0.8rem;">
                <h4>Practice Questions</h4>
                ${quizHtml}
                <button class="btn" id="check-quiz-btn">Check Answers</button>
                <div class="quiz-score" id="quiz-score" style="display:none;"></div>
            </section>
        </div>
    `;

    const checkButton = document.getElementById("check-quiz-btn");
    checkButton.addEventListener("click", () => checkQuiz(topic));
}

function checkQuiz(topic) {
    let score = 0;
    topic.quiz.forEach((question, qIndex) => {
        const selected = document.querySelector(`input[name="quiz-${topic.id}-${qIndex}"]:checked`);
        const explanationNode = document.getElementById(`exp-${topic.id}-${qIndex}`);

        if (!selected) {
            explanationNode.textContent = "Select an option to see feedback.";
            explanationNode.style.color = "#b45309";
            return;
        }

        const selectedIndex = Number(selected.value);
        if (selectedIndex === question.answer) {
            score += 1;
            explanationNode.textContent = `Correct. ${question.explanation}`;
            explanationNode.style.color = "#166534";
        } else {
            explanationNode.textContent = `Not correct. ${question.explanation}`;
            explanationNode.style.color = "#b91c1c";
        }
    });

    const scoreNode = document.getElementById("quiz-score");
    scoreNode.style.display = "block";
    scoreNode.textContent = `Score: ${score}/${topic.quiz.length}`;
}

function parseSyllabusInput() {
    const raw = dom.syllabusInput.value;
    const lines = raw.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);

    if (!lines.length) {
        dom.syllabusPreview.innerHTML = "<li>Add at least one line to generate outline.</li>";
        return;
    }

    dom.syllabusPreview.innerHTML = lines.map((line, index) => `
        <li>${index + 1}. ${line}</li>
    `).join("");
}

function init() {
    renderHeroStats();
    renderSubjectFilter();
    renderTopicGrid();
    renderTopicDetail();

    dom.searchInput.addEventListener("input", renderTopicGrid);
    dom.subjectFilter.addEventListener("change", renderTopicGrid);
    dom.priorityFilter.addEventListener("change", renderTopicGrid);
    dom.parseBtn.addEventListener("click", parseSyllabusInput);
}

document.addEventListener("DOMContentLoaded", init);
