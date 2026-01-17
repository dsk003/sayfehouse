// ==========================================
// Relationship Health Assessment - Application Logic
// ==========================================

// Assessment Questions
// Each question has:
// - text: The question itself
// - category: What aspect of the relationship it evaluates
// - answers: Array of answer options with text and weight (0 = healthy, 1 = mild concern, 2 = moderate concern, 3 = serious concern)

const questions = [
    {
        text: "Does your partner respect your decisions, even when they disagree with them?",
        category: "respect",
        answers: [
            { text: "Yes, always", weight: 0 },
            { text: "Usually, but sometimes they get upset", weight: 1 },
            { text: "Rarely, they often try to change my mind", weight: 2 },
            { text: "No, they dismiss or override my decisions", weight: 3 }
        ]
    },
    {
        text: "How does your partner react when you spend time with friends or family without them?",
        category: "isolation",
        answers: [
            { text: "They're supportive and happy for me", weight: 0 },
            { text: "They're okay with it but sometimes seem bothered", weight: 1 },
            { text: "They often question me or act upset", weight: 2 },
            { text: "They try to prevent it or make me feel guilty", weight: 3 }
        ]
    },
    {
        text: "When you disagree about something, how does the conversation typically go?",
        category: "communication",
        answers: [
            { text: "We discuss calmly and find compromise", weight: 0 },
            { text: "It can get tense but we work it out", weight: 1 },
            { text: "They often raise their voice or shut down", weight: 2 },
            { text: "Arguments escalate, and I often end up apologizing to keep peace", weight: 3 }
        ]
    },
    {
        text: "Does your partner ever make you feel embarrassed or put you down in front of others?",
        category: "emotional_abuse",
        answers: [
            { text: "Never", weight: 0 },
            { text: "Occasionally, but they say they're joking", weight: 1 },
            { text: "Sometimes, and it hurts my feelings", weight: 2 },
            { text: "Frequently, and it makes me feel small", weight: 3 }
        ]
    },
    {
        text: "How does your partner handle your personal boundaries?",
        category: "boundaries",
        answers: [
            { text: "They respect them completely", weight: 0 },
            { text: "They mostly respect them with occasional pushback", weight: 1 },
            { text: "They often test or ignore my boundaries", weight: 2 },
            { text: "They disregard my boundaries or get angry when I set them", weight: 3 }
        ]
    },
    {
        text: "Do you feel like you can be yourself around your partner?",
        category: "authenticity",
        answers: [
            { text: "Yes, completely", weight: 0 },
            { text: "Mostly, but I avoid certain topics", weight: 1 },
            { text: "I often hold back or change my behavior", weight: 2 },
            { text: "I feel like I'm walking on eggshells", weight: 3 }
        ]
    },
    {
        text: "Has your partner ever threatened to hurt themselves if you don't do what they want?",
        category: "manipulation",
        answers: [
            { text: "Never", weight: 0 },
            { text: "Once, during a difficult time", weight: 1 },
            { text: "A few times", weight: 2 },
            { text: "This happens regularly", weight: 3 }
        ]
    },
    {
        text: "How involved is your partner in your finances or work decisions?",
        category: "control",
        answers: [
            { text: "We discuss together as equals", weight: 0 },
            { text: "They have opinions but respect my choices", weight: 1 },
            { text: "They try to control or monitor my money/career", weight: 2 },
            { text: "They control the finances or discourage my independence", weight: 3 }
        ]
    },
    {
        text: "Does your partner ever check your phone, email, or social media without permission?",
        category: "privacy",
        answers: [
            { text: "No, we trust each other's privacy", weight: 0 },
            { text: "They've asked to see it once or twice", weight: 1 },
            { text: "They regularly want to check my devices", weight: 2 },
            { text: "They demand access or check without asking", weight: 3 }
        ]
    },
    {
        text: "When something goes wrong, how does your partner typically respond?",
        category: "blame",
        answers: [
            { text: "We problem-solve together without blame", weight: 0 },
            { text: "Sometimes they're frustrated but take responsibility", weight: 1 },
            { text: "They often blame me or make me feel at fault", weight: 2 },
            { text: "Everything is always my fault, according to them", weight: 3 }
        ]
    },
    {
        text: "Has your partner ever physically hurt you or threatened to do so?",
        category: "physical_abuse",
        answers: [
            { text: "Never", weight: 0 },
            { text: "They've been physically intimidating (blocking doors, getting in my face)", weight: 2 },
            { text: "They've pushed, grabbed, or hurt me once", weight: 3 },
            { text: "Physical violence has happened more than once", weight: 3 }
        ]
    },
    {
        text: "How do you feel about yourself since being in this relationship?",
        category: "self_esteem",
        answers: [
            { text: "I feel confident and valued", weight: 0 },
            { text: "I feel okay most of the time", weight: 1 },
            { text: "I often doubt myself more than before", weight: 2 },
            { text: "My self-esteem has significantly decreased", weight: 3 }
        ]
    },
    {
        text: "Does your partner pressure you to do things you're not comfortable with?",
        category: "coercion",
        answers: [
            { text: "No, they always respect my comfort level", weight: 0 },
            { text: "Occasionally, but they back off when I say no", weight: 1 },
            { text: "They often pressure me until I give in", weight: 2 },
            { text: "I feel I can't say no without consequences", weight: 3 }
        ]
    },
    {
        text: "How does your partner react when you achieve something or receive good news?",
        category: "support",
        answers: [
            { text: "They celebrate with me genuinely", weight: 0 },
            { text: "They're happy but sometimes seem competitive", weight: 1 },
            { text: "They downplay my achievements or change the subject", weight: 2 },
            { text: "They seem jealous or make negative comments", weight: 3 }
        ]
    },
    {
        text: "Do you ever feel afraid of your partner or their reactions?",
        category: "fear",
        answers: [
            { text: "No, I always feel safe with them", weight: 0 },
            { text: "Occasionally nervous about their mood", weight: 1 },
            { text: "I sometimes fear their anger or reactions", weight: 2 },
            { text: "I frequently feel afraid or anxious around them", weight: 3 }
        ]
    },
    // NEW QUESTIONS: Sexual consent and intimacy
    {
        text: "How does your partner respond when you're not in the mood for physical intimacy?",
        category: "sexual_consent",
        answers: [
            { text: "They respect my feelings without question", weight: 0 },
            { text: "They're sometimes disappointed but accept it", weight: 1 },
            { text: "They often guilt-trip me or keep trying to persuade me", weight: 2 },
            { text: "They get angry, sulk, or make me feel I have no choice", weight: 3 }
        ]
    },
    {
        text: "Has your partner ever pressured you into sexual acts you weren't comfortable with?",
        category: "sexual_coercion",
        answers: [
            { text: "Never, we always communicate openly about boundaries", weight: 0 },
            { text: "They've suggested things but respected when I said no", weight: 1 },
            { text: "They've pressured me until I agreed to things I didn't want", weight: 2 },
            { text: "I've felt forced or that saying no wasn't an option", weight: 3 }
        ]
    },
    // NEW QUESTIONS: Financial control
    {
        text: "Do you have access to money for your personal needs and emergencies?",
        category: "financial_access",
        answers: [
            { text: "Yes, I have full access to my own money and shared finances", weight: 0 },
            { text: "Mostly, but I need to explain larger purchases", weight: 1 },
            { text: "I have to ask permission or justify most spending", weight: 2 },
            { text: "I have little or no access to money without their approval", weight: 3 }
        ]
    },
    {
        text: "Has your partner ever used money to control or punish you?",
        category: "financial_abuse",
        answers: [
            { text: "No, finances are handled fairly between us", weight: 0 },
            { text: "Occasionally they've made comments about my spending", weight: 1 },
            { text: "They've withheld money or made me feel guilty about spending", weight: 2 },
            { text: "They use money as a tool to control my behavior or decisions", weight: 3 }
        ]
    },
    // NEW QUESTIONS: Career control
    {
        text: "How does your partner feel about your career or professional goals?",
        category: "career_support",
        answers: [
            { text: "They actively support and encourage my ambitions", weight: 0 },
            { text: "They're supportive but sometimes express concerns", weight: 1 },
            { text: "They discourage my goals or belittle my work", weight: 2 },
            { text: "They've tried to sabotage my career or prevent me from working", weight: 3 }
        ]
    },
    {
        text: "Does your partner try to influence where you work or how much you work?",
        category: "career_control",
        answers: [
            { text: "No, my career decisions are my own", weight: 0 },
            { text: "They share opinions but respect my choices", weight: 1 },
            { text: "They pressure me about my job or working hours", weight: 2 },
            { text: "They've made me quit jobs or refused to let me work", weight: 3 }
        ]
    },
    // NEW QUESTIONS: Family contact
    {
        text: "How does your partner behave around your family?",
        category: "family_respect",
        answers: [
            { text: "They're respectful and make an effort with my family", weight: 0 },
            { text: "They tolerate my family but keep some distance", weight: 1 },
            { text: "They criticize my family or create tension", weight: 2 },
            { text: "They've caused me to cut off or limit contact with family", weight: 3 }
        ]
    },
    {
        text: "Are you able to see or contact your family as often as you'd like?",
        category: "family_isolation",
        answers: [
            { text: "Yes, I maintain the relationship I want with my family", weight: 0 },
            { text: "Mostly, though my partner sometimes complains", weight: 1 },
            { text: "I've reduced contact because of my partner's reactions", weight: 2 },
            { text: "I rarely see my family due to my partner's behavior or demands", weight: 3 }
        ]
    },
    // NEW QUESTIONS: Friendships
    {
        text: "How does your partner react to your friendships?",
        category: "friendship_support",
        answers: [
            { text: "They encourage my friendships and have their own too", weight: 0 },
            { text: "They're okay with most friends but dislike a few", weight: 1 },
            { text: "They're jealous or critical of my friends", weight: 2 },
            { text: "They've made me end friendships or isolate from friends", weight: 3 }
        ]
    },
    {
        text: "Do you feel free to make plans with friends without your partner's approval?",
        category: "friendship_freedom",
        answers: [
            { text: "Yes, I can see friends whenever I want", weight: 0 },
            { text: "Usually, but I let them know out of courtesy", weight: 1 },
            { text: "I have to ask permission or face consequences", weight: 2 },
            { text: "I've stopped seeing friends to avoid conflict", weight: 3 }
        ]
    }
];

