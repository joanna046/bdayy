/**
 * Birthday Website Logic
 * Edit the data below to customize for your sister!
 */

// ----------------------------------------------------
// 1. CUSTOMIZATION ZONE - EDIT THESE ARRAYS!
// ----------------------------------------------------

// Timeline Data - Add your own photos and captions here!
const timelineData = [
    {
        year: "School Days",
        caption: "U have always been my constant support since my childhood . I would really like it when u would do my assignment and would always look up to u. U were always my role model and my dearest sister",
        imageUrl: "assets/1.jpeg",
        placeholderText: "Photo 1"
    },
    {
        year: "School Days",
        caption: "I dont know if u will remember but during my school time when i was in primary section and u in secondary . I would always wait for u so that i can see u when ur school finishes . ",
        imageUrl: "assets/2.jpeg",
        placeholderText: "Photo 2"
    },
    {
        year: "College Days",
        caption: "Now i will remind u the best time of ur life ie there are two incidents okay 1) When u had staplers inserted in ur face OH god the way u fell on ur face that day and second deadly the day u had ur corn removed . Wow such interesting incidents u had . Now remember never rush in ur life or else u know what happens",
        imageUrl: "assets/3.jpeg",
        placeholderText: "Photo 3"
    },
    {
        year: "2020",
        caption: "Okay here comes the Quarantine and when my talent comes outside i had made the best dalgona , white sauce pasta and fried rice with manchurian which u were never able to taste . I dont what kind of power u have whenever i make for u it turns out to be the worst",
        imageUrl: "assets/4.jpeg",
        placeholderText: "Photo 4"
    },
    {
        year: "2023",
        caption: "This was the year when u made the first visit back to ur dearest college because of me . Always be grateful to ur sister",
        imageUrl: "assets/5.jpeg",
        placeholderText: "Photo 5"
    },
    {
        year: "2024",
        caption: "Ohh this year heheee this year i went to europe u were not there i stayed for one month u know but sadlyy aapse kam hi jagah dekhe ",
        imageUrl: "assets/6.jpeg",
        placeholderText: "Photo 6"
    },
    {
        year: "2024",
        caption: "Are back to this year , yea this year we had the most amazing christmas. Kya toh maza aaya tha yaar ",
        imageUrl: "assets/7.jpeg",
        placeholderText: "Photo 7"
    },
    {
        year: "2025",
        caption: "Yeh saal kya kiya be , Ye saal mile bhi the kya are haaaaa hum toh ferrari mai farara ho gaye the . Kya toh uda tha yaar aapka chasma",
        imageUrl: "assets/8.jpeg",
        placeholderText: "Photo 8"
    },
    {
        year: "2026",
        caption: "And finally we come to this year. Kya toh zindagi hai yaar ek saal ke ek baar milne ka naubat aaya hai par koi na .",
        imageUrl: "assets/9.jpeg",
        placeholderText: "Photo 9"
    },
    {
        year: "The Future",
        caption: "And here i wish cheers to this day and many more years to come . Waise in two years u are going to be 30 .",
        imageUrl: "assets/10.png",
        placeholderText: "Photo 10"
    }
];

