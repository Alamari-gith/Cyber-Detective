
const caseFiles = [
    {
        id: "phantom",
        title: "The Phantom Email",
        name: "الرسالة الغامضة",
        category: "Email Forensics",
        level: "متوسط",
        evidence: `From: payroll@company-support.example
Reply-To: verification@external.example
Subject: Urgent Salary Verification
SPF: PASS
DKIM: NONE

تطلب الرسالة تسجيل الدخول لتفادي إيقاف الراتب.
الرسائل الرسمية تأتي عادة من company.example.`,

        questions: [
            [
                "ما أقوى دليل يدعو للاشتباه في الرسالة؟",
                [
                    "وجود كلمة Urgent وحدها",
                    "اختلاف نطاق المرسل وعنوان الرد عن النطاق الرسمي",
                    "ظهور نتيجة SPF: PASS"
                ],
                1,
                "عدم تطابق النطاق مع المصدر الرسمي وعنوان الرد الخارجي مؤشرات مهمة."
            ],
            [
                "هل نجاح فحص SPF يعني أن الرسالة آمنة؟",
                [
                    "نعم، بدون استثناء",
                    "نعم، إذا كان الموضوع متعلقًا بالراتب",
                    "لا، قد يكون المرسل مصرحًا له بالإرسال من نطاق غير موثوق"
                ],
                2,
                "SPF لا يضمن أن محتوى الرسالة آمن أو أن النطاق يمثل الشركة الحقيقية."
            ]
        ]
    },

    {
        id: "intruder",
        title: "The Silent Intruder",
        name: "المتسلل الصامت",
        category: "Network Analysis",
        level: "صعب",
        evidence: `AUTHENTICATION LOG

09:12 | 203.0.113.18 | FAILED | User A
09:13 | 203.0.113.18 | FAILED | User B
09:14 | 203.0.113.18 | FAILED | User C
09:15 | 203.0.113.18 | SUCCESS | User B

العنوان غير معروف في السجلات المعتادة.`,

        questions: [
            [
                "ما التفسير الأمني الأكثر احتمالًا؟",
                [
                    "محاولات مصادقة مشبوهة استهدفت عدة حسابات",
                    "تحديث اعتيادي لنظام التشغيل",
                    "خلل مؤكد في قاعدة البيانات"
                ],
                0,
                "فشل محاولات لعدة حسابات من المصدر نفسه ثم نجاح إحداها يستدعي التحقيق."
            ],
            [
                "ما الإجراء الأنسب بعد تسجيل الدخول المشبوه؟",
                [
                    "حذف السجلات",
                    "مراجعة الجلسة وإلغاؤها عند الاشتباه وحماية الحساب",
                    "اعتبار الدخول آمنًا لأنه نجح"
                ],
                1,
                "نجاح تسجيل الدخول لا يثبت أنه مصرح به."
            ]
        ]
    },

    {
        id: "footprint",
        title: "Digital Footprint",
        name: "البصمة الرقمية",
        category: "Privacy Investigation",
        level: "متوسط",
        evidence: `PUBLIC PROFILE

الاسم الكامل: ظاهر
تاريخ الميلاد: ظاهر
مكان العمل: ظاهر
اسم الحيوان الأليف: ظاهر
البريد الوظيفي: ظاهر`,

        questions: [
            [
                "ما الخطر الناتج عن تجميع هذه المعلومات؟",
                [
                    "زيادة سرعة الإنترنت",
                    "حدوث عطل في الجهاز",
                    "تسهيل انتحال الهوية والهندسة الاجتماعية"
                ],
                2,
                "تجميع البيانات العلنية قد يساعد في إعداد رسائل احتيالية مخصصة."
            ],
            [
                "ما أفضل إجراء لتقليل الخطر؟",
                [
                    "تقليل البيانات العلنية وتأمين الحسابات",
                    "تغيير صورة الحساب فقط",
                    "إنشاء حساب آخر ونشر المعلومات نفسها"
                ],
                0,
                "تقليل المعلومات المنشورة يقلل فرص إساءة استخدامها."
            ]
        ]
    },

    {
        id: "hidden",
        title: "The Hidden Threat",
        name: "التهديد المخفي",
        category: "File Investigation",
        level: "صعب",
        evidence: `FILE REPORT

Filename: Invoice.pdf.exe
Publisher: Unknown
Digital signature: Not verified
Security status: Quarantined

المستخدم كان ينتظر فاتورة بصيغة PDF.`,

        questions: [
            [
                "ما نوع الملف المتوقع من امتداده الأخير؟",
                [
                    "ملف PDF عادي",
                    "ملف تنفيذي",
                    "صورة رقمية"
                ],
                1,
                "الامتداد الأخير exe يشير إلى ملف تنفيذي، وليس مستند PDF."
            ],
            [
                "كيف يتصرف المحقق؟",
                [
                    "يعتبره آمنًا بسبب اسمه",
                    "يحذف تقرير الحماية",
                    "يبقيه معزولًا ويتحقق من المصدر دون تشغيله"
                ],
                2,
                "العزل والتحقق من المصدر يقللان خطر تشغيل ملف ضار."
            ]
        ]
    },

    {
        id: "identity",
        title: "Identity Theft",
        name: "الهوية المسروقة",
        category: "Account Security",
        level: "صعب",
        evidence: `ACCOUNT ACTIVITY

Device: Unknown device
Location: Unrecognized
MFA requests: 7
Password reset: Requested

صاحب الحساب ينفي قيامه بهذه الأنشطة.`,

        questions: [
            [
                "ما الاستنتاج الأكثر منطقية؟",
                [
                    "قد يتعرض الحساب لمحاولة استيلاء",
                    "الحساب آمن لأن المصادقة الثنائية مفعلة",
                    "الموقع الجغرافي وحده يثبت هوية الفاعل"
                ],
                0,
                "طلبات التحقق غير المتوقعة والأنشطة المنكرة تتطلب التحقيق."
            ],
            [
                "ما القرار الأمني الأنسب؟",
                [
                    "الموافقة على طلبات التحقق",
                    "رفض الطلبات ومراجعة الجلسات وتأمين الحساب",
                    "إيقاف المصادقة الثنائية نهائيًا"
                ],
                1,
                "لا توافق على طلب تحقق لم تبدأه بنفسك."
            ]
        ]
    },

    {
        id: "incident",
        title: "Incident Response",
        name: "الاستجابة للحادث",
        category: "Security Operations",
        level: "متقدم",
        evidence: `INCIDENT REPORT

Asset: Workstation-04
File modifications: Abnormally high
File extensions: Unexpected changes
Backup access: Available
Security alert: Active

أبلغ الموظف عن عدم قدرته على فتح مستنداته.`,

        questions: [
            [
                "ما الأولوية عند الاشتباه في إصابة الجهاز؟",
                [
                    "استرجاع الملفات فورًا دون احتواء الحادث",
                    "تجاهل التنبيه",
                    "عزل الجهاز المتأثر والبدء في تقييم الحادث"
                ],
                2,
                "احتواء الحادث يساعد في الحد من انتشار الضرر."
            ],
            [
                "ما الخطوة المناسبة قبل استعادة البيانات؟",
                [
                    "التحقق من الاحتواء وسلامة النسخ الاحتياطية",
                    "حذف جميع سجلات الحادث",
                    "ربط الأجهزة الأخرى بالجهاز المصاب"
                ],
                0,
                "يجب التحقق من سلامة بيئة الاستعادة والاحتفاظ بالأدلة."
            ]
        ]
    }
];


