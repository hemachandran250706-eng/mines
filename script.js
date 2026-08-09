/* Configuration & Personalization Settings */
const CONFIG = {
    userName: "Janani",
    
    // 6 Custom Pickup Lines / Sweet Thoughts written for Janani
    pickupLines: [
        "Are you a Tamil song? Because every single time I hear your voice, my heart stays on repeat. 🎶❤️",
        "Is your name Janani? Because out of 8 billion people on Earth, you're the only one who makes my world pause. ✨",
        "Do you have a map, Janani? Because I keep getting lost in those eyes of yours. 🗺️💫",
        "If loving your smile was a crime, I'd be serving a lifetime sentence with the biggest smile. 🔒💖",
        "Are you magic? Because whenever you enter the room, everything else just fades away. 🪄✨",
        "I tried thinking of the perfect sweet words for you, but nothing compares to simply having you near. 🥰"
    ],

    // Quiz Questions
    quizQuestions: [
        {
            question: "On a scale of 1 to 10, how much do you brighten up my day, Janani?",
            options: [
                { text: "1000% without a doubt! 🌟", correct: true, feedback: "Spot on! You illuminate everything. ✨" },
                { text: "Beyond Infinity! ♾️", correct: true, feedback: "Exactly! Infinite smiles every day. 🥰" }
            ]
        },
        {
            question: "What happens when I see a text message from you?",
            options: [
                { text: "My heart skips a beat 💓", correct: true, feedback: "Every single time! 💓" },
                { text: "I instantly smile like an idiot 😊", correct: true, feedback: "Guilty as charged! 😊" }
            ]
        },
        {
            question: "Are you ready for the ultimate reveal, Janani?",
            options: [
                { text: "Yes, tell me everything! 💕", correct: true, feedback: "Here we go... ❤️" },
                { text: "I'm super excited! ✨", correct: true, feedback: "Hold on to your heart! ✨" }
            ]
        }
    ],

    // Reveals for the 3 options
    reveals: {
        friend: {
            title: "For My Dear Janani 💙",
            message: `Janani, even as a friend, you are my absolute favorite person. You bring genuine joy, warmth, and laughter into my life every single day. Having you in my world makes everything brighter. But deep inside, my heart knows we share something that goes beyond ordinary friendship... 💫`
        },
        lover: {
            title: "For My Love, Janani ❤️",
            message: `Janani, my heart chose you long before my words could ever say it. Being with you feels like living inside the sweetest Tamil love song ever written. You hold my heart today, tomorrow, and for all the tomorrows to come. ❤️🔥`
        },
        soulmate: {
            title: "For My Everything, Janani ✨",
            message: `Janani, you are my soulmate, my safe space, my favorite thought, and my entire universe wrapped into one precious human being. Words aren't enough to capture what you mean to me — you are my home, my dream come true, and something far beyond forever. 🌌💖✨`
        }
    }
};

// Global State
let currentStep = 0;
let currentCardIdx = 0;
let currentQuizIdx = 0;
let isAudioPlaying = false;
let audioSynthCtx = null;

// Initialize App on DOM Loaded
document.addEventListener("DOMContentLoaded", () => {
    initParticleBackground();
    initAudioPlayer();
    initPickupDeck();
    initQuiz();
    initEvasiveButton();
    initChoiceButtons();
    initStepNavigation();
    initHostToggle();
});