// Result Categories
const resultCategories = {
    healthy: {
        title: "Signs of a Healthy Relationship",
        emoji: "🌿",
        description: "Based on your responses, your relationship shows many healthy characteristics. Healthy relationships are built on mutual respect, trust, and open communication. Continue nurturing these positive patterns and remember that all relationships benefit from ongoing attention and care."
    },
    mild_concern: {
        title: "Some Areas to Reflect On",
        emoji: "💭",
        description: "Your responses suggest some areas that might benefit from attention and open conversation with your partner. Many relationships have room for growth. Consider discussing your feelings and needs openly. If communication is difficult, couples counseling can be a helpful resource."
    },
    moderate_concern: {
        title: "Concerning Patterns Present",
        emoji: "⚠️",
        description: "Your responses indicate some concerning patterns in your relationship. These behaviors can affect your wellbeing and may escalate over time. Please consider reaching out to a trusted friend, family member, or professional counselor to discuss your situation. You deserve to feel safe and respected."
    },
    serious_concern: {
        title: "Please Reach Out for Support",
        emoji: "💗",
        description: "Your responses indicate serious concerns about your relationship that may affect your safety and wellbeing. What you're experiencing is not your fault, and you deserve support. Please consider reaching out to one of the resources below or someone you trust. You don't have to face this alone."
    }
};

