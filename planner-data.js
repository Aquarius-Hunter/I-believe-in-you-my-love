// 30-Day Strategic Study Plan - NEW FRAMEWORK
// December 7, 2025 - January 3, 2026
// Maths: 5 units spread daily (3-4 days per unit)
// Other subjects: 2 units/day + revision + practice

const studyPlan = {
    "2025-12-07": {
        day: 1,
        title: "KICKOFF: Physics Units 1-2 + Maths Start",
        focus: "Quantum, EM Waves & Matrices",
        tasks: [
            { id: "t1", subject: "Physics", task: "Unit 1: Quantum Mechanics (Schrodinger Eq, Particle in Box)", difficulty: "hard" },
            { id: "t2", subject: "Physics", task: "Unit 2: EM Theory (Maxwell's Equations, Poynting Theorem)", difficulty: "hard" },
            { id: "t3", subject: "Maths", task: "Unit 1 Day 1: Matrices Basics (Rank, Inverse)", difficulty: "medium" },
            { id: "t4", subject: "Maths", task: "Unit 1 Day 1: Consistency of Linear Equations", difficulty: "medium" },
            { id: "t5", subject: "Practice", task: "Solve 2 matrix rank problems", difficulty: "easy" }
        ]
    },
    "2025-12-08": {
        day: 2,
        title: "Physics Units 3-4 + Maths Matrices",
        focus: "Optics, Fiber & Eigenvalues",
        tasks: [
            { id: "t6", subject: "Physics", task: "Unit 3: Optics (Interference - Newton's Rings, Diffraction - Grating)", difficulty: "hard" },
            { id: "t7", subject: "Physics", task: "Unit 3: Polarization (Malus Law, Nicol Prism)", difficulty: "medium" },
            { id: "t8", subject: "Physics", task: "Unit 4: Fiber Optics (NA, Acceptance Angle, Types)", difficulty: "medium" },
            { id: "t9", subject: "Maths", task: "Unit 1 Day 2: Eigenvalues & Eigenvectors", difficulty: "hard" },
            { id: "t10", subject: "Revision", task: "Quick revision: Quantum basics from Day 1", difficulty: "easy" }
        ]
    },
    "2025-12-09": {
        day: 3,
        title: "Physics Unit 5 + Electrical Start",
        focus: "Lasers, Nano & Cayley-Hamilton",
        tasks: [
            { id: "t11", subject: "Physics", task: "Unit 4: Lasers (Einstein Coefficients, Ruby & He-Ne)", difficulty: "medium" },
            { id: "t12", subject: "Physics", task: "Unit 5: Superconductors (Meissner Effect, BCS Theory)", difficulty: "medium" },
            { id: "t13", subject: "Physics", task: "Unit 5: Nano-materials (Properties & Applications)", difficulty: "easy" },
            { id: "t14", subject: "Maths", task: "Unit 1 Day 3: Cayley-Hamilton Theorem", difficulty: "hard" },
            { id: "t15", subject: "Practice", task: "Physics numericals: Fiber Optics & Interference", difficulty: "medium" }
        ]
    },
    "2025-12-10": {
        day: 4,
        title: "Electrical Units 1-2 + Maths Finish Unit 1",
        focus: "DC/AC Circuits & Complex Matrices",
        tasks: [
            { id: "t16", subject: "Electrical", task: "Unit 1: KVL, KCL, Mesh & Nodal Analysis", difficulty: "hard" },
            { id: "t17", subject: "Electrical", task: "Unit 1: Network Theorems (Superposition, Thevenin, Norton)", difficulty: "hard" },
            { id: "t18", subject: "Electrical", task: "Unit 2: AC Basics (Phasors, RMS, Average Value)", difficulty: "medium" },
            { id: "t19", subject: "Maths", task: "Unit 1 Day 4: Complex Matrices (Hermitian, Unitary)", difficulty: "medium" },
            { id: "t20", subject: "Revision", task: "Physics: Quick review all 5 units covered", difficulty: "easy" }
        ]
    },
    "2025-12-11": {
        day: 5,
        title: "Electrical Units 3-4 + Maths Calculus Start",
        focus: "AC Circuits, Transformers & Differentiation",
        tasks: [
            { id: "t21", subject: "Electrical", task: "Unit 2: RLC Circuits, Resonance, Q-Factor", difficulty: "hard" },
            { id: "t22", subject: "Electrical", task: "Unit 2: Power, Power Factor, Bandwidth", difficulty: "medium" },
            { id: "t23", subject: "Electrical", task: "Unit 3: Transformers (Construction, EMF Eq, Phasor Diagram)", difficulty: "medium" },
            { id: "t24", subject: "Maths", task: "Unit 2 Day 1: Successive Differentiation", difficulty: "medium" },
            { id: "t25", subject: "Practice", task: "Solve 3 problems: AC Circuit analysis", difficulty: "hard" }
        ]
    },
    "2025-12-12": {
        day: 6,
        title: "Electrical Unit 5 + Maths Calculus",
        focus: "Machines, Installations & Leibnitz",
        tasks: [
            { id: "t26", subject: "Electrical", task: "Unit 3: Transformer Losses & Efficiency", difficulty: "medium" },
            { id: "t27", subject: "Electrical", task: "Unit 4: DC Machines (Motor/Generator Principle)", difficulty: "medium" },
            { id: "t28", subject: "Electrical", task: "Unit 4: 3-Phase Induction Motor & Synchronous Machines", difficulty: "hard" },
            { id: "t29", subject: "Maths", task: "Unit 2 Day 2: Leibnitz Theorem & Applications", difficulty: "medium" },
            { id: "t30", subject: "Revision", task: "Electrical Units 1-2 quick revision", difficulty: "easy" }
        ]
    },
    "2025-12-13": {
        day: 7,
        title: "PPS Units 1-2 + Maths Partial Diff",
        focus: "Programming Basics & Calculus",
        tasks: [
            { id: "t31", subject: "Electrical", task: "Unit 5: Installations (Earthing, MCB, ELCB, Batteries)", difficulty: "medium" },
            { id: "t32", subject: "PPS", task: "Unit 1: Algorithms, Flowcharts & Pseudo-code", difficulty: "easy" },
            { id: "t33", subject: "PPS", task: "Unit 2: Loops (While, Do-While, For) & Switch", difficulty: "medium" },
            { id: "t34", subject: "Maths", task: "Unit 2 Day 3: Partial Differentiation & Euler's Theorem", difficulty: "hard" },
            { id: "t35", subject: "Practice", task: "Draw 3 flowcharts (Factorial, Prime, Fibonacci)", difficulty: "easy" }
        ]
    },
    "2025-12-14": {
        day: 8,
        title: "PPS Units 3-4 + Maths Curve Tracing",
        focus: "Arrays, Functions & Applications",
        tasks: [
            { id: "t36", subject: "PPS", task: "Unit 2: Functions (Call by Value/Ref, Recursion)", difficulty: "hard" },
            { id: "t37", subject: "PPS", task: "Unit 3: Arrays (1D & 2D) & String Handling", difficulty: "medium" },
            { id: "t38", subject: "PPS", task: "Unit 3: Structures, Unions & Enum", difficulty: "medium" },
            { id: "t39", subject: "Maths", task: "Unit 2 Day 4: Curve Tracing (Cartesian & Polar)", difficulty: "hard" },
            { id: "t40", subject: "Revision", task: "Electrical: Complete revision all 5 units", difficulty: "medium" }
        ]
    },
    "2025-12-15": {
        day: 9,
        title: "PPS Unit 5 + EVS Start + Maths Unit 3",
        focus: "Pointers, Environment & Taylor Series",
        tasks: [
            { id: "t41", subject: "PPS", task: "Unit 4: Searching (Linear/Binary) & Sorting (Bubble, Selection)", difficulty: "medium" },
            { id: "t42", subject: "PPS", task: "Unit 5: Pointers (Basics, Arithmetic, Arrays)", difficulty: "hard" },
            { id: "t43", subject: "PPS", task: "Unit 5: File Handling (Modes, I/O Operations)", difficulty: "medium" },
            { id: "t44", subject: "Maths", task: "Unit 3 Day 1: Taylor's & Maclaurin's Series", difficulty: "medium" },
            { id: "t45", subject: "EVS", task: "Unit 1: Ecosystem Structure & Food Webs", difficulty: "easy" }
        ]
    },
    "2025-12-16": {
        day: 10,
        title: "PRACTICALS START + EVS Units 2-3",
        focus: "Labs + Environment & Maxima-Minima",
        tasks: [
            { id: "t46", subject: "Labs", task: "Physics Lab: Newton's Rings / Grating / Polarimeter", difficulty: "medium" },
            { id: "t47", subject: "EVS", task: "Unit 2: Natural Resources (Renewable/Non-renewable)", difficulty: "easy" },
            { id: "t48", subject: "EVS", task: "Unit 3: Pollution (Air, Water, Noise, Soil)", difficulty: "easy" },
            { id: "t49", subject: "Maths", task: "Unit 3 Day 2: Maxima & Minima (Lagrange Method)", difficulty: "hard" },
            { id: "t50", subject: "Practice", task: "PPS: Write 2 programs (Arrays, Recursion)", difficulty: "medium" }
        ]
    },
    "2025-12-17": {
        day: 11,
        title: "PRACTICALS DAY 2 + EVS Units 4-5",
        focus: "Labs + Environment Complete",
        tasks: [
            { id: "t51", subject: "Labs", task: "Electrical Lab: KVL/KCL Verification, Resonance Test", difficulty: "medium" },
            { id: "t52", subject: "EVS", task: "Unit 3: Waste Management & Recycling", difficulty: "easy" },
            { id: "t53", subject: "EVS", task: "Unit 4: Social Issues (Global Warming, Acid Rain)", difficulty: "easy" },
            { id: "t54", subject: "EVS", task: "Unit 5: Population & Environmental Acts", difficulty: "easy" },
            { id: "t55", subject: "Maths", task: "Unit 3 Day 3: Jacobians & Applications", difficulty: "medium" }
        ]
    },
    "2025-12-18": {
        day: 12,
        title: "PRACTICALS DAY 3 + Revision",
        focus: "Labs + Comprehensive Review",
        tasks: [
            { id: "t56", subject: "Labs", task: "Programming Lab: Arrays, Strings, Functions Practice", difficulty: "medium" },
            { id: "t57", subject: "Maths", task: "Unit 3 Day 4: Error Approximation & Practice Problems", difficulty: "medium" },
            { id: "t58", subject: "Revision", task: "PPS: Complete revision Units 1-5", difficulty: "medium" },
            { id: "t59", subject: "Revision", task: "EVS: Quick review all 5 units", difficulty: "easy" },
            { id: "t60", subject: "Practice", task: "Solve Maths: 5 Maxima-Minima problems", difficulty: "hard" }
        ]
    },
    "2025-12-19": {
        day: 13,
        title: "PRACTICALS DAY 4 + Maths Integrals",
        focus: "Labs + Integration Start",
        tasks: [
            { id: "t61", subject: "Labs", task: "Graphics Lab / Workshop Activities", difficulty: "medium" },
            { id: "t62", subject: "Maths", task: "Unit 4 Day 1: Double Integrals (Cartesian/Polar)", difficulty: "medium" },
            { id: "t63", subject: "Maths", task: "Unit 4 Day 1: Triple Integrals Basics", difficulty: "hard" },
            { id: "t64", subject: "Revision", task: "Physics: Deep revision Unit 1 & 2", difficulty: "medium" },
            { id: "t65", subject: "Practice", task: "Physics numericals: Quantum & EM Waves", difficulty: "hard" }
        ]
    },
    "2025-12-20": {
        day: 14,
        title: "PRACTICALS END + Physics Prep",
        focus: "Labs Complete + Physics Focus",
        tasks: [
            { id: "t66", subject: "Labs", task: "Final Lab Record Submission & Viva Prep", difficulty: "easy" },
            { id: "t67", subject: "Maths", task: "Unit 4 Day 2: Change of Order of Integration", difficulty: "hard" },
            { id: "t68", subject: "Physics", task: "Deep Revision: Unit 3 & 4 (Optics, Fiber, Lasers)", difficulty: "hard" },
            { id: "t69", subject: "Physics", task: "Deep Revision: Unit 5 (Superconductors, Nano)", difficulty: "medium" },
            { id: "t70", subject: "Rest", task: "Relax - Half-way done!", difficulty: "easy" }
        ]
    },
    "2025-12-21": {
        day: 15,
        title: "PHYSICS INTENSIVE",
        focus: "Physics Deep Dive All Units",
        tasks: [
            { id: "t71", subject: "Physics", task: "Comprehensive Revision: All 5 Units (Quantum to Nano)", difficulty: "hard" },
            { id: "t72", subject: "Physics", task: "Formula Sheet Memorization", difficulty: "medium" },
            { id: "t73", subject: "Physics", task: "Practice: 10 Numerical Problems (Mixed Units)", difficulty: "hard" },
            { id: "t74", subject: "Maths", task: "Unit 4 Day 3: Dirichlet's Integral", difficulty: "medium" },
            { id: "t75", subject: "Maths", task: "Unit 4 Day 3: Beta & Gamma Functions", difficulty: "medium" }
        ]
    },
    "2025-12-22": {
        day: 16,
        title: "PHYSICS PYQ MASTERY",
        focus: "Past Papers Practice",
        tasks: [
            { id: "t76", subject: "Physics", task: "Solve 2024-25 PYQ Paper (Timed - 3 hours)", difficulty: "hard" },
            { id: "t77", subject: "Physics", task: "Solve 2023-24 PYQ Paper", difficulty: "hard" },
            { id: "t78", subject: "Physics", task: "Review weak areas from PYQs", difficulty: "medium" },
            { id: "t79", subject: "Maths", task: "Unit 4 Day 4: Practice Multiple Integral Problems", difficulty: "hard" },
            { id: "t80", subject: "Rest", task: "Light evening - Stay calm", difficulty: "easy" }
        ]
    },
    "2025-12-23": {
        day: 17,
        title: "PHYSICS EXAM EVE",
        focus: "Final Physics Review",
        tasks: [
            { id: "t81", subject: "Physics", task: "Last-minute revision: Weak topics & derivations", difficulty: "medium" },
            { id: "t82", subject: "Physics", task: "Formula sheet final glance", difficulty: "easy" },
            { id: "t83", subject: "Physics", task: "Relax & Sleep Early", difficulty: "easy" },
            { id: "t84", subject: "Maths", task: "Unit 5 Day 1: Vector Differentiation (Gradient, Div, Curl)", difficulty: "medium" },
            { id: "t85", subject: "Rest", task: "Mental prep for exam", difficulty: "easy" }
        ]
    },
    "2025-12-24": {
        day: 18,
        title: "PHYSICS EXAM DAY",
        focus: "EXAM 2:00 PM - 5:00 PM",
        tasks: [
            { id: "t86", subject: "Exam", task: "Physics Exam - You got this! 🎯", difficulty: "medium" },
            { id: "t87", subject: "Post-Exam", task: "Rest & Recover", difficulty: "easy" },
            { id: "t88", subject: "Maths", task: "Unit 5 Day 2: Vector Integration basics", difficulty: "easy" },
            { id: "t89", subject: "Electrical", task: "Light review: Start Unit 1 revision", difficulty: "easy" },
            { id: "t90", subject: "Rest", task: "Celebrate Physics done!", difficulty: "easy" }
        ]
    },
    "2025-12-25": {
        day: 19,
        title: "ELECTRICAL INTENSIVE 1",
        focus: "Electrical Deep Dive",
        tasks: [
            { id: "t91", subject: "Electrical", task: "Deep Revision: Units 1-2 (DC/AC Circuits, Theorems)", difficulty: "hard" },
            { id: "t92", subject: "Electrical", task: "Deep Revision: Unit 3 (Transformers - All aspects)", difficulty: "medium" },
            { id: "t93", subject: "Electrical", task: "Practice: 10 Numerical Problems (Circuits & Resonance)", difficulty: "hard" },
            { id: "t94", subject: "Maths", task: "Unit 5 Day 3: Line Integrals & Surface Integrals", difficulty: "hard" },
            { id: "t95", subject: "Maths", task: "Practice: 3 Vector Calculus Problems", difficulty: "medium" }
        ]
    },
    "2025-12-26": {
        day: 20,
        title: "ELECTRICAL EXAM EVE",
        focus: "Electrical PYQs & Final Prep",
        tasks: [
            { id: "t96", subject: "Electrical", task: "Deep Revision: Units 4-5 (Machines, Installations)", difficulty: "medium" },
            { id: "t97", subject: "Electrical", task: "Solve 2024-25 PYQ Paper (Timed)", difficulty: "hard" },
            { id: "t98", subject: "Electrical", task: "Formula sheet & Circuit diagrams review", difficulty: "medium" },
            { id: "t99", subject: "Maths", task: "Unit 5 Day 4: Gauss, Green, Stokes Theorems", difficulty: "hard" },
            { id: "t100", subject: "Rest", task: "Sleep Early - Electrical Tomorrow", difficulty: "easy" }
        ]
    },
    "2025-12-27": {
        day: 21,
        title: "ELECTRICAL EXAM DAY",
        focus: "EXAM 2:00 PM - 5:00 PM",
        tasks: [
            { id: "t101", subject: "Exam", task: "Electrical Exam - Ace it! ⚡", difficulty: "medium" },
            { id: "t102", subject: "Post-Exam", task: "Rest", difficulty: "easy" },
            { id: "t103", subject: "Maths", task: "Start comprehensive revision: Unit 1 (Matrices)", difficulty: "medium" },
            { id: "t104", subject: "Maths", task: "Solve 5 Matrix problems (Rank, Eigenvalues)", difficulty: "medium" },
            { id: "t105", subject: "Rest", task: "Light evening", difficulty: "easy" }
        ]
    },
    "2025-12-28": {
        day: 22,
        title: "MATHS INTENSIVE 1",
        focus: "Calculus Units Deep Dive",
        tasks: [
            { id: "t106", subject: "Maths", task: "Deep Revision: Unit 2 (All Differential Calculus)", difficulty: "hard" },
            { id: "t107", subject: "Maths", task: "Deep Revision: Unit 3 (Taylor, Maxima-Minima, Jacobians)", difficulty: "hard" },
            { id: "t108", subject: "Maths", task: "Practice: 10 High-Weightage Problems (Maxima/Series)", difficulty: "hard" },
            { id: "t109", subject: "Maths", task: "Formula Sheet: Differential Calculus part", difficulty: "medium" },
            { id: "t110", subject: "Programming", task: "Light review: Pointers & Functions syntax", difficulty: "easy" }
        ]
    },
    "2025-12-29": {
        day: 23,
        title: "MATHS EXAM EVE",
        focus: "Integration & Vector Calc",
        tasks: [
            { id: "t111", subject: "Maths", task: "Deep Revision: Unit 4 (Multiple Integrals, Beta/Gamma)", difficulty: "hard" },
            { id: "t112", subject: "Maths", task: "Deep Revision: Unit 5 (Vector Calculus - All Theorems)", difficulty: "hard" },
            { id: "t113", subject: "Maths", task: "Solve 2024-25 PYQ Paper (Timed - 3 hours)", difficulty: "hard" },
            { id: "t114", subject: "Maths", task: "Final Formula Sheet Review - All 5 Units", difficulty: "medium" },
            { id: "t115", subject: "Rest", task: "Sleep Early - Maths Ready! 📐", difficulty: "easy" }
        ]
    },
    "2025-12-30": {
        day: 24,
        title: "MATHS EXAM DAY",
        focus: "EXAM 2:00 PM - 5:00 PM",
        tasks: [
            { id: "t116", subject: "Exam", task: "Maths Exam - Stay Calm & Calculate! 📊", difficulty: "medium" },
            { id: "t117", subject: "Post-Exam", task: "Rest & Recover", difficulty: "easy" },
            { id: "t118", subject: "Programming", task: "Start revision: Units 1-2 (Algorithms, Loops)", difficulty: "easy" },
            { id: "t119", subject: "Programming", task: "Practice: Draw 3 flowcharts", difficulty: "easy" },
            { id: "t120", subject: "Rest", task: "Light evening", difficulty: "easy" }
        ]
    },
    "2025-12-31": {
        day: 25,
        title: "PROGRAMMING INTENSIVE",
        focus: "PPS Complete Revision",
        tasks: [
            { id: "t121", subject: "Programming", task: "Deep Revision: Units 3-4 (Arrays, Strings, Structures, Algos)", difficulty: "medium" },
            { id: "t122", subject: "Programming", task: "Deep Revision: Unit 5 (Pointers, Files, Dynamic Memory)", difficulty: "hard" },
            { id: "t123", subject: "Programming", task: "Solve 2024-25 PYQ Paper", difficulty: "hard" },
            { id: "t124", subject: "Programming", task: "Practice: Write 5 programs manually (No PC)", difficulty: "hard" },
            { id: "t125", subject: "EVS", task: "Quick review: Ecosystems & Resources", difficulty: "easy" }
        ]
    },
    "2026-01-01": {
        day: 26,
        title: "PPS EXAM DAY",
        focus: "EXAM 2:00 PM - 5:00 PM",
        tasks: [
            { id: "t126", subject: "Exam", task: "Programming Exam - Logic First! 💻", difficulty: "medium" },
            { id: "t127", subject: "Post-Exam", task: "Rest", difficulty: "easy" },
            { id: "t128", subject: "EVS", task: "Revision: Units 1-2 (Ecosystem, Resources)", difficulty: "easy" },
            { id: "t129", subject: "EVS", task: "Revision: Unit 3 (Pollution & Waste Mgmt)", difficulty: "easy" },
            { id: "t130", subject: "Rest", task: "Relax - Almost done!", difficulty: "easy" }
        ]
    },
    "2026-01-02": {
        day: 27,
        title: "EVS EXAM EVE",
        focus: "EVS Final Revision",
        tasks: [
            { id: "t131", subject: "EVS", task: "Revision: Units 4-5 (Social Issues, Acts, Population)", difficulty: "easy" },
            { id: "t132", subject: "EVS", task: "Solve 2024-25 PYQ Paper", difficulty: "medium" },
            { id: "t133", subject: "EVS", task: "Memorize: Key definitions & Environmental Acts", difficulty: "easy" },
            { id: "t134", subject: "EVS", task: "Quick MCQ Practice - 50 questions", difficulty: "easy" },
            { id: "t135", subject: "Rest", task: "Sleep Early - Final Exam Tomorrow! 🌿", difficulty: "easy" }
        ]
    },
    "2026-01-03": {
        day: 28,
        title: "EVS EXAM DAY - LAST EXAM!",
        focus: "EXAM 2:00 PM - 5:00 PM",
        tasks: [
            { id: "t136", subject: "Exam", task: "EVS Exam - Finish Strong! 🌍", difficulty: "easy" },
            { id: "t137", subject: "Celebration", task: "SEMESTER 1 COMPLETED! 🎉🎊", difficulty: "easy" },
            { id: "t138", subject: "Celebration", task: "Party Time - You earned it! 🎈", difficulty: "easy" },
            { id: "t139", subject: "Reflection", task: "Reflect on your amazing journey! 💪", difficulty: "easy" },
            { id: "t140", subject: "Rest", task: "Sleep well - Champion! 👑", difficulty: "easy" }
        ]
    }
};

// Export for use in main script
if (typeof module !== 'undefined' && module.exports) {
    module.exports = studyPlan;
}
