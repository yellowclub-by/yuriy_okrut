// ===============================
// Основные элементы
// ===============================

const playButton = document.getElementById("playButton");
const playIcon = document.getElementById("playIcon");
const officeSound = document.getElementById("officeSound");
const timerText = document.getElementById("time");

const soundButtons = document.querySelectorAll(".sound-btn");
const historyList = document.getElementById("historyList");

// ===============================
// Переменные
// ===============================

let officePlaying = false;

let seconds = 0;

let interval = null;

let timerRunning = false;

const sounds = {};

// ===============================
// Таймер
// ===============================

function updateTimer() {

    seconds++;

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    timerText.textContent =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(secs).padStart(2, "0");

}

function startTimer() {

    if (!timerRunning) {

        interval = setInterval(updateTimer, 1000);

        timerRunning = true;

    }

}

function stopTimer() {

    clearInterval(interval);

    interval = null;

    timerRunning = false;

    seconds = 0;

    timerText.textContent = "00:00:00";

}

// ===============================
// Загружаем все звуки
// ===============================

soundButtons.forEach(button => {

    const file = button.dataset.sound;

    const audio = new Audio("sounds/" + file);

    audio.loop = true;

    sounds[file] = audio;

});

// ===============================
// Главная кнопка
// ===============================

playButton.addEventListener("click", () => {

    if (!officePlaying) {

        officePlaying = true;

        officeSound.play();

        playIcon.className = "fa-solid fa-pause";

        playButton.style.boxShadow =
            "0 0 70px rgba(255,255,255,.45)";

        startTimer();

        // Запускаем выбранные звуки

        soundButtons.forEach(button => {

            if (button.classList.contains("active")) {

                const file = button.dataset.sound;

                sounds[file].play();

            }

        });

    } else {

        officePlaying = false;

        officeSound.pause();
        officeSound.currentTime = 0;

        playIcon.className = "fa-solid fa-play";

        playButton.style.boxShadow =
            "0 0 40px rgba(255,255,255,.15)";

        for (let file in sounds) {

            sounds[file].pause();

            sounds[file].currentTime = 0;

        }

        saveSession();

        stopTimer();

    }

});
// ===============================
// Второстепенные кнопки
// ===============================

soundButtons.forEach(button => {

    button.addEventListener("click", () => {

        const file = button.dataset.sound;
        const audio = sounds[file];

        // Если кнопка уже выбрана
        if (button.classList.contains("active")) {

            button.classList.remove("active");

            // Если сейчас воспроизводится офисный шум —
            // сразу выключаем этот звук
            if (officePlaying) {

                audio.pause();
                audio.currentTime = 0;

            }

        } else {

            // Выбираем кнопку
            button.classList.add("active");

            // Если главный звук уже включен —
            // сразу запускаем выбранный звук
            if (officePlaying) {

                audio.play();

            }

        }

    });

});
// ===============================
// История работы
// ===============================

function saveSession() {

    if (seconds <= 0) return;

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    const li = document.createElement("li");

    const now = new Date();

    li.textContent =
        `${now.toLocaleDateString()} ${now.toLocaleTimeString()} — ${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

    if (
        historyList.children.length === 1 &&
        historyList.children[0].textContent === "История пока пуста"
    ) {
        historyList.innerHTML = "";
    }

    historyList.prepend(li);

    // Оставляем только последние 20 записей
    while (historyList.children.length > 20) {
        historyList.removeChild(historyList.lastChild);
    }

}

// ===============================
// Остановить всё
// ===============================

function stopAllSounds() {

    officePlaying = false;

    officeSound.pause();
    officeSound.currentTime = 0;

    for (let file in sounds) {

        sounds[file].pause();
        sounds[file].currentTime = 0;

    }

    playIcon.className = "fa-solid fa-play";

    playButton.style.boxShadow =
        "0 0 40px rgba(255,255,255,.15)";

    saveSession();

    stopTimer();

}

// ===============================
// ESC
// ===============================

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        stopAllSounds();

    }

});

// ===============================
// Кнопка "Что такое офисный шум?"
// ===============================

const infoButton = document.getElementById("infoButton");

infoButton.addEventListener("click", () => {

    const infoButton = document.getElementById("infoButton");
const infoModal = document.getElementById("infoModal");
const closeModal = document.getElementById("closeModal");

infoButton.addEventListener("click", () => {
    infoModal.classList.remove("hidden");
});

closeModal.addEventListener("click", () => {
    infoModal.classList.add("hidden");
});

// закрытие по клику вне окна
infoModal.addEventListener("click", (e) => {
    if (e.target === infoModal) {
        infoModal.classList.add("hidden");
    }
});

});