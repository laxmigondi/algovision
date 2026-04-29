function linearSearchSteps(inputArray, target) {
  const arr = inputArray.map((item) => ({ ...item }));
  const steps = [];

  for (let i = 0; i < arr.length; i++) {
    steps.push({
      array: arr.map((item) => ({ ...item })),
      i,
      j: null,
      target,
      comparing: [i],
      foundIndex: arr[i].value === target ? i : null,
      swapped: false,
      message:
        arr[i].value === target
          ? `Target ${target} found at index ${i}`
          : `Checking ${arr[i].value}, not equal to ${target}`,
    });

    if (arr[i].value === target) return steps;
  }

  steps.push({
    array: arr.map((item) => ({ ...item })),
    i: null,
    j: null,
    target,
    comparing: [],
    foundIndex: null,
    swapped: false,
    message: `Target ${target} not found`,
  });

  return steps;
}

export default linearSearchSteps;