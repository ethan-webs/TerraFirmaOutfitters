// TerraFirma Outfitters - JavaScript Functionality

// Gear Finder Quiz Data
const quizData = {
    questions: [
        {
            id: 1,
            question: "What's your next adventure?",
            options: [
                { text: "High-altitude mountaineering", value: "mountaineering", gear: ["stormshield", "thermocore", "reinforced"] },
                { text: "Desert trekking", value: "desert", gear: ["moisture-wicking", "sun-protection", "lightweight"] },
                { text: "Arctic expedition", value: "arctic", gear: ["thermocore", "stormshield", "insulated"] },
                { text: "Tropical rainforest", value: "rainforest", gear: ["moisture-wicking", "quick-dry", "breathable"] },
                { text: "Rock climbing", value: "climbing", gear: ["flexible", "durable", "reinforced"] }
            ]
        },
        {
            id: 2,
            question: "What's your climate preference?",
            options: [
                { text: "Extreme cold (-40°F and below)", value: "extreme-cold", gear: ["thermocore", "stormshield", "insulated"] },
                { text: "Moderate cold (0-32°F)", value: "moderate-cold", gear: ["thermocore", "layered"] },
                { text: "Temperate (32-70°F)", value: "temperate", gear: ["versatile", "breathable"] },
                { text: "Hot and humid (70°F+)", value: "hot-humid", gear: ["moisture-wicking", "quick-dry", "breathable"] },
                { text: "Variable conditions", value: "variable", gear: ["layered", "versatile", "adaptable"] }
            ]
        },
        {
            id: 3,
            question: "How long is your typical expedition?",
            options: [
                { text: "Day trips (1-2 days)", value: "day-trip", gear: ["lightweight", "essential"] },
                { text: "Weekend adventures (2-7 days)", value: "weekend", gear: ["durable", "versatile"] },
                { text: "Extended expeditions (1-4 weeks)", value: "extended", gear: ["durable", "maintenance-free", "reinforced"] },
                { text: "Multi-month journeys", value: "multi-month", gear: ["durable", "maintenance-free", "reinforced", "repairable"] }
            ]
        },
        {
            id: 4,
            question: "What's your experience level?",
            options: [
                { text: "Beginner - just starting out", value: "beginner", gear: ["user-friendly", "forgiving"] },
                { text: "Intermediate - some experience", value: "intermediate", gear: ["versatile", "durable"] },
                { text: "Advanced - experienced adventurer", value: "advanced", gear: ["professional-grade", "durable"] },
                { text: "Expert - professional guide/instructor", value: "expert", gear: ["professional-grade", "durable", "reinforced"] }
            ]
        }
    ],
    gearRecommendations: {
        "stormshield": {
            name: "StormShield Pro Jacket",
            description: "Our flagship waterproof shell with 20,000mm rating",
            price: "$399",
            features: ["Fully waterproof", "Breathable membrane", "Reinforced stress points"]
        },
        "thermocore": {
            name: "ThermoCore Insulated Parka",
            description: "Advanced synthetic insulation for extreme cold",
            price: "$299",
            features: ["Warm when wet", "Lightweight", "Compressible"]
        },
        "moisture-wicking": {
            name: "VaporWick Base Layer",
            description: "Moisture-wicking base layer for hot climates",
            price: "$89",
            features: ["Quick-dry technology", "Odor resistant", "UV protection"]
        },
        "reinforced": {
            name: "Expedition Pro Pants",
            description: "Heavy-duty pants for extreme conditions",
            price: "$199",
            features: ["Double-stitched seams", "Reinforced knees", "Waterproof"]
        },
        "lightweight": {
            name: "TrailLite Pack",
            description: "Ultra-lightweight backpack for long treks",
            price: "$149",
            features: ["Under 2lbs", "Waterproof", "Adjustable suspension"]
        }
    }
};

// Quiz state
let currentStep = 0;
let userAnswers = [];
let recommendedGear = new Set();

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll animations
    addScrollAnimations();
});

// Start the gear finder quiz
function startGearFinder() {
    const quizSection = document.getElementById('gear-finder');
    quizSection.scrollIntoView({ behavior: 'smooth' });
    
    // Reset quiz state
    currentStep = 0;
    userAnswers = [];
    recommendedGear = new Set();
    
    // Show first question
    showQuizStep(0);
}

// Show a specific quiz step
function showQuizStep(stepIndex) {
    const quizContent = document.getElementById('quiz-content');
    const progressBar = document.querySelector('.progress-bar');
    
    if (stepIndex >= quizData.questions.length) {
        showQuizResults();
        return;
    }
    
    const question = quizData.questions[stepIndex];
    const progress = ((stepIndex + 1) / quizData.questions.length) * 100;
    
    // Update progress bar
    progressBar.style.width = progress + '%';
    
    // Create question HTML
    let questionHTML = `
        <div class="quiz-step active">
            <h3 class="quiz-question">${question.question}</h3>
            <div class="quiz-options">
    `;
    
    question.options.forEach((option, index) => {
        questionHTML += `
            <div class="quiz-option" onclick="selectOption(${stepIndex}, ${index})">
                <div class="option-text">${option.text}</div>
            </div>
        `;
    });
    
    questionHTML += `
            </div>
            <div class="quiz-navigation">
                <button class="btn btn-quiz" onclick="previousStep()" ${stepIndex === 0 ? 'disabled' : ''}>
                    <i class="fas fa-arrow-left me-2"></i>Previous
                </button>
                <button class="btn btn-quiz" onclick="nextStep()" id="nextBtn" disabled>
                    Next<i class="fas fa-arrow-right ms-2"></i>
                </button>
            </div>
        </div>
    `;
    
    quizContent.innerHTML = questionHTML;
    
    // Add fade-in animation
    const quizStep = quizContent.querySelector('.quiz-step');
    quizStep.classList.add('fade-in');
}

