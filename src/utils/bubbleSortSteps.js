function bubbleSortSteps(inputArray) {
  const arr = inputArray.map((item) => ({ ...item }));
  const steps = [];

  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      steps.push({
        array: arr.map((item) => ({ ...item })),
        i,
        j,
        comparing: [j, j + 1],
        swapped: false,
        message: `Comparing ${arr[j].value} and ${arr[j + 1].value}`,
      });

      if (arr[j].value > arr[j + 1].value) {
        const left = arr[j].value;
        const right = arr[j + 1].value;

        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];

        steps.push({
          array: arr.map((item) => ({ ...item })),
          i,
          j,
          comparing: [j, j + 1],
          swapped: true,
          message: `Swapped ${left} and ${right}`,
        });
      }
    }
  }

  steps.push({
    array: arr.map((item) => ({ ...item })),
    i: null,
    j: null,
    comparing: [],
    swapped: false,
    message: "Array is sorted successfully!",
  });

  return steps;
}

export default bubbleSortSteps;