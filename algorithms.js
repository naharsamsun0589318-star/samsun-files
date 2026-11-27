
// ======================================
// SORTING ALGORITHMS
// ======================================

// Create a visualization step
function createStep(arr, active = [], sorted = [], stats = {}) {

    return {
        array: [...arr],
        active: [...active],
        sorted: [...sorted],

        comparisons: stats.comparisons || 0,
        swaps: stats.swaps || 0,
        accesses: stats.accesses || 0
    };
}


// ======================================
// 1. BUBBLE SORT
// ======================================

function bubbleSteps(input) {

    const a = [...input];
    const steps = [];

    let comparisons = 0;
    let swaps = 0;
    let accesses = 0;

    for (let i = 0; i < a.length; i++) {

        let changed = false;

        for (let j = 0; j < a.length - i - 1; j++) {

            comparisons++;
            accesses += 2;

            steps.push(createStep(
                a,
                [j, j + 1],
                [],
                { comparisons, swaps, accesses }
            ));

            if (a[j] > a[j + 1]) {

                [a[j], a[j + 1]] =
                [a[j + 1], a[j]];

                swaps++;
                accesses += 2;
                changed = true;

                steps.push(createStep(
                    a,
                    [j, j + 1],
                    [],
                    { comparisons, swaps, accesses }
                ));
            }
        }

        if (!changed) break;
    }

    steps.push(createStep(
        a,
        [],
        a.map((_, i) => i),
        { comparisons, swaps, accesses }
    ));

    return steps;
}


// ======================================
// 2. INSERTION SORT
// ======================================

function insertionSteps(input) {

    const a = [...input];
    const steps = [];

    let comparisons = 0;
    let swaps = 0;
    let accesses = 0;

    for (let i = 1; i < a.length; i++) {

        const key = a[i];
        accesses++;

        let j = i - 1;

        while (j >= 0) {

            comparisons++;
            accesses += 2;

            steps.push(createStep(
                a,
                [j, j + 1],
                [],
                { comparisons, swaps, accesses }
            ));

            if (a[j] <= key) break;

            a[j + 1] = a[j];

            swaps++;
            accesses += 2;

            steps.push(createStep(
                a,
                [j, j + 1],
                [],
                { comparisons, swaps, accesses }
            ));

            j--;
        }

        a[j + 1] = key;
        accesses++;
    }

    steps.push(createStep(
        a,
        [],
        a.map((_, i) => i),
        { comparisons, swaps, accesses }
    ));

    return steps;
}


// ======================================
// 3. MERGE SORT
// ======================================

function mergeSteps(input) {

    const a = [...input];
    const steps = [];

    let comparisons = 0;
    let swaps = 0;
    let accesses = 0;

    function sort(start, end) {

        if (end - start <= 1) return;

        const mid = Math.floor((start + end) / 2);

        sort(start, mid);
        sort(mid, end);

        const left = a.slice(start, mid);
        const right = a.slice(mid, end);

        let i = 0;
        let j = 0;
        let k = start;

        while (i < left.length && j < right.length) {

            comparisons++;
            accesses += 2;

            if (left[i] <= right[j]) {
                a[k++] = left[i++];
            } else {
                a[k++] = right[j++];
            }

            swaps++;
            accesses++;

            steps.push(createStep(
                a,
                [k - 1],
                [],
                { comparisons, swaps, accesses }
            ));
        }

        while (i < left.length) {

            a[k++] = left[i++];

            swaps++;
            accesses++;
        }

        while (j < right.length) {

            a[k++] = right[j++];

            swaps++;
            accesses++;
        }
    }

    sort(0, a.length);

    steps.push(createStep(
        a,
        [],
        a.map((_, i) => i),
        { comparisons, swaps, accesses }
    ));

    return steps;
}


// ======================================
// 4. QUICK SORT
// ======================================

function quickSteps(input) {

    const a = [...input];
    const steps = [];

    let comparisons = 0;
    let swaps = 0;
    let accesses = 0;

    function swap(i, j) {

        if (i !== j) {

            [a[i], a[j]] = [a[j], a[i]];

            swaps++;
            accesses += 4;
        }

        steps.push(createStep(
            a,
            [i, j],
            [],
            { comparisons, swaps, accesses }
        ));
    }

    function partition(low, high) {

        const pivot = a[high];

        accesses++;

        let i = low - 1;

        for (let j = low; j < high; j++) {

            comparisons++;
            accesses += 2;

            steps.push(createStep(
                a,
                [j, high],
                [],
                { comparisons, swaps, accesses }
            ));

            if (a[j] <= pivot) {

                i++;

                swap(i, j);
            }
        }

        swap(i + 1, high);

        return i + 1;
    }

    function sort(low, high) {

        if (low < high) {

            const p = partition(low, high);

            sort(low, p - 1);
            sort(p + 1, high);
        }
    }

    sort(0, a.length - 1);

    steps.push(createStep(
        a,
        [],
        a.map((_, i) => i),
        { comparisons, swaps, accesses }
    ));

    return steps;
}


// ======================================
// ALGORITHM NAMES
// ======================================

const algorithmBuilders = {

    bubble: bubbleSteps,

    merge: mergeSteps,

    quick: quickSteps,

    insertion: insertionSteps

};


const algorithmNames = {

    bubble: "Bubble Sort",

    merge: "Merge Sort",

    quick: "Quick Sort",

    insertion: "Insertion Sort"

};


// ======================================
// PURE SORTING FUNCTIONS FOR BENCHMARK
// ======================================

function pureBubble(values) {

    const a = [...values];

    for (let i = 0; i < a.length; i++) {

        let changed = false;

        for (let j = 0; j < a.length - i - 1; j++) {

            if (a[j] > a[j + 1]) {

                [a[j], a[j + 1]] =
                [a[j + 1], a[j]];

                changed = true;
            }
        }

        if (!changed) break;
    }

    return a;
}


function pureInsertion(values) {

    const a = [...values];

    for (let i = 1; i < a.length; i++) {

        const key = a[i];

        let j = i - 1;

        while (j >= 0 && a[j] > key) {

            a[j + 1] = a[j];

            j--;
        }

        a[j + 1] = key;
    }

    return a;
}


function pureMerge(values) {

    if (values.length <= 1) {
        return [...values];
    }

    const mid = Math.floor(values.length / 2);

    const left = pureMerge(values.slice(0, mid));

    const right = pureMerge(values.slice(mid));

    const result = [];

    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {

        if (left[i] <= right[j]) {
            result.push(left[i++]);
        } else {
            result.push(right[j++]);
        }
    }

    return result.concat(
        left.slice(i),
        right.slice(j)
    );
}


function pureQuick(values) {

    if (values.length <= 1) {
        return [...values];
    }

    const pivot = values[values.length - 1];

    const left = [];
    const right = [];

    for (let i = 0; i < values.length - 1; i++) {

        if (values[i] <= pivot) {
            left.push(values[i]);
        } else {
            right.push(values[i]);
        }
    }

    return [
        ...pureQuick(left),
        pivot,
        ...pureQuick(right)
    ];
}


const pureAlgorithms = {

    bubble: pureBubble,

    merge: pureMerge,

    quick: pureQuick,

    insertion: pureInsertion

};
