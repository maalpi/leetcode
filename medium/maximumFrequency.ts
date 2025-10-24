// 3346. Maximum Frequency of an Element After Performing Operations I

function merge(left: number[], right: number[]): number[] {
  let resultArray: number[] = [], leftIndex = 0, rightIndex = 0;

  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] < right[rightIndex]) {
      resultArray.push(left[leftIndex]);
      leftIndex++;
    } else {
      resultArray.push(right[rightIndex]);
      rightIndex++;
    }
  }

  return resultArray
         .concat(left.slice(leftIndex))
         .concat(right.slice(rightIndex));
}

function mergeSort(unsortedArray: number[]): number[] {
  if (unsortedArray.length <= 1) {
    return unsortedArray;
  }

  const middle = Math.floor(unsortedArray.length / 2);
  const left = unsortedArray.slice(0, middle);
  const right = unsortedArray.slice(middle);

  return merge(mergeSort(left), mergeSort(right));
}

function maxFrequency(nums: number[], k: number, numOperations: number): number {
    let sortedArray: number[] = mergeSort(nums)

    let left = 0;
    let right = 0;
    let maxFreq = 0;
    let custoTotal = 0;

    console.log(sortedArray)
    return maxFreq
};