// Select an option
function selectOption(stepIndex, optionIndex) {
    const question = quizData.questions[stepIndex];
    const option = question.options[optionIndex];
    
    // Remove previous selection
    document.querySelectorAll('.quiz-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Add selection to clicked option
    event.target.closest('.quiz-option').classList.add('selected');
    
    // Store answer
    userAnswers[stepIndex] = {
        question: question.question,
        answer: option.text,
        value: option.value,
        gear: option.gear
    };
    
    // Add gear recommendations
    option.gear.forEach(gearType => {
        recommendedGear.add(gearType);
    });
    
    // Enable next button
    document.getElementById('nextBtn').disabled = false;
}

// Go to next step
function nextStep() {
    if (currentStep < quizData.questions.length - 1) {
        currentStep++;
        showQuizStep(currentStep);
    } else {
        showQuizResults();
    }
}

// Go to previous step
function previousStep() {
    if (currentStep > 0) {
        currentStep--;
        showQuizStep(currentStep);
    }
}

// Show quiz results
function showQuizResults() {
    const quizContent = document.getElementById('quiz-content');
    const progressBar = document.querySelector('.progress-bar');
    
    // Update progress bar to 100%
    progressBar.style.width = '100%';
    
    // Generate recommendations
    let recommendationsHTML = `
        <div class="quiz-step active">
            <h3 class="quiz-question">Your Perfect Gear Match</h3>
            <div class="recommendations-container">
    `;
    
    // Show recommended gear
    recommendedGear.forEach(gearType => {
        const gear = quizData.gearRecommendations[gearType];
        if (gear) {
            recommendationsHTML += `
                <div class="gear-recommendation">
                    <div class="gear-image">
                        <i class="fas fa-mountain"></i>
                    </div>
                    <div class="gear-info">
                        <h4>${gear.name}</h4>
                        <p class="gear-description">${gear.description}</p>
                        <p class="gear-price">${gear.price}</p>
                        <ul class="gear-features">
                            ${gear.features.map(feature => `<li>${feature}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            `;
        }
    });
    
    recommendationsHTML += `
            </div>
            <div class="quiz-navigation">
                <button class="btn btn-quiz" onclick="startGearFinder()">
                    <i class="fas fa-redo me-2"></i>Retake Quiz
                </button>
                <button class="btn btn-quiz" onclick="contactExpert()">
                    <i class="fas fa-phone me-2"></i>Contact Expert
                </button>
            </div>
        </div>
    `;
    
    quizContent.innerHTML = recommendationsHTML;
    
    // Add fade-in animation
    const quizStep = quizContent.querySelector('.quiz-step');
    quizStep.classList.add('fade-in');
}

// Contact expert function
function contactExpert() {
    alert('Thank you for your interest! Our gear experts will contact you within 24 hours to discuss your specific needs and provide personalized recommendations.');
}

// Add scroll animations
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.tech-card, .story-card, .testimonial-card').forEach(el => {
        observer.observe(el);
    });
}

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.main-header');
    if (window.scrollY > 100) {
        navbar.style.background = 'linear-gradient(135deg, rgba(46, 125, 50, 0.95) 0%, rgba(27, 94, 32, 0.95) 100%)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'linear-gradient(135deg, var(--forest-green) 0%, var(--dark-forest) 100%)';
        navbar.style.backdropFilter = 'none';
    }
});

// Add CSS for gear recommendations
const style = document.createElement('style');
style.textContent = `
    .recommendations-container {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 2rem;
        margin: 2rem 0;
    }
    
    .gear-recommendation {
        background: rgba(255, 255, 255, 0.1);
        border-radius: 15px;
        padding: 2rem;
        border: 1px solid rgba(255, 255, 255, 0.2);
        transition: transform 0.3s ease;
    }
    
    .gear-recommendation:hover {
        transform: translateY(-5px);
        background: rgba(255, 255, 255, 0.15);
    }
    
    .gear-image {
        text-align: center;
        font-size: 3rem;
        color: var(--sunset-orange);
        margin-bottom: 1.5rem;
    }
    
    .gear-info h4 {
        color: var(--sand-beige);
        margin-bottom: 1rem;
        font-size: 1.3rem;
    }
    
    .gear-description {
        color: var(--light-sand);
        margin-bottom: 1rem;
        line-height: 1.6;
    }
    
    .gear-price {
        color: var(--sunset-orange);
        font-size: 1.2rem;
        font-weight: 700;
        margin-bottom: 1rem;
    }
    
    .gear-features {
        list-style: none;
        padding: 0;
    }
    
    .gear-features li {
        color: var(--light-sand);
        margin-bottom: 0.5rem;
        padding-left: 1.5rem;
        position: relative;
    }
    
    .gear-features li:before {
        content: "✓";
        position: absolute;
        left: 0;
        color: var(--sunset-orange);
        font-weight: bold;
    }
`;
document.head.appendChild(style);
