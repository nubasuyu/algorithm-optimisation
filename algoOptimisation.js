/* Step 1: Sample Input */

const tasks = [
  { start: 1, end: 3 },
  { start: 2, end: 5 },
  { start: 4, end: 6 },
  { start: 6, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 10 }
];


/* Step 2: Implement Brute-Force and Greedy Algorithms */

// ---------- Brute-Force Implementation ----------
function isCompatible(current, selected) {
  for (const task of selected) {
    if (!(current.end <= task.start || current.start >= task.end)) {
      return false;
    }
  }
  return true;
}

function bruteForce(tasks, index = 0, selected = []) {
  if (index === tasks.length) return selected.length;

  const without = bruteForce(tasks, index + 1, selected);

  let withCurrent = 0;
  if (isCompatible(tasks[index], selected)) {
    withCurrent = bruteForce(tasks, index + 1, [...selected, tasks[index]]);
  }

  return Math.max(without, withCurrent);
}

// ---------- Greedy Algorithm (Earliest End Time) ----------
function greedyMaxTasks(tasks) {
  // Sort by end time
  const sortedTasks = [...tasks].sort((a, b) => a.end - b.end);

  let count = 0;
  let lastEnd = -Infinity;

  for (let task of sortedTasks) {
    if (task.start >= lastEnd) {
      count++;
      lastEnd = task.end;
    }
  }
  return count;
}

console.log("Brute-Force Result:", bruteForce(tasks));
console.log("Greedy Result:", greedyMaxTasks(tasks)); 

/* Step 3: Performance Comparison */

function generateRandomTasks(n) {
  const tasks = [];
  for (let i = 0; i < n; i++) {
    const start = Math.floor(Math.random() * 10000);
    const end = start + Math.floor(Math.random() * 100);
    tasks.push({ start, end });
  }
  return tasks;
}

const largeTasks = generateRandomTasks(10000);

// Measure Greedy
console.time("Greedy");
console.log("Greedy Count:", greedyMaxTasks(largeTasks));
console.timeEnd("Greedy");

// Brute-force will NOT scale to 10,000 tasks; here’s a small test
const smallTasks = generateRandomTasks(12);
console.time("BruteForce");
console.log("BruteForce Count:", bruteForce(smallTasks));
console.timeEnd("BruteForce");

/* Step 4: Analysis */
/* 
Algorithm	      Time Complexity	      Memory	            Real-World Applicability
Brute-Force	      O(2ⁿ)	          High, stores all        Only feasible for very small
                                  combinations	          inputs (n ≤ 20)
Greedy	          O(n log n)	    Low, sorts and iterates	 Ideal for large inputs, 
                                                            fast, easy to maintain

Observations:

Greedy is extremely fast even with 10,000 tasks.
Brute-force is impractical for large inputs; memory usage grows exponentially.
Greedy is simple to read, implement, and scale.

*/

/* 
Step 5: Recommendation

Use the Greedy Algorithm for the real-time system:

Handles thousands of tasks per second efficiently.
Minimal memory footprint.
Easy to maintain and scale.

When Brute-Force Might Still Be Relevant:

If the input is extremely small and you want to experiment with all combinations or verify correctness of other algorithms.
*/

/* 
7 Stress Test Ideas
All tasks overlapping → Greedy picks only one task, Brute-force confirms maximum is 1.
All tasks non-overlapping → Both pick all tasks.
Tasks with same start or end time → Greedy works correctly; just ensure proper sorting.
*/