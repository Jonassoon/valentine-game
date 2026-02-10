document.addEventListener("DOMContentLoaded", SpawnHearts);

function SpawnHearts() {
    const Hearts = Number(sessionStorage.getItem("HeartCount")) || 0;
    
    for (let i = 0; i < Hearts; i++) {
        const Heart = document.createElement("div");
        Heart.classList.add("heart");
        Heart.textContent = "🩷";

        Heart.style.left = Math.random() * (window.innerWidth - 50) + "px";
        Heart.style.top = Math.random() * (window.innerHeight - 50) + "px";

        Heart.addEventListener("click", () => {
            Heart.classList.add("pop");
            setTimeout(() => Heart.remove(), 300);
            CheckGameState();
        });
        document.body.appendChild(Heart);
    }
}

function CheckGameState() {
    const RemainingHearts = document.querySelectorAll(".heart");

    if (RemainingHearts.length === 1) {
        window.location.href = "question.html";
    }
}