// Investigation interface

const investigationArea = document.createElement("section");

investigationArea.className = "investigation-area";

document.getElementById("dashboard").appendChild(investigationArea);

let activeCase = null;
let questionIndex = 0;
let caseScore = 0;
let currentUser = null;
let caseRecords = {};


// Load progress for signed-in user

client.auth.onAuthStateChange((event, session) => {

    const userId = session ? session.user.id : null;

    if (userId === currentUser) return;

    currentUser = userId;

    caseRecords = {};
    activeCase = null;

    if (userId) {

        try {

            const saved = JSON.parse(
                localStorage.getItem("detective-" + userId) || "{}"
            ) || {};

            caseFiles.forEach(c => {

                if ([0, 10, 20].includes(saved[c.id])) {
                    caseRecords[c.id] = saved[c.id];
                }

            });

        } catch {

            caseRecords = {};

        }

        displayCases();

    } else {

        investigationArea.innerHTML = "";

    }

});


// Dashboard

function displayCases() {

    const completed = Object.keys(caseRecords).length;

    const points = Object.values(caseRecords)
        .reduce((total, value) => total + value, 0);

    const rank = points >= 100
        ? "Senior Detective"
        : points >= 60
        ? "Cyber Investigator"
        : "Rookie Detective";

    investigationArea.innerHTML = `
        <div class="stats-grid">

            <div class="stat-card">
                <span>القضايا المتاحة</span>
                <h2>${caseFiles.length}</h2>
            </div>

            <div class="stat-card">
                <span>القضايا المكتملة</span>
                <h2>${completed} / 6</h2>
            </div>

            <div class="stat-card">
                <span>النقاط</span>
                <h2>${points}</h2>
            </div>

            <div class="stat-card">
                <span>رتبة المحقق</span>
                <h3>${rank}</h3>
            </div>

        </div>

        <h2 class="section-title">ملفات التحقيق</h2>

        <div class="case-grid">

            ${caseFiles.map(c => `

                <article class="case-card">

                    <div class="case-meta">
                        <span>${c.category}</span>
                        <span class="difficulty">${c.level}</span>
                    </div>

                    <h2 dir="ltr">${c.title}</h2>

                    <p>${c.name}</p>

                    <small>
                        ${caseRecords[c.id] === undefined
                            ? "قضية جديدة"
                            : "أفضل نتيجة: " +
                                caseRecords[c.id] + "/20"}
                    </small>

                    <button class="start-case" data-id="${c.id}">
                        ${caseRecords[c.id] === undefined
                            ? "ابدأ التحقيق"
                            : "إعادة التحقيق"}
                    </button>

                </article>

            `).join("")}

        </div>
    `;

    document.querySelectorAll(".start-case").forEach(button => {

        button.onclick = () => {

            activeCase = caseFiles.find(
                c => c.id === button.dataset.id
            );

            questionIndex = 0;
            caseScore = 0;

            displayQuestion();

        };

    });

}


