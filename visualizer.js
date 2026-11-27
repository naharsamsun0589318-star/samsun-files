
// ======================================
// VISUALIZER VARIABLES
// ======================================

let originalArray = [];

let currentSteps = [];

let stepIndex = 0;

let isRunning = false;

let isPaused = false;

let runStartedAt = 0;

let timerHandle = null;

let comparisonRuns = [];

let comparisonPaused = false;


const barsElement =
    document.getElementById("bars");

const statusElement =
    document.getElementById("status");


// ======================================
// DRAW SORTING BARS
// ======================================

function renderBars(values, active = [], sorted = [], target = barsElement) {

    target.innerHTML = "";

    const max = Math.max(...values, 1);

    values.forEach((value, index) => {

        const bar = document.createElement("div");

        bar.className = "bar";

        if (active.includes(index)) {
            bar.classList.add("active");
        }

        if (sorted.includes(index)) {
            bar.classList.add("sorted");
        }

        bar.style.height =
            `${Math.max(3, value / max * 100)}%`;

        bar.title = `Index ${index}: ${value}`;

        target.appendChild(bar);

    });
}


// ======================================
// SHOW CURRENT STEP
// ======================================

function showStep(step) {

    renderBars(
        step.array,
        step.active,
        step.sorted
    );

    updateStatistics(step);

}


// ======================================
// GENERATE RANDOM ARRAY
// ======================================

function generateArray() {

    stopComparison();

    const size = Number(
        document.getElementById("arraySize").value
    );

    originalArray = Array.from(
        { length: size },
        () => Math.floor(Math.random() * 95) + 5
    );

    renderBars(originalArray);

    resetStatistics();

    document.getElementById("time").textContent =
        "0.00 ms";

    statusElement.textContent =
        "New random array generated.";

    resetComparison();

}


// ======================================
// STOP ANIMATION
// ======================================

function stopAnimation() {

    if (timerHandle) {
        clearTimeout(timerHandle);
    }

    timerHandle = null;

    isRunning = false;

    isPaused = false;

}


// ======================================
// ANIMATION ENGINE
// ======================================

function animateNextStep() {

    if (!isRunning || isPaused) return;

    if (stepIndex >= currentSteps.length) {

        stopAnimation();

        const elapsed =
            performance.now() - runStartedAt;

        document.getElementById("time").textContent =
            `${elapsed.toFixed(2)} ms`;

        statusElement.textContent =
            "Sorting completed successfully.";

        return;
    }

    showStep(currentSteps[stepIndex]);

    stepIndex++;

    const delay = Number(
        document.getElementById("speed").value
    );

    timerHandle = setTimeout(
        animateNextStep,
        delay
    );

}


// ======================================
// START / RESUME SORTING
// ======================================

function startVisualization() {

    // Resume if paused
    if (isRunning && isPaused) {

        isPaused = false;

        statusElement.textContent =
            "Animation resumed.";

        animateNextStep();

        return;
    }

    if (isRunning) return;

    stopComparison();
    document.getElementById("visualPanel").hidden = false;

    const key =
        document.getElementById("algorithm").value;

    currentSteps = algorithmBuilders[key](originalArray);

    stepIndex = 0;

    isRunning = true;

    isPaused = false;

    runStartedAt = performance.now();

    document.getElementById("visualTitle").textContent =
        algorithmNames[key];

    resetStatistics();

    document.getElementById("time").textContent =
        "Running...";

    statusElement.textContent =
        `${algorithmNames[key]} is running...`;

    animateNextStep();

}


// ======================================
// PAUSE SORTING
// ======================================

function pauseVisualization() {

    if (!isRunning || isPaused) return;

    isPaused = true;

    if (timerHandle) {
        clearTimeout(timerHandle);
    }

    statusElement.textContent =
        "Animation paused. Press Start Sorting to resume.";

}


// ======================================
// RESET VISUALIZATION
// ======================================

function resetVisualization() {

    stopAnimation();

    stepIndex = 0;

    renderBars(originalArray);

    resetStatistics();

    document.getElementById("time").textContent =
        "0.00 ms";

    statusElement.textContent =
        "Visualization reset.";

    resetComparison();

}


// ======================================
// SIDE-BY-SIDE BUBBLE / MERGE COMPARISON
// ======================================

function resetComparison() {

    stopComparison();
    document.getElementById("visualPanel").hidden = false;

    renderBars(originalArray, [], [], document.getElementById("bubbleBars"));
    renderBars(originalArray, [], [], document.getElementById("mergeBars"));

    for (const key of ["bubble", "merge"]) {
        document.getElementById(`${key}Comparisons`).textContent = "0";
        document.getElementById(`${key}Swaps`).textContent = "0";
        document.getElementById(`${key}Time`).textContent = "0.00 ms";
    }

    document.getElementById("compareStatus").textContent =
        "Both algorithms will sort the same array when you start comparison.";

}


function stopComparison() {

    for (const run of comparisonRuns) {
        if (run.timer) {
            clearTimeout(run.timer);
        }
    }

    comparisonRuns = [];
    comparisonPaused = false;

}


function startComparison() {

    if (comparisonPaused) {
        comparisonPaused = false;
        document.getElementById("compareStatus").textContent =
            "Comparison resumed.";
        comparisonRuns.forEach(animateComparisonRun);
        return;
    }

    stopAnimation();
    stopComparison();
    document.getElementById("visualPanel").hidden = true;

    comparisonRuns = ["bubble", "merge"].map(key => ({
        key,
        steps: algorithmBuilders[key](originalArray),
        index: 0,
        startedAt: performance.now(),
        timer: null,
        done: false
    }));

    document.getElementById("time").textContent = "0.00 ms";
    statusElement.textContent = "Side-by-side comparison is running.";
    document.getElementById("compareStatus").textContent =
        "Bubble Sort and Merge Sort are sorting the same array.";

    resetStatistics();
    renderBars(originalArray);
    comparisonRuns.forEach(animateComparisonRun);

}


function animateComparisonRun(run) {

    if (comparisonPaused || run.done) return;

    if (run.index >= run.steps.length) {
        run.done = true;
        document.getElementById(`${run.key}Time`).textContent =
            `${(performance.now() - run.startedAt).toFixed(2)} ms`;

        if (comparisonRuns.every(item => item.done)) {
            document.getElementById("compareStatus").textContent =
                "Both sorting algorithms completed successfully.";
            statusElement.textContent =
                "Side-by-side comparison completed.";
        }

        return;
    }

    const step = run.steps[run.index];

    renderBars(
        step.array,
        step.active,
        step.sorted,
        document.getElementById(`${run.key}Bars`)
    );

    document.getElementById(`${run.key}Comparisons`).textContent =
        step.comparisons.toLocaleString();
    document.getElementById(`${run.key}Swaps`).textContent =
        step.swaps.toLocaleString();

    run.index++;

    run.timer = setTimeout(
        () => animateComparisonRun(run),
        Number(document.getElementById("speed").value)
    );

}


function pauseComparison() {

    if (
        !comparisonRuns.length ||
        comparisonPaused ||
        comparisonRuns.every(run => run.done)
    ) return;

    comparisonPaused = true;

    for (const run of comparisonRuns) {
        if (run.timer) {
            clearTimeout(run.timer);
            run.timer = null;
        }
    }

    document.getElementById("compareStatus").textContent =
        "Comparison paused. Press Compare Bubble & Merge to resume.";
    statusElement.textContent = "Side-by-side comparison paused.";

}
