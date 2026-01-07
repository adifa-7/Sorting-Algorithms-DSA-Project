let arr = [];
const container = document.getElementById("array-container");

/* Utility delay */
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/* Generate random array */
function generateArray() {
    container.innerHTML = "";
    arr = [];

    for (let i = 0; i < 10; i++) {
        let value = Math.floor(Math.random() * 100) + 20;
        arr.push(value);

        const bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = value + "px";
        container.appendChild(bar);
    }
}

/* Update bar heights */
function updateBars() {
    for (let i = 0; i < arr.length; i++) {
        container.children[i].style.height = arr[i] + "px";
    }
}

/* ---------------- BUBBLE SORT ---------------- */
async function bubbleSort() {
    let bars = document.getElementsByClassName("bar");

    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {

            bars[j].style.backgroundColor = "red";
            bars[j + 1].style.backgroundColor = "red";

            await sleep(300);

            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                bars[j].style.height = arr[j] + "px";
                bars[j + 1].style.height = arr[j + 1] + "px";
            }

            bars[j].style.backgroundColor = "steelblue";
            bars[j + 1].style.backgroundColor = "steelblue";
        }
    }
}

/* ---------------- MERGE SORT ---------------- */
async function mergeSortStart() {
    await mergeSort(arr, 0, arr.length - 1);
}

async function mergeSort(arr, l, r) {
    if (l >= r) return;

    let m = Math.floor((l + r) / 2);
    await mergeSort(arr, l, m);
    await mergeSort(arr, m + 1, r);
    await merge(arr, l, m, r);
}

async function merge(arr, l, m, r) {
    let temp = [];
    let i = l, j = m + 1;

    while (i <= m && j <= r) {
        if (arr[i] <= arr[j]) temp.push(arr[i++]);
        else temp.push(arr[j++]);
    }

    while (i <= m) temp.push(arr[i++]);
    while (j <= r) temp.push(arr[j++]);

    for (let k = l; k <= r; k++) {
        arr[k] = temp[k - l];
        container.children[k].style.height = arr[k] + "px";
        await sleep(200);
    }
}

/* ---------------- QUICK SORT ---------------- */
async function quickSortStart() {
    await quickSort(arr, 0, arr.length - 1);
}

async function quickSort(arr, low, high) {
    if (low < high) {
        let pi = await partition(arr, low, high);
        await quickSort(arr, low, pi - 1);
        await quickSort(arr, pi + 1, high);
    }
}

async function partition(arr, low, high) {
    let pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
            updateBars();
            await sleep(200);
        }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    updateBars();
    await sleep(200);

    return i + 1;
}

/* ---------------- HEAP SORT ---------------- */
async function heapSort() {
    let n = arr.length;

    for (let i = Math.floor(n / 2) - 1; i >= 0; i--)
        await heapify(n, i);

    for (let i = n - 1; i > 0; i--) {
        [arr[0], arr[i]] = [arr[i], arr[0]];
        updateBars();
        await sleep(300);
        await heapify(i, 0);
    }
}

async function heapify(n, i) {
    let largest = i;
    let l = 2 * i + 1;
    let r = 2 * i + 2;

    if (l < n && arr[l] > arr[largest]) largest = l;
    if (r < n && arr[r] > arr[largest]) largest = r;

    if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        updateBars();
        await sleep(300);
        await heapify(n, largest);
    }
}