// Open case

function displayQuestion() {

    const q = activeCase.questions[questionIndex];

    investigationArea.innerHTML = `

        <button class="return-btn" id="return-cases">
            العودة لجميع القضايا
        </button>

        <div class="case-workspace">

            <article class="evidence-panel">

                <h2 dir="ltr">${activeCase.title}</h2>

                <h3>الأدلة الرقمية</h3>

                <pre id="evidence-data"></pre>

            </article>

            <article class="question-panel">

                <span class="eyebrow">
                    السؤال ${questionIndex + 1}
                    / ${activeCase.questions.length}
                </span>

                <h2>${q[0]}</h2>

                <div id="answer-list"></div>

                <p id="case-feedback" role="status"></p>

                <button id="next-case-question" hidden>
                    متابعة التحقيق
                </button>

            </article>

        </div>

    `;

    document.getElementById("evidence-data").textContent =
        activeCase.evidence;

    q[1].forEach((answer, index) => {

        const button = document.createElement("button");

        button.className = "answer-option";

        button.textContent = answer;

        button.onclick = () => evaluateAnswer(index);

        document.getElementById("answer-list").appendChild(button);

    });

    document.getElementById("return-cases").onclick =
        displayCases;

    document.getElementById("next-case-question").onclick = () => {

        questionIndex++;

        if (questionIndex < activeCase.questions.length) {

            displayQuestion();

        } else {

            finishInvestigation();

        }

    };

}


// Evaluate answers

function evaluateAnswer(selected) {

    const q = activeCase.questions[questionIndex];

    const buttons = document.querySelectorAll(".answer-option");

    buttons.forEach(button => button.disabled = true);

    buttons[q[2]].classList.add("answer-correct");

    if (selected === q[2]) {

        caseScore += 10;

    } else {

        buttons[selected].classList.add("answer-wrong");

    }

    document.getElementById("case-feedback").textContent =
        (selected === q[2] ? "إجابة صحيحة! " : "إجابة غير صحيحة. ")
        + q[3];

    document.getElementById("next-case-question").hidden = false;

}


// Finish and save training progress

function finishInvestigation() {

    caseRecords[activeCase.id] = Math.max(
        caseRecords[activeCase.id] || 0,
        caseScore
    );

    try {

        localStorage.setItem(
            "detective-" + currentUser,
            JSON.stringify(caseRecords)
        );

    } catch {

        console.warn("Could not save local progress.");

    }

    investigationArea.innerHTML = `

        <div class="result-card">

            <span class="eyebrow">INVESTIGATION COMPLETE</span>

            <h2>انتهى التحقيق</h2>

            <h1>${caseScore} / 20</h1>

            <p>${activeCase.name}</p>

            <button id="finish-case">العودة للقضايا</button>

        </div>

    `;

    document.getElementById("finish-case").onclick =
        displayCases;

}
