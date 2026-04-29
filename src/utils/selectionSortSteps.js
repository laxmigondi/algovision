function selectionSortSteps(inputArray) {
  const arr = inputArray.map((item) => ({ ...item }));
  const steps = [];

  for (let i = 0; i < arr.length - 1; i++) {
    let minIndex = i;

    steps.push({
      array: arr.map((item) => ({ ...item })),
      i,
      j: null,
      minIndex,
      comparing: [minIndex],
      swapped: false,
      message: `Assume ${arr[minIndex].value} is the minimum`,
    });

    for (let j = i + 1; j < arr.length; j++) {
      steps.push({
        array: arr.map((item) => ({ ...item })),
        i,
        j,
        minIndex,
        comparing: [j, minIndex],
        swapped: false,
        message: `Comparing ${arr[j].value} with current minimum ${arr[minIndex].value}`,
      });

      if (arr[j].value < arr[minIndex].value) {
        minIndex = j;

        steps.push({
          array: arr.map((item) => ({ ...item })),
          i,
          j,
          minIndex,
          comparing: [j],
          swapped: false,
          message: `New minimum found: ${arr[minIndex].value}`,
        });
      }
    }

    if (minIndex !== i) {
      const first = arr[i].value;
      const second = arr[minIndex].value;

      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];

      steps.push({
        array: arr.map((item) => ({ ...item })),
        i,
        j: null,
        minIndex,
        comparing: [i, minIndex],
        swapped: true,
        message: `Swapped ${first} with ${second}`,
      });
    }
  }

  steps.push({
    array: arr.map((item) => ({ ...item })),
    i: null,
    j: null,
    minIndex: null,
    comparing: [],
    swapped: false,
    message: "Array is sorted successfully!",
  });

  return steps;
}

export default selectionSortSteps;