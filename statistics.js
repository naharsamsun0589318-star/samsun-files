
// ======================================
// LIVE STATISTICS
// ======================================

function updateStatistics(step) {

    document.getElementById("comparisons").textContent =
        step.comparisons.toLocaleString();

    document.getElementById("swaps").textContent =
        step.swaps.toLocaleString();

    document.getElementById("accesses").textContent =
        step.accesses.toLocaleString();

}


// ======================================
// RESET STATISTICS
// ======================================

function resetStatistics() {

    document.getElementById("comparisons").textContent = "0";

    document.getElementById("swaps").textContent = "0";

    document.getElementById("accesses").textContent = "0";

}


// ======================================
// PERFORMANCE CHART
// ======================================

let performanceChart = null;


function initializeChart() {

    const ctx =
        document.getElementById("performanceChart");

    if (typeof Chart === "undefined") {
        document.getElementById("benchmarkBtn").disabled = true;
        document.getElementById("benchmarkStatus").textContent =
            "Benchmarks are unavailable because Chart.js could not be loaded. Connect to the internet and reload to enable them.";
        return;
    }

    performanceChart = new Chart(ctx, {

        type: "bar",

        data: {

            labels: [
                "Bubble Sort",
                "Merge Sort",
                "Quick Sort",
                "Insertion Sort"
            ],

            datasets: [{

                label: "Execution Time (ms)",

                data: [0, 0, 0, 0],

                backgroundColor: [
                    "#6da8ff",
                    "#a78bfa",
                    "#42d6a0",
                    "#ffbd69"
                ],

                borderRadius: 8,

                borderSkipped: false

            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    labels: {
                        color: "#aab8d0"
                    }

                }

            },

            scales: {

                x: {

                    ticks: {
                        color: "#aab8d0"
                    },

                    grid: {
                        display: false
                    }

                },

                y: {

                    beginAtZero: true,

                    ticks: {
                        color: "#aab8d0"
                    },

                    grid: {
                        color: "rgba(150,170,210,.12)"
                    }

                }

            }

        }

    });

}


// ======================================
// RUN ALL BENCHMARKS
// ======================================

function runBenchmarks() {

    if (!performanceChart) {
        document.getElementById("benchmarkStatus").textContent =
            "Benchmarks are unavailable because Chart.js could not be loaded. Connect to the internet and reload to enable them.";
        return;
    }

    const testSize = Math.min(
        5000,
        Math.max(100, originalArray.length * 10)
    );

    // Generate the same random input for all algorithms
    const sample = Array.from(
        { length: testSize },
        () => Math.floor(Math.random() * 100000)
    );

    const keys = [
        "bubble",
        "merge",
        "quick",
        "insertion"
    ];

    const times = [];

    // Use smaller sample for quadratic algorithms
    const smallSample = sample.slice(
        0,
        Math.min(testSize, 1400)
    );

    for (const key of keys) {

        const input =
            (key === "bubble" || key === "insertion")
            ? smallSample
            : sample;

        const start = performance.now();

        pureAlgorithms[key](input);

        const end = performance.now();

        times.push(end - start);

    }

    // Update chart
    performanceChart.data.datasets[0].data = times;

    performanceChart.update();

    // Find fastest algorithm
    const fastestIndex = times.indexOf(
        Math.min(...times)
    );

    const names = [
        "Bubble Sort",
        "Merge Sort",
        "Quick Sort",
        "Insertion Sort"
    ];

    document.getElementById("benchmarkStatus").textContent =

        `Fastest in this benchmark: ${names[fastestIndex]}. ` +

        `Quadratic algorithms use a smaller sample to keep the browser responsive.`;

}
