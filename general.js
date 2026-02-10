function AlertBox() {
    alert("HEY! Are you serious?! That was the wrong button :(\nTry again!");
}

function RollDice() {
    const RollButton = document.getElementById("btn_roll");
    const ContinueButton = document.getElementById("btn_continue");
    const Result = Math.floor(Math.random() * 10) + 5;
    const TextElement = document.getElementById("result");

    RollButton.style.visibility = "hidden";
    TextElement.hidden = false;
    TextElement.innerHTML = "The <strong>DICE OF LOVE</strong> decided on <strong>" + Result + "</strong>";
    ContinueButton.style.visibility = "visible";
    sessionStorage.setItem("HeartCount", Result);
}