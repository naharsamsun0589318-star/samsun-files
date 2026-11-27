

// ======================================
// MAIN APPLICATION
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    // Generate first array
    generateArray();


    // ==================================
    // GENERATE BUTTON
    // ==================================

    document
        .getElementById("generateBtn")
        .addEventListener("click", () => {

            stopAnimation();

            generateArray();

        });


    // ==================================
    // START BUTTON
    // ==================================

    document
        .getElementById("startBtn")
        .addEventListener("click", () => {

            startVisualization();

        });


    // ==================================
    // PAUSE BUTTON
    // ==================================

    document
        .getElementById("pauseBtn")
        .addEventListener("click", () => {

            pauseVisualization();

        });


    // ==================================
    // RESET BUTTON
    // ==================================

    document
        .getElementById("resetBtn")
        .addEventListener("click", () => {

            resetVisualization();

        });

    document
        .getElementById("compareBtn")
        .addEventListener("click", () => {

            startComparison();

        });

    document
        .getElementById("pauseCompareBtn")
        .addEventListener("click", () => {

            pauseComparison();

        });


    // ==================================
    // ARRAY SIZE SLIDER
    // ==================================

    document
        .getElementById("arraySize")
        .addEventListener("input", (event) => {

            document.getElementById("sizeLabel").textContent =
                event.target.value;

            stopAnimation();

            generateArray();

        });


    // ==================================
    // ALGORITHM SELECTION
    // ==================================

    document
        .getElementById("algorithm")
        .addEventListener("change", (event) => {

            document.getElementById("visualTitle").textContent =
                algorithmNames[event.target.value];

        });


    // ==================================
    // CUSTOM ARRAY INPUT
    // ==================================

    document
        .getElementById("customBtn")
        .addEventListener("click", () => {

            const raw =
                document.getElementById("customArray").value.trim();

            const items = raw
                .split(",")
                .map(item => item.trim());

            const parsed = items.map(Number);

            if (
                !raw ||
                items.some(item => item === "") ||
                parsed.some(value => !Number.isFinite(value)) ||
                parsed.length < 2 ||
                parsed.length > 100
            ) {

                document.getElementById("status").textContent =

                    "Enter 2 to 100 valid numbers separated by commas. Example: 8, 3, 12, 5.";

                return;

            }

            stopAnimation();
            stopComparison();

            originalArray = parsed;

            document.getElementById("arraySize").value =
                parsed.length;

            document.getElementById("sizeLabel").textContent =
                parsed.length;

            renderBars(originalArray);

            resetStatistics();

            document.getElementById("time").textContent =
                "0.00 ms";

            document.getElementById("status").textContent =
                "Your custom array is ready.";

            resetComparison();

        });


    // ==================================
    // PERFORMANCE BENCHMARK BUTTON
    // ==================================

    document
        .getElementById("benchmarkBtn")
        .addEventListener("click", () => {

            runBenchmarks();

        });


    // ==================================
    // DARK / LIGHT THEME
    // ==================================

    document
        .getElementById("themeBtn")
        .addEventListener("click", () => {

            document.body.classList.toggle("light");

            const isLight =
                document.body.classList.contains("light");

            document.getElementById("themeBtn").textContent =

                isLight ? "☾ Dark" : "☀ Theme";

        });

    // Chart is optional; initialize after the sorting controls are ready.
    initializeChart();

});
