
// =====================
// GLOBAL VARIABLES
// =====================
let array = [];
let steps = [];
let currentStep = 0;
let speed = 500;
let currentAlgo = "bubble";

// =====================
// GENERATE ARRAY
// =====================
function generateArray() {
    array = [];
    for (let i = 0; i < 8; i++) {
        array.push(Math.floor(Math.random() * 100) + 1);
    }

    steps = [];
    currentStep = 0;

    drawBars({ array: array, active: [], type: "" });

    document.getElementById("explanation").innerHTML = "🎲 New array generated!";
}

// =====================
// DRAW BARS
// =====================
function drawBars(step) {
    let container = document.getElementById("bars");
    container.innerHTML = "";

    step.array.forEach((value, index) => {
        let bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = value * 3 + "px";
        bar.style.background = "#38bdf8";

        if (step.active && step.active.includes(index)) {
            if (step.type === "compare") bar.style.background = "yellow";
            if (step.type === "swap") bar.style.background = "red";
            if (step.type === "noswap") bar.style.background = "#3b82f6";
            if (step.type === "shift") bar.style.background = "orange";
            if (step.type === "insert") bar.style.background = "purple";
            if (step.type === "select") bar.style.background = "#facc15";
        }

        if (step.type === "sorted") bar.style.background = "green";

        let label = document.createElement("span");
        label.innerText = value;
        bar.appendChild(label);

        container.appendChild(bar);
    });

    let explanation = document.getElementById("explanation");

    if (step.type === "compare") {
        let [a, b] = step.values;
        explanation.innerHTML = `🔍 Comparing ${a} and ${b}`;
    }
    if (step.type === "swap") {
        let [a, b] = step.values;
        explanation.innerHTML = `🔄 ${a} > ${b} → Swapping`;
    }
    if (step.type === "noswap") {
        let [a, b] = step.values;
        explanation.innerHTML = `✅ ${a} ≤ ${b} → No swap`;
    }
    if (step.type === "select") {
        explanation.innerHTML = `📌 Selecting ${step.values[0]} as key/min`;
    }
    if (step.type === "shift") {
        let [a, b] = step.values;
        explanation.innerHTML = `➡️ ${a} > ${b} → Shifting`;
    }
    if (step.type === "insert") {
        explanation.innerHTML = `✅ Inserted ${step.values[0]} at correct position`;
    }
    if (step.type === "sorted") {
        explanation.innerHTML = `🟢 Element is now in correct position`;
    }

    document.getElementById("stepCount").innerHTML =
        `Step: ${currentStep} / ${steps.length}`;
}

// =====================
// BUBBLE SORT
// =====================
function bubbleSteps(arr) {
    let temp = [...arr];
    steps = [];

    for (let i = 0; i < temp.length; i++) {
        for (let j = 0; j < temp.length - i - 1; j++) {

            let a = temp[j], b = temp[j + 1];

            steps.push({ array: [...temp], active: [j, j + 1], type: "compare", values: [a, b] });

            if (a > b) {
                [temp[j], temp[j + 1]] = [temp[j + 1], temp[j]];
                steps.push({ array: [...temp], active: [j, j + 1], type: "swap", values: [a, b] });
            } else {
                steps.push({ array: [...temp], active: [j, j + 1], type: "noswap", values: [a, b] });
            }
        }

        steps.push({ array: [...temp], active: [temp.length - i - 1], type: "sorted" });
    }
}

// =====================
// SELECTION SORT
// =====================
function selectionSteps(arr) {
    let temp = [...arr];
    steps = [];

    for (let i = 0; i < temp.length; i++) {
        let min = i;

        steps.push({ array: [...temp], active: [i], type: "select", values: [temp[i]] });

        for (let j = i + 1; j < temp.length; j++) {

            steps.push({ array: [...temp], active: [j, min], type: "compare", values: [temp[j], temp[min]] });

            if (temp[j] < temp[min]) {
                min = j;
                steps.push({ array: [...temp], active: [min], type: "select", values: [temp[min]] });
            }
        }

        [temp[i], temp[min]] = [temp[min], temp[i]];

        steps.push({ array: [...temp], active: [i, min], type: "swap", values: [temp[i], temp[min]] });
    }
}

// =====================
// INSERTION SORT
// =====================
function insertionSteps(arr) {
    let temp = [...arr];
    steps = [];

    for (let i = 1; i < temp.length; i++) {
        let key = temp[i];
        let j = i - 1;

        steps.push({ array: [...temp], active: [i], type: "select", values: [key] });

        while (j >= 0 && temp[j] > key) {

            steps.push({ array: [...temp], active: [j, j + 1], type: "compare", values: [temp[j], key] });

            temp[j + 1] = temp[j];

            steps.push({ array: [...temp], active: [j, j + 1], type: "shift", values: [temp[j], key] });

            j--;
        }

        temp[j + 1] = key;

        steps.push({ array: [...temp], active: [j + 1], type: "insert", values: [key] });
    }
}

// =====================
// SET ALGORITHM
// =====================
function setAlgorithm(algo) {
    currentAlgo = algo;
    currentStep = 0;

    if (algo === "bubble") bubbleSteps(array);
    if (algo === "selection") selectionSteps(array);
    if (algo === "insertion") insertionSteps(array);

    drawBars(steps[0]);
}

// =====================
// CONTROLS
// =====================
function nextStep() {
    if (currentStep < steps.length - 1) {
        currentStep++;
        drawBars(steps[currentStep]);
    }
}

function prevStep() {
    if (currentStep > 0) {
        currentStep--;
        drawBars(steps[currentStep]);
    }
}

function autoPlay() {
    if (currentStep >= steps.length - 1) return;
    nextStep();
    setTimeout(autoPlay, speed);
}

function changeSpeed(val) {
    speed = val;
}

// =====================
// INITIAL LOAD
// =====================
generateArray();

