function insertionSortSteps(inputArray) {
  const arr = inputArray.map((item) => ({ ...item }));
  const steps = [];

  for (let i = 1; i < arr.length; i++) {
    const keyItem = { ...arr[i] };
    let j = i - 1;

    steps.push({
      array: arr.map((item) => ({ ...item })),
      i,
      j,
      keyIndex: i,
      comparing: [i],
      swapped: false,
      message: `Pick ${keyItem.value} as key element`,
    });

    while (j >= 0 && arr[j].value > keyItem.value) {
      steps.push({
        array: arr.map((item) => ({ ...item })),
        i,
        j,
        keyIndex: j + 1,
        comparing: [j, j + 1],
        swapped: false,
        message: `${arr[j].value} is greater than ${keyItem.value}, shift it right`,
      });

      arr[j + 1] = arr[j];

      steps.push({
        array: arr.map((item) => ({ ...item })),
        i,
        j,
        keyIndex: j + 1,
        comparing: [j, j + 1],
        swapped: true,
        message: `Shifted ${arr[j].value} to the right`,
      });

      j--;
    }

    arr[j + 1] = keyItem;

    steps.push({
      array: arr.map((item) => ({ ...item })),
      i,
      j,
      keyIndex: j + 1,
      comparing: [j + 1],
      swapped: true,
      message: `Inserted ${keyItem.value} at correct position`,
    });
  }

  steps.push({
    array: arr.map((item) => ({ ...item })),
    i: null,
    j: null,
    keyIndex: null,
    comparing: [],
    swapped: false,
    message: "Array is sorted successfully!",
  });

  return steps;
}

export default insertionSortSteps;