// Category Descriptions for Key Findings
const categoryDescriptions = {
    respect: "Mutual respect in decision-making",
    isolation: "Freedom to maintain other relationships",
    communication: "Healthy conflict resolution",
    emotional_abuse: "Emotional treatment and dignity",
    boundaries: "Personal boundary respect",
    authenticity: "Ability to be yourself",
    manipulation: "Emotional manipulation tactics",
    control: "Financial and career autonomy",
    privacy: "Personal privacy respect",
    blame: "Responsibility and accountability",
    physical_abuse: "Physical safety",
    self_esteem: "Impact on self-worth",
    coercion: "Consent and pressure",
    support: "Emotional support and celebration",
    fear: "Feeling of safety",
    sexual_consent: "Sexual consent and respect",
    sexual_coercion: "Freedom from sexual pressure",
    financial_access: "Access to financial resources",
    financial_abuse: "Freedom from financial control",
    career_support: "Support for professional goals",
    career_control: "Freedom in career decisions",
    family_respect: "Respect for family relationships",
    family_isolation: "Freedom to maintain family contact",
    friendship_support: "Support for friendships",
    friendship_freedom: "Freedom to maintain friendships"
};

// Application State
let currentQuestion = 0;
let answers = [];

// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const questionScreen = document.getElementById('question-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const retakeBtn = document.getElementById('retake-btn');
const quickExitBtn = document.getElementById('quick-exit');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');

// Initialize Application
function init() {
    // Event Listeners
    startBtn.addEventListener('click', startAssessment);
    prevBtn.addEventListener('click', previousQuestion);
    nextBtn.addEventListener('click', nextQuestion);
    retakeBtn.addEventListener('click', resetAssessment);
    quickExitBtn.addEventListener('click', quickExit);
    
    // Keyboard navigation for quick exit
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            quickExit();
        }
    });
}

