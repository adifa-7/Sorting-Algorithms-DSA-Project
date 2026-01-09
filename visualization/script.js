let arr = [];
let size = 8;
let delay = 600;
let isPaused = false;
let stopSorting = false;

const container = document.getElementById("array");
const historyBox = document.getElementById("history");
const speedSlider = document.getElementById("speed");
const algoSelect = document.getElementById("algorithm");

/* ---------------- GENERATE ---------------- */

function generateArray() {
    arr = [];
    for (let i = 0; i < size; i++) {
        arr.push(Math.floor(Math.random() * 90) + 10);
    }
    historyBox.innerHTML = "";
    render();
}

/* ---------------- RENDER ---------------- */

function render() {
    container.innerHTML = "";
    arr.forEach(num => {
        const box = document.createElement("div");
        box.className = "box";
        box.innerText = num;
        container.appendChild(box);
    });
}

/* ---------------- HISTORY ---------------- */

function log(msg) {
    const p = document.createElement("p");
    p.innerText = msg;
    historyBox.appendChild(p);
    historyBox.scrollTop = historyBox.scrollHeight;
}

/* ---------------- SPEED & PAUSE ---------------- */

speedSlider.addEventListener("input", () => {
    delay = 1000 - speedSlider.value;
});

function sleep() {
    return new Promise(resolve => {
        let interval = setInterval(() => {
            if (!isPaused) {
                clearInterval(interval);
                setTimeout(resolve, delay);
            }
        }, 50);
    });
}

/* ---------------- VISUAL HELPERS ---------------- */

function highlight(i, j, cls) {
    const boxes = container.children;
    if (boxes[i]) boxes[i].classList.add(cls);
    if (boxes[j]) boxes[j].classList.add(cls);
}

function clearHighlight(i, j, cls) {
    const boxes = container.children;
    if (boxes[i]) boxes[i].classList.remove(cls);
    if (boxes[j]) boxes[j].classList.remove(cls);
}

function clearAllColors() {
    [...container.children].forEach(b =>
        b.classList.remove("comparing", "swapping", "sorted")
    );
}

function markSorted() {
    [...container.children].forEach(b =>
        b.classList.add("sorted")
    );
}

/* ---------------- CONTROLS ---------------- */

async function startSort() {
    stopSorting = false;
    log("Sorting started");

    if (algoSelect.value === "bubble") await bubbleSort();
    else if (algoSelect.value === "quick") await quickSort(0, arr.length - 1);
    else if (algoSelect.value === "merge") await mergeSort(0, arr.length - 1);
    else if (algoSelect.value === "heap") await heapSort();

    clearAllColors();
    markSorted();
    log("Sorting completed");
}

function shuffleArray() {
    stopSorting = true;
    generateArray();
    log("Array shuffled");
}

function pauseResume() {
    isPaused = !isPaused;
}

function clearAll() {
    stopSorting = true;
    historyBox.innerHTML = "";
    generateArray();
}

/* ---------------- BUBBLE SORT (UNCHANGED) ---------------- */

async function bubbleSort() {
    let n = arr.length;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (stopSorting) return;

            highlight(j, j + 1, "comparing");
            log(`Comparing ${arr[j]} and ${arr[j + 1]}`);
            await sleep();

            if (arr[j] > arr[j + 1]) {
                highlight(j, j + 1, "swapping");
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                render();
                log("Swapped");
                await sleep();
                clearHighlight(j, j + 1, "swapping");
            }
            clearHighlight(j, j + 1, "comparing");
        }
    }
}

/* ---------------- QUICK SORT (UNCHANGED) ---------------- */

async function quickSort(low, high) {
    if (low < high) {
        let pi = await partition(low, high);
        await quickSort(low, pi - 1);
        await quickSort(pi + 1, high);
    }
}

async function partition(low, high) {
    let pivot = arr[high];
    log(`Pivot selected: ${pivot}`);
    let i = low - 1;

    for (let j = low; j < high; j++) {
        highlight(j, high, "comparing");
        await sleep();

        if (arr[j] < pivot) {
            i++;
            highlight(i, j, "swapping");
            [arr[i], arr[j]] = [arr[j], arr[i]];
            render();
            await sleep();
            clearHighlight(i, j, "swapping");
        }
        clearHighlight(j, high, "comparing");
    }

    highlight(i + 1, high, "swapping");
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    render();
    await sleep();
    clearHighlight(i + 1, high, "swapping");

    return i + 1;
}

/* ================= MERGE SORT (FIXED VISUALS) ================= */

async function mergeSort(l, r) {
    if (l >= r) return;
    let m = Math.floor((l + r) / 2);

    log(`Dividing [${l}-${r}]`);
    await mergeSort(l, m);
    await mergeSort(m + 1, r);
    await merge(l, m, r);
}

async function merge(l, m, r) {
    let left = arr.slice(l, m + 1);
    let right = arr.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;

    log(`Merging [${l}-${m}] & [${m + 1}-${r}]`);

    while (i < left.length && j < right.length) {
        highlight(k, k, "comparing");
        await sleep();

        if (left[i] <= right[j]) {
            arr[k] = left[i++];
        } else {
            arr[k] = right[j++];
        }

        render();
        clearHighlight(k, k, "comparing");
        k++;
    }

    while (i < left.length) {
        highlight(k, k, "swapping");
        arr[k++] = left[i++];
        render();
        await sleep();
        clearHighlight(k - 1, k - 1, "swapping");
    }

    while (j < right.length) {
        highlight(k, k, "swapping");
        arr[k++] = right[j++];
        render();
        await sleep();
        clearHighlight(k - 1, k - 1, "swapping");
    }
}

/* ================= HEAP SORT (COLOR FIX ONLY) ================= */

async function heapSort() {
    let n = arr.length;
    log("Building Max Heap");

    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        await heapify(n, i);
    }

    for (let i = n - 1; i > 0; i--) {
        highlight(0, i, "swapping");
        log(`Swap ${arr[0]} and ${arr[i]}`);
        [arr[0], arr[i]] = [arr[i], arr[0]];
        render();
        await sleep();
        clearHighlight(0, i, "swapping");

        await heapify(i, 0);
    }
}

async function heapify(n, i) {
    let largest = i;
    let l = 2 * i + 1;
    let r = 2 * i + 2;

    if (l < n) {
        highlight(i, l, "comparing");
        await sleep();
        clearHighlight(i, l, "comparing");
        if (arr[l] > arr[largest]) largest = l;
    }

    if (r < n) {
        highlight(largest, r, "comparing");
        await sleep();
        clearHighlight(largest, r, "comparing");
        if (arr[r] > arr[largest]) largest = r;
    }

    if (largest !== i) {
        highlight(i, largest, "swapping");
        log(`Swap ${arr[i]} and ${arr[largest]}`);
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        render();
        await sleep();
        clearHighlight(i, largest, "swapping");

        await heapify(n, largest);
    }
}

/* AUTO GENERATE */
generateArray();
