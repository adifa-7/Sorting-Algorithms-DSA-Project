# Sorting Algorithms – DSA Project

## 1. What is Sorting?
Sorting is the process of arranging data elements in a specific order, usually ascending or descending. It helps in efficient searching, analysis, and presentation of data.

---

## 2. Where Do We Use Sorting?
Sorting is widely used in:
- Databases (ORDER BY queries)
- E-commerce applications (price, rating sorting)
- Search engines (ranking results)
- Operating systems (process scheduling)
- Data analytics and reporting

---

## 3. Classification of Sorting Algorithms
- Comparison-based sorting (Bubble, Merge, Quick, Heap)
- Non-comparison-based sorting (Counting, Radix)
- Internal sorting (data fits in memory)
- External sorting (large data)
- Stable vs Unstable sorting

---

## 4. Time & Space Complexity
- Best Case
- Average Case
- Worst Case
Time complexity determines performance, space complexity determines memory usage.

---

## 5. Bubble Sort
Bubble Sort repeatedly compares adjacent elements and swaps them if they are in the wrong order.

- Time Complexity: O(n²)
- Space Complexity: O(1)
- Stable: Yes
- Use Case: Small datasets, learning purposes

---

## 6. Merge Sort
Merge Sort uses divide and conquer strategy by dividing the array and merging sorted subarrays.

- Time Complexity: O(n log n)
- Space Complexity: O(n)
- Stable: Yes
- Use Case: Large datasets

---

## 7. Quick Sort
Quick Sort selects a pivot element and partitions the array around the pivot.

- Time Complexity: O(n log n) average, O(n²) worst
- Space Complexity: O(log n)
- Stable: No
- Use Case: Fast general-purpose sorting

---

## 8. Heap Sort
Heap Sort uses a binary heap to sort elements.

- Time Complexity: O(n log n)
- Space Complexity: O(1)
- Stable: No
- Use Case: Memory-efficient sorting

---

## 9. Comparison Table

| Algorithm   | Time (Avg) | Space | Stable |
|------------|------------|-------|--------|
| Bubble     | O(n²)       | O(1)  | Yes    |
| Merge      | O(n log n)  | O(n)  | Yes    |
| Quick      | O(n log n)  | O(log n) | No |
| Heap       | O(n log n)  | O(1)  | No |

---

## 10. UML Diagram
The system consists of:
- SortingAlgorithm interface
- Concrete classes for each sorting technique
- Visualization module to show sorting steps