// Quick Exit - Redirects to a safe website
function quickExit() {
    // Clear any stored data
    answers = [];
    // Redirect to Google
    window.location.replace('https://www.google.com');
    // Also try to replace history
    window.location.href = 'https://www.google.com';
}

// Start Assessment
function startAssessment() {
    currentQuestion = 0;
    answers = new Array(questions.length).fill(null);
    showScreen(questionScreen);
    renderQuestion();
}

// Reset Assessment
function resetAssessment() {
    currentQuestion = 0;
    answers = [];
    showScreen(welcomeScreen);
}

// Show Screen
function showScreen(screen) {
    [welcomeScreen, questionScreen, resultsScreen].forEach(s => {
        s.classList.remove('active');
    });
    screen.classList.add('active');
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Render Question
function renderQuestion() {
    const question = questions[currentQuestion];
    const questionNum = currentQuestion + 1;
    
    // Update progress
    const progress = (questionNum / questions.length) * 100;
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `Question ${questionNum} of ${questions.length}`;
    
    // Update question
    questionNumber.textContent = questionNum.toString().padStart(2, '0');
    questionText.textContent = question.text;
    
    // Render answers
    answersContainer.innerHTML = '';
    question.answers.forEach((answer, index) => {
        const answerEl = document.createElement('div');
        answerEl.className = 'answer-option';
        if (answers[currentQuestion] === index) {
            answerEl.classList.add('selected');
        }
        answerEl.innerHTML = `
            <div class="answer-radio"></div>
            <span class="answer-text">${answer.text}</span>
        `;
        answerEl.addEventListener('click', () => selectAnswer(index));
        answersContainer.appendChild(answerEl);
    });
    
    // Update navigation buttons
    prevBtn.disabled = currentQuestion === 0;
    updateNextButton();
}

// Select Answer
function selectAnswer(index) {
    answers[currentQuestion] = index;
    
    // Update UI
    const options = answersContainer.querySelectorAll('.answer-option');
    options.forEach((opt, i) => {
        opt.classList.toggle('selected', i === index);
    });
    
    updateNextButton();
    
    // Auto-advance after a short delay (for better UX)
    if (currentQuestion < questions.length - 1) {
        setTimeout(() => {
            nextQuestion();
        }, 300);
    }
}

// Update Next Button
function updateNextButton() {
    const isAnswered = answers[currentQuestion] !== null;
    nextBtn.disabled = !isAnswered;
    
    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = 'See Results';
    } else {
        nextBtn.textContent = 'Next →';
    }
}

// Previous Question
function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
    }
}

// Next Question
function nextQuestion() {
    if (answers[currentQuestion] === null) return;
    
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        renderQuestion();
    } else {
        showResults();
    }
}

// Calculate Results
function calculateResults() {
    let totalScore = 0;
    let maxScore = questions.length * 3;
    let categoryScores = {};
    let concerns = [];
    
    questions.forEach((question, index) => {
        const answerIndex = answers[index];
        const weight = question.answers[answerIndex].weight;
        totalScore += weight;
        
        // Track category scores
        if (!categoryScores[question.category]) {
            categoryScores[question.category] = { score: 0, max: 3, count: 0 };
        }
        categoryScores[question.category].score += weight;
        categoryScores[question.category].count++;
        
        // Track significant concerns
        if (weight >= 2) {
            concerns.push({
                category: question.category,
                question: question.text,
                answer: question.answers[answerIndex].text,
                weight: weight
            });
        }
    });
    
    // Determine result level
    const percentage = (totalScore / maxScore) * 100;
    let level;
    
    if (percentage <= 15) {
        level = 'healthy';
    } else if (percentage <= 35) {
        level = 'mild_concern';
    } else if (percentage <= 60) {
        level = 'moderate_concern';
    } else {
        level = 'serious_concern';
    }
    
    // Check for any severe indicators (physical abuse, severe fear, sexual coercion, isolation, etc.)
    const severeCategories = ['physical_abuse', 'fear', 'coercion', 'sexual_coercion', 'sexual_consent', 'financial_abuse', 'career_control', 'family_isolation', 'friendship_freedom'];
    const hasSevereIndicator = concerns.some(c => 
        severeCategories.includes(c.category) && c.weight >= 3
    );
    
    if (hasSevereIndicator && level !== 'serious_concern') {
        level = 'serious_concern';
    }
    
    return {
        totalScore,
        maxScore,
        percentage,
        level,
        categoryScores,
        concerns
    };
}

