
function openLetter() {
    const envelope = document.getElementById("envelope");
    const hint = document.getElementById("hint");

    envelope.classList.toggle("open");

    if (envelope.classList.contains("open")) {
        hint.innerText = "A letter written just for you 💗";
    } else {
        hint.innerText = "Click the envelope 💌";
    }
}

function showLove() {
    alert(
        "You are my favorite person, " +
        "my sweetest thought, and my most beautiful feeling. " +
        "I love you! ❤️🌹"
    );
}
