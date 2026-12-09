// =====================================
// 1. WEBSITE PASSWORD
// =====================================

// Yahan apna password change kar sakte ho
const SECRET_PASSWORD = "10122026";


// =====================================
// 2. PASSWORD CHECK
// =====================================

const passwordForm = document.getElementById("passwordForm");
const passwordInput = document.getElementById("passwordInput");
const passwordMessage = document.getElementById("passwordMessage");

passwordForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const enteredPassword = passwordInput.value.trim();

    if (enteredPassword === SECRET_PASSWORD) {
        document.getElementById("passwordSection").classList.remove("active");

        document.getElementById("welcomeSection").classList.add("active");

        passwordMessage.textContent = "";
        passwordInput.value = "";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } else {
        passwordMessage.textContent = "Oops! Wrong password, my love. Try again ❤️";

        passwordInput.value = "";
        passwordInput.focus();
    }
});


// =====================================
// 3. STEP LOCK SYSTEM
// =====================================

// Kisi page ka Next button unlock karna
function unlockNext(sectionId) {

    const section = document.getElementById(sectionId);
    const nextButton = section.querySelector(".next-btn");

    if (nextButton) {
        nextButton.style.display = "block";
    }
}


// Har page ka Next button shuru mein hide rahega
document.querySelectorAll(".section").forEach(function (section) {

    const nextButton = section.querySelector(".next-btn");

    if (!nextButton) return;

    nextButton.style.display = "none";

    // Special pages ke liye alag completion condition
    if (
        section.id === "loveQuestionSection" ||
        section.id === "letterSection"
    ) {
        return;
    }

    // Baaki pages ke liye completion button
    const completeBtn = document.createElement("button");

    completeBtn.className = "step-complete-btn";

    const messages = {
        welcomeSection: "I'm Ready ❤️",
        memoriesSection: "I've Seen Our Memories 📸",
        sorrySection: "I Read Your Message 💗",
        reasonsSection: "I've Read Everything ❤️"
    };

    completeBtn.textContent =
        messages[section.id] || "Complete This Step ❤️";

    nextButton.parentNode.insertBefore(
        completeBtn,
        nextButton
    );

    completeBtn.addEventListener("click", function () {

        completeBtn.style.display = "none";

        unlockNext(section.id);

    });

});


// NEXT BUTTON NAVIGATION
document.querySelectorAll(".next-btn").forEach(function (button) {

    button.addEventListener("click", function () {

        const nextSectionId = button.getAttribute("data-next");

        const currentSection = button.closest(".section");
        const nextSection = document.getElementById(nextSectionId);

        if (
            button.style.display === "none" ||
            !currentSection ||
            !nextSection
        ) {
            return;
        }

        currentSection.classList.remove("active");

        nextSection.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});

// =====================================
// 4. LOVE LETTER OPENING
// =====================================

const openLetterBtn = document.getElementById("openLetterBtn");
const loveLetter = document.getElementById("loveLetter");

openLetterBtn.addEventListener("click", function () {

    loveLetter.classList.remove("hidden");

    openLetterBtn.textContent = "I Love You So Much ❤️";

    openLetterBtn.disabled = true;
    unlockNext("letterSection");
});


// =====================================
// 5. FLOATING HEART ANIMATION
// =====================================

const heartsContainer = document.getElementById("heartsContainer");

const heartEmojis = ["❤️", "💕", "💗", "💖", "💘"];

function createHeart() {

    const heart = document.createElement("span");

    heart.classList.add("floating-heart");

    heart.textContent =
        heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 15 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 4 + 4 + "s";

    heartsContainer.appendChild(heart);

    setTimeout(function () {
        heart.remove();
    }, 8000);
}

// Har 500 milliseconds mein ek heart
setInterval(createHeart, 500);

// =====================================
// 6. I LOVE YOU INTERACTION
// =====================================

const loveYesBtn = document.getElementById("loveYesBtn");
const loveNoBtn = document.getElementById("loveNoBtn");
const loveResponse = document.getElementById("loveResponse");


// YES BUTTON
loveYesBtn.addEventListener("click", function () {

    loveResponse.innerHTML =
        "Thank You, Jana! ❤️😘<br>You are my whole world! 🥰";

    loveYesBtn.textContent = "I Love You Forever ❤️";

    loveNoBtn.style.display = "none";
    unlockNext("loveQuestionSection");

});


// NO BUTTON BHAGEGA 😂

function moveNoButton() {

    const container = document.querySelector(".love-options");

    const maxX = container.clientWidth - loveNoBtn.offsetWidth;
    const maxY = container.clientHeight - loveNoBtn.offsetHeight;

    const randomX = Math.max(0, Math.random() * maxX);
    const randomY = Math.max(0, Math.random() * maxY);

    loveNoBtn.style.left = randomX + "px";
    loveNoBtn.style.top = randomY + "px";
    loveNoBtn.style.transform = "none";
}


// Mouse hover karte hi button bhaagega
loveNoBtn.addEventListener("mouseenter", moveNoButton);

// Mobile par touch karne ki koshish karegi toh bhi bhaagega
loveNoBtn.addEventListener("touchstart", function (event) {
    event.preventDefault();
    moveNoButton();
});