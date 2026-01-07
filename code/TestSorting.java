import java.util.Arrays;

public class TestSorting {

    public static void main(String[] args) {

        int[] arr1 = {5, 3, 8, 4, 2};
        int[] arr2 = arr1.clone();
        int[] arr3 = arr1.clone();
        int[] arr4 = arr1.clone();

        BubbleSort.bubbleSort(arr1);
        System.out.println("Bubble Sort: " + Arrays.toString(arr1));

        MergeSort.mergeSort(arr2, 0, arr2.length - 1);
        System.out.println("Merge Sort: " + Arrays.toString(arr2));

        QuickSort.quickSort(arr3, 0, arr3.length - 1);
        System.out.println("Quick Sort: " + Arrays.toString(arr3));

        HeapSort.heapSort(arr4);
        System.out.println("Heap Sort: " + Arrays.toString(arr4));
    }
}
