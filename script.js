let startTime;
let elapsedTime = 0;
let interval;
let running = false;

const minDisplay = document.getElementById("minutes");
const secDisplay = document.getElementById("seconds");
const msDisplay = document.getElementById("milliseconds");

const lapList = document.getElementById("lapList");

function updateTime() {

    const currentTime = Date.now() - startTime + elapsedTime;

    const minutes = Math.floor(currentTime / 60000);
    const seconds = Math.floor((currentTime % 60000) / 1000);
    const milliseconds = Math.floor((currentTime % 1000) / 10);

    minDisplay.textContent =
        String(minutes).padStart(2, "0");

    secDisplay.textContent =
        String(seconds).padStart(2, "0");

    msDisplay.textContent =
        String(milliseconds).padStart(2, "0");
}

document.getElementById("start").onclick = () => {

    if(running) return;

    running = true;

    startTime = Date.now();

    interval = setInterval(updateTime,10);
};

document.getElementById("stop").onclick = () => {

    if(!running) return;

    running = false;

    clearInterval(interval);

    elapsedTime += Date.now() - startTime;
};

document.getElementById("reset").onclick = () => {

    running = false;

    clearInterval(interval);

    elapsedTime = 0;

    minDisplay.textContent = "00";
    secDisplay.textContent = "00";
    msDisplay.textContent = "00";

    lapList.innerHTML =
        "<li>No laps recorded yet</li>";
};

document.getElementById("lap").onclick = () => {

    const lapTime =
        `${minDisplay.textContent}:${secDisplay.textContent}.${msDisplay.textContent}`;

    if(lapList.innerHTML.includes("No laps")){
        lapList.innerHTML = "";
    }

    const li = document.createElement("li");

    li.textContent =
        `Lap ${lapList.children.length + 1} - ${lapTime}`;

    lapList.prepend(li);
};