// Quiz Data - Fun trivia about your relationship
const quizData = [
    {
        question: "Who does Amma Achachen love the most",
        answers: ["Me(obvio)", "You(ye tho choose hi mat karo galat answer hai)", "None of us", "Each other"],
        correctIndex: 3, // Index of the correct answer (0-3)
        correctMsg: "YES! *blinks rapidly at you*",
        incorrectMsg: "Are yeh toh pata hi hona chahiye tha !! What is this bro ??"
    },
    {
        question: "Which movie or series have we seen together ?",
        answers: ["kuch nahi", "My lady jane", "Sab toh akeli dekh leti ho", "F2"],
        correctIndex: 2,
        correctMsg: "Are matlab manti ho aaap ki sab akeli dekhti ho ruk jaoo yaar mere liye bhii",
        incorrectMsg: "My lady jane Choose karke galti kiya woh humne ek sath baitke nahi dekha tha wo hamne online dekha tha"
    },
    {
        question: "What is ur nickname?",
        answers: ["Ju", "Pakuni", "I dont have a nickname", "jew"],
        correctIndex: 1,
        correctMsg: "Very nice u know urself well",
        incorrectMsg: "Wrongyy wrongyy try again"
    },
    {
        question: "What is the best gift I have ever given you?",
        answers: ["Myself", "Last year bday gift", "Tu toh kuch deti h nahi", "Thisyear gift"],
        correctIndex: 0,
        correctMsg: "I was hoping u would choose this. Thankuu for choosing me",
        incorrectMsg: "Are yaarr"
    },
    {
        question: "What's the one thing I steal from your closet the most?",
        answers: ["clothes", "jewellery", "books", "everything"],
        correctIndex: 3,
        correctMsg: "Oh my god ur rightttt!!!Aapse nahi churangi toh aur kissse",
        incorrectMsg: "U dont know me brooo at all"
    }
];

