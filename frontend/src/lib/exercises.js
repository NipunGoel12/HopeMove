export const TOTAL_DAYS = 30;
export const EXERCISES_PER_DAY = 10;
export const TOTAL_EXERCISES = TOTAL_DAYS * EXERCISES_PER_DAY;

export function generateExerciseProgram() {
  const program = [];

  for (let day = 1; day <= TOTAL_DAYS; day += 1) {
    const exercises = [];

    for (let exercise = 1; exercise <= EXERCISES_PER_DAY; exercise += 1) {
      exercises.push({
        day,
        exercise,
        name: `Exercise ${exercise}`,
      });
    }

    program.push({
      day,
      title: `Day ${day}`,
      exercises,
    });
  }

  return program;
}

export function getProgressKey(day, exercise) {
  return `${day}-${exercise}`;
}

export function buildProgressMap(items = []) {
  const map = new Map();

  items.forEach((item) => {
    map.set(getProgressKey(item.day, item.exercise), item.completed);
  });

  return map;
}
