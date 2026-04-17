let array = [], steps = [], currentStep = 0, speed = 500, order = "asc";

// ===== ARRAY =====
function generateArray() {
    array = Array.from({ length: 8 }, () => Math.floor(Math.random() * 100) + 1);
    steps = [];
    currentStep = 0;
    drawBars({ array, active: [], type: "" });
}

// ===== ORDER =====
function setOrder(type) {
    order = type;
    document.getElementById("explanation").innerText =
        type === "asc" ? "Ascending Order ⬆" : "Descending Order ⬇";
}

// ===== DRAW =====
function drawBars(step) {
    let c = document.getElementById("bars");
    c.innerHTML = "";

    step.array.forEach((v, i) => {
        let bar = document.createElement("div");
        bar.className = "bar";
        bar.style.height = v * 3 + "px";
        bar.style.background = "#38bdf8";

        if (step.active?.includes(i)) {
            if (step.type === "compare") bar.style.background = "yellow";
            if (step.type === "swap") bar.style.background = "red";
            if (step.type === "shift") bar.style.background = "orange";
        }

        let label = document.createElement("span");
        label.innerText = v;
        label.className = "bar-label";
        bar.appendChild(label);

        c.appendChild(bar);
    });

    explain(step);
    document.getElementById("stepCount").innerText = `Step ${currentStep}/${steps.length}`;
}

// ===== EXPLAIN =====
function explain(s) {
    let e = document.getElementById("explanation");
    if (!s.values) return;

    let [a, b] = s.values;

    if (s.type === "compare") e.innerText = `Comparing ${a} & ${b}`;
    if (s.type === "swap") e.innerText = `Swapping ${a} & ${b}`;
    if (s.type === "shift") e.innerText = `Shifting ${a}`;
}

// ===== INFO =====
function updateAlgoInfo(algo) {
    let el = document.getElementById("algoInfo");

    if (algo === "bubble") {
        el.innerHTML = `
        <h3>🟢 Bubble Sort</h3>
        <p><b>Idea:</b> Swap adjacent elements</p>
        <p><b>Time:</b> Best O(n), Worst O(n²)</p>
        <p><b>Space:</b> O(1)</p>
        <p><b>Iterations:</b> n - 1 passes</p>
        <p><b>Use:</b> Small datasets</p>
        <p><b>Interview:</b> Easy but inefficient</p>
        `;
    }

    if (algo === "selection") {
        el.innerHTML = `
        <h3>🟡 Selection Sort</h3>
        <p><b>Idea:</b> Find minimum and place</p>
        <p><b>Time:</b> O(n²) always</p>
        <p><b>Space:</b> O(1)</p>
        <p><b>Iterations:</b> n selections</p>
        <p><b>Use:</b> Memory limited systems</p>
        <p><b>Interview:</b> Less swaps</p>
        `;
    }

    if (algo === "insertion") {
        el.innerHTML = `
        <h3>🔵 Insertion Sort</h3>
        <p><b>Idea:</b> Insert into sorted part</p>
        <p><b>Time:</b> Best O(n), Worst O(n²)</p>
        <p><b>Space:</b> O(1)</p>
        <p><b>Iterations:</b> depends on shifts</p>
        <p><b>Use:</b> Nearly sorted arrays</p>
        <p><b>Interview:</b> Very important</p>
        `;
    }

}

// ===== SORTS =====

function bubbleSteps(arr) {
    let t = [...arr];
    steps = [];

    for (let i = 0; i < t.length; i++) {
        for (let j = 0; j < t.length - i - 1; j++) {

            let a = t[j], b = t[j + 1];

            steps.push({
                array: [...t],
                active: [j, j + 1],
                type: "compare",
                values: [a, b]
            });

            if (
                (order === "asc" && a > b) ||
                (order === "desc" && a < b)
            ) {
                [t[j], t[j + 1]] = [t[j + 1], t[j]];

                steps.push({
                    array: [...t],
                    active: [j, j + 1],
                    type: "swap",
                    values: [a, b] // IMPORTANT: old values
                });
            }
        }
    }
}

function selectionSteps(arr) {
    let t = [...arr];
    steps = [];

    for (let i = 0; i < t.length; i++) {
        let m = i;

        for (let j = i + 1; j < t.length; j++) {

            let a = t[j], b = t[m];

            steps.push({
                array: [...t],
                active: [j, m],
                type: "compare",
                values: [a, b]
            });

            if (
                (order === "asc" && a < b) ||
                (order === "desc" && a > b)
            ) {
                m = j;
            }
        }

        let a = t[i], b = t[m];

        [t[i], t[m]] = [t[m], t[i]];

        steps.push({
            array: [...t],
            active: [i, m],
            type: "swap",
            values: [a, b]
        });
    }
}


function insertionSteps(arr) {
    let t = [...arr];
    steps = [];

    for (let i = 1; i < t.length; i++) {
        let key = t[i];
        let j = i - 1;

        steps.push({
            array: [...t],
            active: [i],
            type: "compare",
            values: [key]
        });

        while (
            j >= 0 &&
            (
                (order === "asc" && t[j] > key) ||
                (order === "desc" && t[j] < key)
            )
        ) {
            steps.push({
                array: [...t],
                active: [j, j + 1],
                type: "compare",
                values: [t[j], key]
            });

            t[j + 1] = t[j];

            steps.push({
                array: [...t],
                active: [j, j + 1],
                type: "shift",
                values: [t[j], key]
            });

            j--;
        }

        t[j + 1] = key;
    }
}



// ===== CONTROLS =====
function setAlgorithm(a) {
    currentStep = 0;

    if (a === "bubble") bubbleSteps(array);
    if (a === "selection") selectionSteps(array);
    if (a === "insertion") insertionSteps(array);

    updateAlgoInfo(a);
    drawBars(steps[0]);
}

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
    if (currentStep < steps.length - 1) {
        nextStep();
        setTimeout(autoPlay, speed);
    }
}

// ===== INIT =====
generateArray();