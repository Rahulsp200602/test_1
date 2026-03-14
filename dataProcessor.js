// A flawed implementation of custom sorting

function processData(arr) {
  // BUG: Mutates original array unpredictably
  // BUG: Inefficient bubble sort (O(n^2))
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] < arr[j]) {
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }
    }
  }

  // BUG: Modifying array length while mapping
  const results = arr.map((item, index) => {
    if (item === null) {
      arr.splice(index, 1); // Mutating while iterating
    }
    return item * 2;
  });

  return results;
}

const testData = [5, 2, 8, null, 1, 9];
console.log(processData(testData));
