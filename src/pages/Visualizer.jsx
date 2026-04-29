import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import algorithms from "../data/algorithms";

import bubbleSortSteps from "../utils/bubbleSortSteps";
import selectionSortSteps from "../utils/selectionSortSteps";
import insertionSortSteps from "../utils/insertionSortSteps";
import linearSearchSteps from "../utils/linearSearchSteps";
import binarySearchSteps from "../utils/binarySearchSteps";

function Visualizer() {
  const { id } = useParams();
  const algorithm = algorithms.find((item) => item.id === id);

  const makeArrayItems = (nums) =>
    nums.map((value, index) => ({
      id: `${Date.now()}-${index}-${Math.random()}`,
      value,
    }));

  const [array, setArray] = useState(makeArrayItems([5, 3, 8, 4, 2]));
  const [input, setInput] = useState("");
  const [target, setTarget] = useState("");
  const [steps, setSteps] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [currentStep, setCurrentStep] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [intervalId, setIntervalId] = useState(null);
  const [speed, setSpeed] = useState(900);

  if (!algorithm) return <div>Not Found</div>;

  const isSearching = id === "linear" || id === "binary";

  const handleSetArray = () => {
    const nums = input
      .split(",")
      .map((num) => parseInt(num.trim()))
      .filter((num) => !isNaN(num));

    if (nums.length > 0) {
      clearInterval(intervalId);
      setArray(makeArrayItems(nums));
      setSteps([]);
      setStepIndex(0);
      setCurrentStep(null);
      setIsPlaying(false);
    }
  };

  const handleIterate = () => {
    clearInterval(intervalId);

    let generatedSteps;
    const searchTarget = parseInt(target);

    if (isSearching && isNaN(searchTarget)) {
      alert("Please enter target value for searching algorithm");
      return;
    }

    if (id === "bubble") {
      generatedSteps = bubbleSortSteps(array);
    } else if (id === "selection") {
      generatedSteps = selectionSortSteps(array);
    } else if (id === "insertion") {
      generatedSteps = insertionSortSteps(array);
    } else if (id === "linear") {
      generatedSteps = linearSearchSteps(array, searchTarget);
    } else if (id === "binary") {
      generatedSteps = binarySearchSteps(array, searchTarget);
    } else {
      alert("This algorithm will be added next");
      return;
    }

    setSteps(generatedSteps);
    setStepIndex(0);
    setCurrentStep(generatedSteps[0]);
    setIsPlaying(false);
  };

  const handleNext = () => {
    if (stepIndex < steps.length - 1) {
      const nextIndex = stepIndex + 1;
      setStepIndex(nextIndex);
      setCurrentStep(steps[nextIndex]);
    }
  };

  const handlePlay = () => {
    if (steps.length === 0) return;

    setIsPlaying(true);
    let index = stepIndex;

    const idInterval = setInterval(() => {
      index++;

      if (index >= steps.length) {
        clearInterval(idInterval);
        setIsPlaying(false);
        return;
      }

      setStepIndex(index);
      setCurrentStep(steps[index]);
    }, speed);

    setIntervalId(idInterval);
  };

  const handlePause = () => {
    clearInterval(intervalId);
    setIsPlaying(false);
  };

  const handleReset = () => {
    clearInterval(intervalId);
    setArray(makeArrayItems([5, 3, 8, 4, 2]));
    setInput("");
    setTarget("");
    setSteps([]);
    setStepIndex(0);
    setCurrentStep(null);
    setIsPlaying(false);
  };

  const displayArray = currentStep ? currentStep.array : array;

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white">
      <Link to="/" className="text-cyan-300">
        ← Back
      </Link>

      <h1 className="mt-6 text-4xl font-bold">{algorithm.name}</h1>
      <p className="mt-2 text-slate-300">{algorithm.description}</p>

      <div className="mt-6 grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl bg-white/10 p-4">
          <p className="text-sm text-slate-400">Best</p>
          <p className="text-xl font-bold text-emerald-300">
            {algorithm.time.best}
          </p>
        </div>

        <div className="rounded-2xl bg-white/10 p-4">
          <p className="text-sm text-slate-400">Average</p>
          <p className="text-xl font-bold text-yellow-300">
            {algorithm.time.avg}
          </p>
        </div>

        <div className="rounded-2xl bg-white/10 p-4">
          <p className="text-sm text-slate-400">Worst</p>
          <p className="text-xl font-bold text-red-300">
            {algorithm.time.worst}
          </p>
        </div>

        <div className="rounded-2xl bg-white/10 p-4">
          <p className="text-sm text-slate-400">Space</p>
          <p className="text-xl font-bold text-cyan-300">{algorithm.space}</p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-white/10 p-6">
        <input
          type="text"
          placeholder="Enter array: 5,3,5,4,2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full rounded-xl bg-slate-900 px-4 py-2 text-white outline-none focus:ring-2 focus:ring-cyan-400"
        />

        {isSearching && (
          <input
            type="number"
            placeholder="Enter target value"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="mt-3 w-full rounded-xl bg-slate-900 px-4 py-2 text-white outline-none focus:ring-2 focus:ring-cyan-400"
          />
        )}

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            onClick={handleSetArray}
            className="rounded-xl bg-white/20 px-4 py-2 font-semibold transition hover:bg-white/30"
          >
            Set Array
          </button>

          <button
            onClick={handleIterate}
            className="rounded-xl bg-cyan-400 px-4 py-2 font-bold text-black transition hover:scale-105"
          >
            Prepare
          </button>

          {!isPlaying ? (
            <button
              onClick={handlePlay}
              disabled={steps.length === 0}
              className="rounded-xl bg-green-400 px-4 py-2 font-bold text-black transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ▶ Play
            </button>
          ) : (
            <button
              onClick={handlePause}
              className="rounded-xl bg-yellow-400 px-4 py-2 font-bold text-black transition hover:scale-105"
            >
              ⏸ Pause
            </button>
          )}

          <button
            onClick={handleNext}
            disabled={steps.length === 0 || stepIndex >= steps.length - 1}
            className="rounded-xl bg-blue-400 px-4 py-2 font-bold text-black transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next Step
          </button>

          <button
            onClick={handleReset}
            className="rounded-xl bg-red-400 px-4 py-2 font-bold text-black transition hover:scale-105"
          >
            Reset
          </button>
        </div>

        <div className="mt-5">
          <label className="text-sm font-semibold text-slate-300">
            Animation Speed: {speed}ms
          </label>

          <input
            type="range"
            min="200"
            max="1500"
            step="100"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="mt-2 w-full"
          />
        </div>

        {steps.length > 0 && (
          <p className="mt-4 text-sm text-slate-300">
            Step {stepIndex + 1} / {steps.length}
          </p>
        )}
      </div>

      <motion.div layout className="mt-10 flex flex-wrap justify-center gap-4">
        {displayArray.map((item, index) => {
          const isComparing = currentStep?.comparing?.includes(index);
          const isSwapping = currentStep?.swapped && isComparing;
          const isFound = currentStep?.foundIndex === index;
          const isLeft = currentStep?.left === index;
          const isRight = currentStep?.right === index;
          const isMid = currentStep?.mid === index;

          return (
            <motion.div
              key={item.id}
              layout
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="text-center"
            >
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-xl text-xl font-black text-black shadow-lg transition-all duration-500 ${
                  isFound
                    ? "bg-green-400 scale-125"
                    : isComparing
                    ? "bg-yellow-400 scale-110"
                    : "bg-cyan-400"
                } ${isSwapping ? "rotate-6 scale-125" : ""}`}
              >
                {item.value}
              </div>

              <div className="mt-2 flex h-28 flex-col items-center text-xs">
                {currentStep?.i === index && (
                  <p className="rounded-full bg-purple-400 px-2 py-1 font-bold text-black">
                    i
                  </p>
                )}

                {currentStep?.j === index && (
                  <p className="mt-1 rounded-full bg-pink-400 px-2 py-1 font-bold text-black">
                    j
                  </p>
                )}

                {currentStep?.minIndex === index && (
                  <p className="mt-1 rounded-full bg-green-400 px-2 py-1 font-bold text-black">
                    min
                  </p>
                )}

                {currentStep?.keyIndex === index && (
                  <p className="mt-1 rounded-full bg-orange-400 px-2 py-1 font-bold text-black">
                    key
                  </p>
                )}

                {isLeft && (
                  <p className="mt-1 rounded-full bg-blue-400 px-2 py-1 font-bold text-black">
                    L
                  </p>
                )}

                {isMid && (
                  <p className="mt-1 rounded-full bg-yellow-400 px-2 py-1 font-bold text-black">
                    M
                  </p>
                )}

                {isRight && (
                  <p className="mt-1 rounded-full bg-red-400 px-2 py-1 font-bold text-black">
                    R
                  </p>
                )}

                <p className="mt-1 text-slate-400">index {index}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-slate-300">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-cyan-400"></div>
          Normal
        </div>

        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-yellow-400"></div>
          Comparing
        </div>

        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-green-400"></div>
          Found / Minimum
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-purple-400 px-2 py-1 text-xs font-bold text-black">
            i
          </span>
          Outer Loop
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-pink-400 px-2 py-1 text-xs font-bold text-black">
            j
          </span>
          Inner Loop
        </div>

        {id === "insertion" && (
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-orange-400 px-2 py-1 text-xs font-bold text-black">
              key
            </span>
            Key Element
          </div>
        )}

        {id === "binary" && (
          <>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-blue-400 px-2 py-1 text-xs font-bold text-black">
                L
              </span>
              Left
            </div>

            <div className="flex items-center gap-2">
              <span className="rounded-full bg-yellow-400 px-2 py-1 text-xs font-bold text-black">
                M
              </span>
              Mid
            </div>

            <div className="flex items-center gap-2">
              <span className="rounded-full bg-red-400 px-2 py-1 text-xs font-bold text-black">
                R
              </span>
              Right
            </div>
          </>
        )}
      </div>

      {currentStep && (
        <div className="mt-6 rounded-2xl bg-white/10 p-5 text-center text-lg font-semibold text-cyan-300">
          {currentStep.message}
        </div>
      )}
    </div>
  );
}

export default Visualizer;