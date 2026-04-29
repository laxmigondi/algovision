const algorithms = [
  {
    id: "bubble",
    name: "Bubble Sort",
    type: "Sorting",
    description: "Repeatedly swaps adjacent elements if they are in wrong order",
    time: {
      best: "O(n)",
      avg: "O(n²)",
      worst: "O(n²)"
    },
    space: "O(1)"
  },
  {
    id: "selection",
    name: "Selection Sort",
    type: "Sorting",
    description: "Selects minimum element and places it at correct position",
    time: {
      best: "O(n²)",
      avg: "O(n²)",
      worst: "O(n²)"
    },
    space: "O(1)"
  },
  {
    id: "insertion",
    name: "Insertion Sort",
    type: "Sorting",
    description: "Builds sorted array one element at a time",
    time: {
      best: "O(n)",
      avg: "O(n²)",
      worst: "O(n²)"
    },
    space: "O(1)"
  },
  {
    id: "linear",
    name: "Linear Search",
    type: "Searching",
    description: "Checks each element one by one",
    time: {
      best: "O(1)",
      avg: "O(n)",
      worst: "O(n)"
    },
    space: "O(1)"
  },
  {
    id: "binary",
    name: "Binary Search",
    type: "Searching",
    description: "Searches by dividing array into halves",
    time: {
      best: "O(1)",
      avg: "O(log n)",
      worst: "O(log n)"
    },
    space: "O(1)"
  }
];

export default algorithms;