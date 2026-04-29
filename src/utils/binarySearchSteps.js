function binarySearchSteps(inputArray, target) {
  const arr = inputArray
    .map((item) => ({ ...item }))
    .sort((a, b) => a.value - b.value);

  const steps = [];
  let left = 0;
  let right = arr.length - 1;

  steps.push({
    array: arr.map((item) => ({ ...item })),
    left,
    right,
    mid: null,
    target,
    comparing: [],
    foundIndex: null,
    swapped: false,
    message: "Binary search needs sorted array, so array is sorted first",
  });

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    steps.push({
      array: arr.map((item) => ({ ...item })),
      left,
      right,
      mid,
      target,
      comparing: [mid],
      foundIndex: arr[mid].value === target ? mid : null,
      swapped: false,
      message: `Checking middle element ${arr[mid].value}`,
    });

    if (arr[mid].value === target) {
      steps.push({
        array: arr.map((item) => ({ ...item })),
        left,
        right,
        mid,
        target,
        comparing: [mid],
        foundIndex: mid,
        swapped: false,
        message: `Target ${target} found at index ${mid}`,
      });
      return steps;
    }

    if (arr[mid].value < target) {
      left = mid + 1;

      steps.push({
        array: arr.map((item) => ({ ...item })),
        left,
        right,
        mid,
        target,
        comparing: [mid],
        foundIndex: null,
        swapped: false,
        message: `${arr[mid].value} is smaller than ${target}, move left pointer`,
      });
    } else {
      right = mid - 1;

      steps.push({
        array: arr.map((item) => ({ ...item })),
        left,
        right,
        mid,
        target,
        comparing: [mid],
        foundIndex: null,
        swapped: false,
        message: `${arr[mid].value} is greater than ${target}, move right pointer`,
      });
    }
  }

  steps.push({
    array: arr.map((item) => ({ ...item })),
    left: null,
    right: null,
    mid: null,
    target,
    comparing: [],
    foundIndex: null,
    swapped: false,
    message: `Target ${target} not found`,
  });

  return steps;
}

export default binarySearchSteps;