/* Background Particle System (Hearts & Sparkles) */
function initParticleBackground() {
    const canvas = document.getElementById("particleCanvas");
    const ctx = canvas.getContext("2d");
    
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const numParticles = 45;

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = height + Math.random() * 50;
            this.size = Math.random() * 12 + 6;
            this.speedY = Math.random() * 1.2 + 0.5;
            this.speedX = Math.sin(Math.random() * Math.PI) * 0.5;
            this.opacity = Math.random() * 0.6 + 0.2;
            this.isHeart = Math.random() > 0.4;
            this.color = Math.random() > 0.5 ? '#ff4d6d' : '#ff758f';
        }

        update() {
            this.y -= this.speedY;
            this.x += this.speedX;
            if (this.y < -20) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            
            if (this.isHeart) {
                ctx.beginPath();
                const topCurveHeight = this.size * 0.3;
                ctx.moveTo(this.x, this.y + topCurveHeight);
                ctx.bezierCurveTo(
                    this.x, this.y, 
                    this.x - this.size / 2, this.y, 
                    this.x - this.size / 2, this.y + topCurveHeight
                );
                ctx.bezierCurveTo(
                    this.x - this.size / 2, this.y + (this.size + topCurveHeight) / 2, 
                    this.x, this.y + this.size, 
                    this.x, this.y + this.size
                );
                ctx.bezierCurveTo(
                    this.x, this.y + this.size, 
                    this.x + this.size / 2, this.y + (this.size + topCurveHeight) / 2, 
                    this.x + this.size / 2, this.y + topCurveHeight
                );
                ctx.bezierCurveTo(
                    this.x + this.size / 2, this.y, 
                    this.x, this.y, 
                    this.x, this.y + topCurveHeight
                );
                ctx.closePath();
                ctx.fill();
            } else {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size / 4, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }
    }

    for (let i = 0; i < numParticles; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

/* Audio Player Logic */
function initAudioPlayer() {
    const playPauseBtn = document.getElementById("playPauseBtn");
    const playIcon = document.getElementById("playIcon");
    const musicDisc = document.getElementById("musicDisc");
    const bgAudio = document.getElementById("bgAudio");
    const musicTitle = document.getElementById("musicTitle");
    const musicStatus = document.getElementById("musicStatus");

    // No file upload needed — song is pre-loaded via HTML

    playPauseBtn.addEventListener("click", () => {
        if (isAudioPlaying) {
            pauseAudio();
        } else {
            playAudio();
        }
    });

    function playAudio() {
        const hasSrc = (bgAudio.currentSrc && bgAudio.currentSrc !== window.location.href)
                    || (bgAudio.src && bgAudio.src !== window.location.href);
        if (hasSrc) {
            bgAudio.play().then(() => {
                setPlayingState(true);
            }).catch(err => {
                console.log("Audio play blocked:", err);
                playFallbackTone();
            });
        } else {
            playFallbackTone();
        }
    }

    function pauseAudio() {
        if (bgAudio.src) bgAudio.pause();
        if (audioSynthCtx) audioSynthCtx.suspend();
        setPlayingState(false);
    }

    function setPlayingState(playing) {
        isAudioPlaying = playing;
        if (playing) {
            playIcon.className = "fa-solid fa-pause";
            musicDisc.classList.add("spinning");
            musicStatus.textContent = "Playing music ❤️";
        } else {
            playIcon.className = "fa-solid fa-play";
            musicDisc.classList.remove("spinning");
            musicStatus.textContent = "Paused";
        }
    }

    // Fallback Web Audio API synth tone if no MP3 uploaded yet
    function playFallbackTone() {
        if (!audioSynthCtx) {
            audioSynthCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioSynthCtx.state === 'suspended') {
            audioSynthCtx.resume();
        }
        setPlayingState(true);
        musicTitle.textContent = "Ambient Romantic Harmony";
    }
}

/* Step Navigation */
function initStepNavigation() {
    const btnStart = document.getElementById("btnStart");
    const startEnvelope = document.getElementById("startEnvelope");
    const btnToStep2 = document.getElementById("btnToStep2");
    const btnToStep3 = document.getElementById("btnToStep3");

    btnStart.addEventListener("click", () => goToStep(1));
    startEnvelope.addEventListener("click", () => goToStep(1));
    btnToStep2.addEventListener("click", () => goToStep(2));
    btnToStep3.addEventListener("click", () => goToStep(3));

    document.getElementById("btnRestart").addEventListener("click", () => {
        closeModal();
        goToStep(0);
    });

    document.getElementById("btnCloseModal").addEventListener("click", closeModal);
}

function goToStep(stepNum) {
    document.querySelectorAll(".card-step").forEach((step, idx) => {
        if (idx === stepNum) {
            step.classList.add("active");
        } else {
            step.classList.remove("active");
        }
    });
    currentStep = stepNum;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* Pickup Line Card Slider Deck */
function initPickupDeck() {
    const cardContent = document.getElementById("cardContent");
    const cardCounter = document.getElementById("cardCounter");
    const dotsContainer = document.getElementById("dotsContainer");
    const btnPrev = document.getElementById("btnPrevCard");
    const btnNext = document.getElementById("btnNextCard");
    const btnLikeCard = document.getElementById("btnLikeCard");
    const pickupCard = document.getElementById("pickupCard");

    // Build Dots
    CONFIG.pickupLines.forEach((_, idx) => {
        const dot = document.createElement("div");
        dot.className = `dot ${idx === 0 ? 'active' : ''}`;
        dot.addEventListener("click", () => showCard(idx));
        dotsContainer.appendChild(dot);
    });

    function showCard(idx) {
        currentCardIdx = idx;
        pickupCard.style.transform = "scale(0.95)";
        pickupCard.style.opacity = "0.4";
        
        setTimeout(() => {
            cardContent.textContent = CONFIG.pickupLines[idx];
            cardCounter.textContent = `${idx + 1} / ${CONFIG.pickupLines.length}`;
            
            document.querySelectorAll(".dot").forEach((d, i) => {
                d.classList.toggle("active", i === idx);
            });

            pickupCard.style.transform = "scale(1)";
            pickupCard.style.opacity = "1";
        }, 150);
    }

    btnPrev.addEventListener("click", () => {
        let prev = currentCardIdx - 1;
        if (prev < 0) prev = CONFIG.pickupLines.length - 1;
        showCard(prev);
    });

    btnNext.addEventListener("click", () => {
        let next = (currentCardIdx + 1) % CONFIG.pickupLines.length;
        showCard(next);
    });

    btnLikeCard.addEventListener("click", () => {
        confetti({
            particleCount: 30,
            spread: 60,
            origin: { y: 0.7 }
        });
    });

    showCard(0);
}

/* Interactive Quiz */
function initQuiz() {
    const quizQuestion = document.getElementById("quizQuestion");
    const quizOptions = document.getElementById("quizOptions");
    const quizCounter = document.getElementById("quizCounter");
    const quizFeedback = document.getElementById("quizFeedback");
    const btnToStep3 = document.getElementById("btnToStep3");

    function renderQuestion(idx) {
        const q = CONFIG.quizQuestions[idx];
        quizCounter.textContent = `Question ${idx + 1} of ${CONFIG.quizQuestions.length}`;
        quizQuestion.textContent = q.question;
        quizFeedback.textContent = "";
        quizOptions.innerHTML = "";

        q.options.forEach(opt => {
            const btn = document.createElement("button");
            btn.className = "quiz-opt-btn";
            btn.innerHTML = `<span>${opt.text}</span> <i class="fa-solid fa-chevron-right"></i>`;
            btn.addEventListener("click", () => {
                quizFeedback.textContent = opt.feedback;
                confetti({ particleCount: 20, spread: 40 });
                setTimeout(() => {
                    if (currentQuizIdx < CONFIG.quizQuestions.length - 1) {
                        currentQuizIdx++;
                        renderQuestion(currentQuizIdx);
                    } else {
                        quizFeedback.textContent = "All questions complete! Janani, you passed with 100%! 🎉";
                        btnToStep3.classList.remove("hidden");
                    }
                }, 1000);
            });
            quizOptions.appendChild(btn);
        });
    }

    renderQuestion(0);
}

/* Playful Evasive Button */
function initEvasiveButton() {
    const btnNo = document.getElementById("btnNoPromise");
    const btnYes = document.getElementById("btnYesPromise");
    const evasiveHint = document.getElementById("evasiveHint");
    const card = document.querySelector(".evasive-card");

    let dodgeCount = 0;

    function moveNoButton() {
        dodgeCount++;
        const cardRect = card.getBoundingClientRect();
        const btnRect = btnNo.getBoundingClientRect();

        const maxX = cardRect.width - btnRect.width - 40;
        const maxY = cardRect.height - btnRect.height - 60;

        const randomX = Math.max(20, Math.floor(Math.random() * maxX));
        const randomY = Math.max(20, Math.floor(Math.random() * maxY));

        btnNo.style.position = "absolute";
        btnNo.style.left = `${randomX}px`;
        btnNo.style.top = `${randomY}px`;

        if (dodgeCount === 2) {
            evasiveHint.textContent = "Hey! The 'No' button is dodging you! 😜";
        } else if (dodgeCount >= 4) {
            evasiveHint.textContent = "Nice try! Looks like smiling is compulsory today! 😊";
            btnNo.style.transform = "scale(0.6)";
        }
    }

    btnNo.addEventListener("mouseover", moveNoButton);
    btnNo.addEventListener("touchstart", (e) => {
        e.preventDefault();
        moveNoButton();
    });

    btnYes.addEventListener("click", () => {
        confetti({
            particleCount: 80,
            spread: 80,
            origin: { y: 0.6 }
        });
        setTimeout(() => goToStep(4), 800);
    });
}

/* Final Choice Buttons & Reveal Handler */
function initChoiceButtons() {
    const choices = document.querySelectorAll(".choice-card");
    const revealModal = document.getElementById("revealModal");
    const revealTitle = document.getElementById("revealTitle");
    const revealMessage = document.getElementById("revealMessage");
    const btnShareLove = document.getElementById("btnShareLove");

    choices.forEach(btn => {
        btn.addEventListener("click", () => {
            const choiceType = btn.getAttribute("data-choice");
            const data = CONFIG.reveals[choiceType];

            revealTitle.textContent = data.title;
            revealMessage.textContent = data.message;
            revealModal.classList.add("open");

            if (choiceType === "soulmate") {
                // Grand Fireworks Confetti
                const duration = 3 * 1000;
                const end = Date.now() + duration;

                (function frame() {
                    confetti({
                        particleCount: 5,
                        angle: 60,
                        spread: 55,
                        origin: { x: 0 }
                    });
                    confetti({
                        particleCount: 5,
                        angle: 120,
                        spread: 55,
                        origin: { x: 1 }
                    });

                    if (Date.now() < end) {
                        requestAnimationFrame(frame);
                    }
                }());
            } else {
                confetti({ particleCount: 50, spread: 70 });
            }
        });
    });

    btnShareLove.addEventListener("click", () => {
        if (navigator.share) {
            navigator.share({
                title: "Surprise for Janani",
                text: "A special romantic website built just for Janani ❤️",
                url: window.location.href
            }).catch(() => {});
        } else {
            navigator.clipboard.writeText(window.location.href);
            alert("Link copied to clipboard! Share it privately with Janani ❤️");
        }
    });
}

function closeModal() {
    document.getElementById("revealModal").classList.remove("open");
}

/* Hosting Instructions Toggle */
function initHostToggle() {
    const btnToggle = document.getElementById("btnToggleHostInfo");
    const panel = document.getElementById("hostInfoPanel");

    btnToggle.addEventListener("click", () => {
        panel.classList.toggle("hidden");
    });
}
