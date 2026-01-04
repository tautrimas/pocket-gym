import { Exercise, Template } from '../types';
import { generateId, normalizeExerciseName } from '../utils/helpers';

export const SEED_EXERCISES: Exercise[] = [
  {
    id: generateId(),
    name: 'Barbell Back Squat',
    normalizedName: 'barbell_back_squat',
    type: 'reps',
    muscleGroups: ['Quadriceps', 'Glutes', 'Core'],
    equipment: ['Barbell', 'Squat Rack'],
  },
  {
    id: generateId(),
    name: 'Bench Press',
    normalizedName: 'bench_press',
    type: 'reps',
    muscleGroups: ['Chest', 'Triceps', 'Shoulders'],
    equipment: ['Barbell', 'Bench'],
  },
  {
    id: generateId(),
    name: 'Deadlift',
    normalizedName: 'deadlift',
    type: 'reps',
    muscleGroups: ['Back', 'Glutes', 'Hamstrings', 'Core'],
    equipment: ['Barbell'],
  },
  {
    id: generateId(),
    name: 'Pull-ups',
    normalizedName: 'pull_ups',
    type: 'bodyweight',
    muscleGroups: ['Back', 'Biceps'],
    equipment: ['Pull-up Bar'],
  },
  {
    id: generateId(),
    name: 'Overhead Press',
    normalizedName: 'overhead_press',
    type: 'reps',
    muscleGroups: ['Shoulders', 'Triceps', 'Core'],
    equipment: ['Barbell'],
  },
  {
    id: generateId(),
    name: 'Barbell Row',
    normalizedName: 'barbell_row',
    type: 'reps',
    muscleGroups: ['Back', 'Biceps'],
    equipment: ['Barbell'],
  },
  {
    id: generateId(),
    name: 'Dumbbell Lunges',
    normalizedName: 'dumbbell_lunges',
    type: 'reps',
    muscleGroups: ['Quadriceps', 'Glutes'],
    equipment: ['Dumbbells'],
  },
  {
    id: generateId(),
    name: 'Plank',
    normalizedName: 'plank',
    type: 'timed',
    muscleGroups: ['Core'],
    equipment: [],
  },
  {
    id: generateId(),
    name: 'Wheel Rollout',
    normalizedName: 'wheel_rollout',
    type: 'reps',
    muscleGroups: ['Core', 'Shoulders'],
    equipment: ['Ab Wheel'],
  },
  {
    id: generateId(),
    name: 'Leg Press',
    normalizedName: 'leg_press',
    type: 'reps',
    muscleGroups: ['Quadriceps', 'Glutes'],
    equipment: ['Leg Press Machine'],
  },
];

export function createSeedTemplates(exercises: Exercise[]): Template[] {
  const findExercise = (name: string) => exercises.find(e => e.name === name);

  return [
    {
      id: generateId(),
      name: 'Push Day',
      exercises: [
        {
          id: generateId(),
          exerciseId: findExercise('Bench Press')!.id,
          exerciseName: 'Bench Press',
          exerciseNormalizedName: 'bench_press',
          sets: [
            { id: generateId(), reps: 5, weight: 80, completed: false },
            { id: generateId(), reps: 5, weight: 80, completed: false },
            { id: generateId(), reps: 5, weight: 80, completed: false },
          ],
          restTimerSeconds: 180,
        },
        {
          id: generateId(),
          exerciseId: findExercise('Overhead Press')!.id,
          exerciseName: 'Overhead Press',
          exerciseNormalizedName: 'overhead_press',
          sets: [
            { id: generateId(), reps: 8, weight: 50, completed: false },
            { id: generateId(), reps: 8, weight: 50, completed: false },
            { id: generateId(), reps: 8, weight: 50, completed: false },
          ],
          restTimerSeconds: 120,
        },
      ],
      durationEstimate: 60,
      targetMuscleGroups: ['Chest', 'Shoulders', 'Triceps'],
      lastModified: Date.now(),
      isFavorite: true,
    },
    {
      id: generateId(),
      name: 'Pull Day',
      exercises: [
        {
          id: generateId(),
          exerciseId: findExercise('Deadlift')!.id,
          exerciseName: 'Deadlift',
          exerciseNormalizedName: 'deadlift',
          sets: [
            { id: generateId(), reps: 5, weight: 100, completed: false },
            { id: generateId(), reps: 5, weight: 100, completed: false },
            { id: generateId(), reps: 5, weight: 100, completed: false },
          ],
          restTimerSeconds: 180,
        },
        {
          id: generateId(),
          exerciseId: findExercise('Pull-ups')!.id,
          exerciseName: 'Pull-ups',
          exerciseNormalizedName: 'pull_ups',
          sets: [
            { id: generateId(), reps: 10, completed: false },
            { id: generateId(), reps: 10, completed: false },
            { id: generateId(), reps: 10, completed: false },
          ],
          restTimerSeconds: 120,
        },
        {
          id: generateId(),
          exerciseId: findExercise('Barbell Row')!.id,
          exerciseName: 'Barbell Row',
          exerciseNormalizedName: 'barbell_row',
          sets: [
            { id: generateId(), reps: 8, weight: 70, completed: false },
            { id: generateId(), reps: 8, weight: 70, completed: false },
            { id: generateId(), reps: 8, weight: 70, completed: false },
          ],
          restTimerSeconds: 120,
        },
      ],
      durationEstimate: 75,
      targetMuscleGroups: ['Back', 'Biceps', 'Hamstrings'],
      lastModified: Date.now(),
      isFavorite: true,
    },
    {
      id: generateId(),
      name: 'Leg Day',
      exercises: [
        {
          id: generateId(),
          exerciseId: findExercise('Barbell Back Squat')!.id,
          exerciseName: 'Barbell Back Squat',
          exerciseNormalizedName: 'barbell_back_squat',
          sets: [
            { id: generateId(), reps: 5, weight: 100, completed: false },
            { id: generateId(), reps: 5, weight: 100, completed: false },
            { id: generateId(), reps: 5, weight: 100, completed: false },
          ],
          restTimerSeconds: 180,
        },
        {
          id: generateId(),
          exerciseId: findExercise('Dumbbell Lunges')!.id,
          exerciseName: 'Dumbbell Lunges',
          exerciseNormalizedName: 'dumbbell_lunges',
          sets: [
            { id: generateId(), reps: 12, weight: 20, completed: false },
            { id: generateId(), reps: 12, weight: 20, completed: false },
            { id: generateId(), reps: 12, weight: 20, completed: false },
          ],
          restTimerSeconds: 90,
        },
        {
          id: generateId(),
          exerciseId: findExercise('Leg Press')!.id,
          exerciseName: 'Leg Press',
          exerciseNormalizedName: 'leg_press',
          sets: [
            { id: generateId(), reps: 10, weight: 150, completed: false },
            { id: generateId(), reps: 10, weight: 150, completed: false },
            { id: generateId(), reps: 10, weight: 150, completed: false },
          ],
          restTimerSeconds: 120,
        },
      ],
      durationEstimate: 70,
      targetMuscleGroups: ['Quadriceps', 'Glutes', 'Hamstrings'],
      lastModified: Date.now(),
    },
  ];
}