// ----------------------------------------------------
// 2. LOGIC & INITIALIZATION (DO NOT EDIT unless needed)
// ----------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {

    // --- Happy Birthday Background Music ---
    const bgAudio = new Audio('assets/bg-music.mp3');
    bgAudio.loop = true;
    bgAudio.volume = 0.5;

    const playBackgroundMusic = () => {
        if (bgAudio.paused) {
            bgAudio.play().then(() => {
                // Remove listeners once it successfully starts playing
                document.removeEventListener('click', playBackgroundMusic);
                document.removeEventListener('scroll', playBackgroundMusic);
                document.removeEventListener('mousemove', playBackgroundMusic);
            }).catch(e => {
                // Autoplay blocked by browser policy, will retry on next interaction
            });
        }
    };

    // Browsers block automatic audio, so we trigger on their very first interaction with the page
    document.addEventListener('click', playBackgroundMusic);
    document.addEventListener('scroll', playBackgroundMusic);
    document.addEventListener('mousemove', playBackgroundMusic);
    
    // Attempt to start immediately anyway!
    playBackgroundMusic();

    // --- Animated Mouse Sparkle Trail ---
    document.addEventListener('mousemove', (e) => {
        if (Math.random() < 0.15) {
            const sparkle = document.createElement('div');
            sparkle.className = 'trail-sparkle';
            sparkle.innerText = ['✨', '🌟', '💖', '🎉'][Math.floor(Math.random() * 4)];
            sparkle.style.left = e.clientX + 'px';
            sparkle.style.top = e.clientY + 'px';
            document.body.appendChild(sparkle);
            setTimeout(() => { sparkle.remove(); }, 1000); // Clean up after animation
        }
    });

    // --- Continuous Background Party Confetti ---
    function startBackgroundConfetti() {
        if (typeof confetti !== 'function') return;
        var end = Date.now() + (15 * 60 * 1000); // 15 mins

        (function frame() {
            confetti({ particleCount: 2, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#ff477e', '#9d4edd', '#ff9e00', '#00f5d4'] });
            confetti({ particleCount: 2, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#ff477e', '#9d4edd', '#ff9e00', '#00f5d4'] });
            if (Date.now() < end) requestAnimationFrame(frame);
        }());
    }

    startBackgroundConfetti();

    // --- Initial Celebration Confetti! ---
    setTimeout(() => {
        fireConfetti();
        setTimeout(fireConfetti, 400);
    }, 500);

    // --- Initialize Timeline ---
    const timelineContainer = document.getElementById('timeline-container');

    timelineData.forEach((item, index) => {
        const side = index % 2 === 0 ? 'left' : 'right';

        let imageContent = '';
        if (item.imageUrl) {
            imageContent = `<img src="${item.imageUrl}" class="img-placeholder" alt="${item.year} memory">`;
        } else {
            imageContent = `<div class="img-placeholder">${item.placeholderText}<br>(Replace with your image)</div>`;
        }

        const cardHTML = `
            <div class="timeline-item ${side} fade-in">
                <div class="timeline-card">
                    ${imageContent}
                    <div class="timeline-year">${item.year}</div>
                    <div class="timeline-caption">${item.caption}</div>
                </div>
            </div>
        `;

        timelineContainer.insertAdjacentHTML('beforeend', cardHTML);
    });

    // --- Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // --- Section Unlocking & Smooth Scrolling ---
    const unlockQuizBtn = document.getElementById('unlock-quiz-btn');
    const quizSection = document.getElementById('quiz-section');
    const surpriseSection = document.getElementById('surprise-section');

    unlockQuizBtn.addEventListener('click', () => {
        quizSection.classList.remove('hidden');
        quizSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
            quizSection.querySelector('.block-card').classList.add('fade-in', 'visible');
        }, 100);
        unlockQuizBtn.style.display = 'none';
        loadQuestion();
    });

    // --- Quiz Logic ---
    let currentQuestionIndex = 0;
    let score = 0;

    const questionText = document.getElementById('question-text');
    const answersContainer = document.getElementById('answers-container');
    const feedbackDiv = document.getElementById('quiz-feedback');
    const currentScoreEl = document.getElementById('current-score');
    const totalQuestionsEl = document.getElementById('total-questions');

    totalQuestionsEl.innerText = quizData.length;

    function loadQuestion() {
        feedbackDiv.classList.add('hidden');
        answersContainer.innerHTML = '';

        const currentQ = quizData[currentQuestionIndex];
        questionText.innerText = currentQ.question;

        currentQ.answers.forEach((answer, index) => {
            const btn = document.createElement('button');
            btn.className = 'answer-btn';
            btn.innerText = answer;
            btn.onclick = () => handleAnswer(index);
            answersContainer.appendChild(btn);
        });
    }

    function handleAnswer(selectedIndex) {
        const currentQ = quizData[currentQuestionIndex];
        const buttons = answersContainer.querySelectorAll('.answer-btn');

        buttons.forEach(btn => btn.disabled = true);

        const isCorrect = selectedIndex === currentQ.correctIndex;

        if (isCorrect) {
            buttons[selectedIndex].classList.add('correct');
            feedbackDiv.innerText = currentQ.correctMsg;
            feedbackDiv.className = 'quiz-feedback correct';
            score++;
            currentScoreEl.innerText = score;
            fireConfetti();
        } else {
            buttons[selectedIndex].classList.add('incorrect');
            buttons[currentQ.correctIndex].classList.add('correct');
            feedbackDiv.innerText = currentQ.incorrectMsg;
            feedbackDiv.className = 'quiz-feedback incorrect';
        }

        feedbackDiv.classList.remove('hidden');

        setTimeout(() => {
            currentQuestionIndex++;
            if (currentQuestionIndex < quizData.length) {
                loadQuestion();
            } else {
                finishQuiz();
            }
        }, 2000);
    }

    function finishQuiz() {
        answersContainer.innerHTML = '';
        questionText.innerText = `Quiz Complete! You got ${score} out of ${quizData.length} right.`;
        feedbackDiv.classList.add('hidden');

        const revealBtn = document.createElement('button');
        revealBtn.className = 'primary-btn';
        revealBtn.innerText = 'See Your Surprise! 🎁';
        revealBtn.style.marginTop = '2rem';
        revealBtn.onclick = () => {
            surpriseSection.classList.remove('hidden');
            surpriseSection.scrollIntoView({ behavior: 'smooth' });

            startContinuousConfetti();
        };
        answersContainer.appendChild(revealBtn);
    }

    // --- Confetti Effects using canvas-confetti ---
    function fireConfetti() {
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#ff9a9e', '#fecfef', '#fad0c4']
            });
        }
    }

    function startContinuousConfetti() {
        if (typeof confetti !== 'function') return;

        var duration = 15 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        var interval = setInterval(function () {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, {
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
                colors: ['#ff9a9e', '#fecfef', '#fad0c4']
            }));
            confetti(Object.assign({}, defaults, {
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
                colors: ['#a8e6cf', '#ffb7b2', '#ff9a9e']
            }));
        }, 250);
    }
});