// Show Results
function showResults() {
    const results = calculateResults();
    const resultData = resultCategories[results.level];
    
    // Update result card
    const indicator = document.getElementById('result-indicator');
    const title = document.getElementById('result-title');
    const description = document.getElementById('result-description');
    
    indicator.textContent = resultData.emoji;
    indicator.className = 'result-indicator ' + results.level.replace('_', '-').replace('healthy', 'safe').replace('mild-concern', 'caution').replace('moderate-concern', 'concern').replace('serious-concern', 'concern');
    
    title.textContent = resultData.title;
    title.className = 'result-title ' + (results.level === 'healthy' ? 'safe' : results.level.includes('mild') ? 'caution' : 'concern');
    
    description.textContent = resultData.description;
    
    // Generate comprehensive key findings by category
    const findingsList = document.getElementById('findings-list');
    findingsList.innerHTML = '';
    
    // Group categories into assessment areas
    const assessmentAreas = {
        wellbeing: {
            label: "Emotional Well-being",
            categories: ['self_esteem', 'authenticity', 'fear', 'emotional_abuse'],
            icon: "💚"
        },
        respect: {
            label: "Respect & Communication",
            categories: ['respect', 'communication', 'boundaries', 'blame', 'support'],
            icon: "🤝"
        },
        intimacy: {
            label: "Intimacy & Consent",
            categories: ['sexual_consent', 'sexual_coercion', 'coercion'],
            icon: "💜"
        },
        finances: {
            label: "Financial Independence",
            categories: ['financial_access', 'financial_abuse', 'control'],
            icon: "💰"
        },
        career: {
            label: "Career & Professional Life",
            categories: ['career_support', 'career_control'],
            icon: "💼"
        },
        family: {
            label: "Family Relationships",
            categories: ['family_respect', 'family_isolation'],
            icon: "👨‍👩‍👧"
        },
        friendships: {
            label: "Friendships & Social Life",
            categories: ['friendship_support', 'friendship_freedom', 'isolation'],
            icon: "👯"
        },
        safety: {
            label: "Physical Safety",
            categories: ['physical_abuse', 'manipulation', 'privacy'],
            icon: "🛡️"
        }
    };
    
    // Calculate score for each area
    const areaResults = {};
    for (const [areaKey, area] of Object.entries(assessmentAreas)) {
        let areaScore = 0;
        let areaMax = 0;
        let areaCount = 0;
        
        questions.forEach((question, index) => {
            if (area.categories.includes(question.category)) {
                const answerIndex = answers[index];
                areaScore += question.answers[answerIndex].weight;
                areaMax += 3;
                areaCount++;
            }
        });
        
        if (areaCount > 0) {
            areaResults[areaKey] = {
                ...area,
                score: areaScore,
                max: areaMax,
                percentage: (areaScore / areaMax) * 100
            };
        }
    }
    
    // Generate findings for each area
    for (const [areaKey, area] of Object.entries(areaResults)) {
        const li = document.createElement('li');
        let status, message;
        
        if (area.percentage <= 15) {
            status = "healthy";
            message = `${area.icon} <strong>${area.label}:</strong> Healthy patterns observed`;
        } else if (area.percentage <= 40) {
            status = "mild";
            message = `${area.icon} <strong>${area.label}:</strong> Some areas for reflection`;
        } else if (area.percentage <= 65) {
            status = "moderate";
            message = `${area.icon} <strong>${area.label}:</strong> Concerning patterns present`;
        } else {
            status = "serious";
            message = `${area.icon} <strong>${area.label}:</strong> Serious concerns identified`;
        }
        
        li.innerHTML = message;
        li.classList.add(`finding-${status}`);
        findingsList.appendChild(li);
    }
    
    // Add supportive closing message
    const closingLi = document.createElement('li');
    if (results.level === 'healthy') {
        closingLi.innerHTML = "💕 <strong>Overall:</strong> Your relationship shows many healthy characteristics";
    } else {
        closingLi.innerHTML = "💕 <strong>Remember:</strong> These patterns are not your fault, and support is available";
    }
    closingLi.classList.add('finding-summary');
    findingsList.appendChild(closingLi);
    
    // Show key findings section
    const keyFindings = document.getElementById('key-findings');
    keyFindings.style.display = 'block';
    
    showScreen(resultsScreen);
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', init);

