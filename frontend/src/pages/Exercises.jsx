import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import api from '@/lib/api';
import {
  TOTAL_EXERCISES,
  buildProgressMap,
  generateExerciseProgram,
  getProgressKey,
} from '@/lib/exercises';

export default function Exercises() {
  const program = useMemo(() => generateExerciseProgram(), []);
  const [progressMap, setProgressMap] = useState(new Map());
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState(null);

  const completedCount = useMemo(() => {
    let count = 0;
    progressMap.forEach((completed) => {
      if (completed) count += 1;
    });
    return count;
  }, [progressMap]);

  const progressPercentage = useMemo(
    () => Math.round((completedCount / TOTAL_EXERCISES) * 1000) / 10,
    [completedCount],
  );

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const { data } = await api.get('/api/progress');
        setProgressMap(buildProgressMap(data.items));
      } catch {
        setProgressMap(new Map());
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, []);

  const toggleExercise = useCallback(async (day, exercise, currentCompleted) => {
    const key = getProgressKey(day, exercise);
    const nextCompleted = !currentCompleted;

    setProgressMap((prev) => {
      const next = new Map(prev);
      next.set(key, nextCompleted);
      return next;
    });

    setSavingKey(key);
    try {
      const { data } = await api.post('/api/progress', {
        day,
        exercise,
        completed: nextCompleted,
      });
      setProgressMap(buildProgressMap(data.items));
    } catch {
      setProgressMap((prev) => {
        const next = new Map(prev);
        next.set(key, currentCompleted);
        return next;
      });
    } finally {
      setSavingKey(null);
    }
  }, []);

  const getDayCompletedCount = (day) => {
    let count = 0;
    for (let exercise = 1; exercise <= 10; exercise += 1) {
      if (progressMap.get(getProgressKey(day, exercise))) {
        count += 1;
      }
    }
    return count;
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-text sm:text-4xl">
          30-Day Recovery Program
        </h1>
        <p className="mt-2 text-lg text-text-secondary">
          Complete 10 exercises each day. Track your progress as you recover.
        </p>
      </div>

      <Card className="mb-8 border-0 bg-gradient-to-r from-softPink to-white shadow-lg">
        <CardHeader>
          <CardTitle>Your Progress</CardTitle>
          <CardDescription>
            {loading
              ? 'Loading progress...'
              : `${completedCount} of ${TOTAL_EXERCISES} exercises completed`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-text-secondary">Overall Completion</span>
            <span className="font-heading text-xl font-bold text-primary">
              {loading ? '—' : `${progressPercentage}%`}
            </span>
          </div>
          <Progress value={loading ? 0 : progressPercentage} className="h-4" />
        </CardContent>
      </Card>

      <Accordion type="multiple" className="space-y-3">
        {program.map((dayPlan) => {
          const dayCompleted = getDayCompletedCount(dayPlan.day);

          return (
            <AccordionItem
              key={dayPlan.day}
              value={`day-${dayPlan.day}`}
              className="rounded-xl border border-border bg-white px-4 shadow-sm"
            >
              <AccordionTrigger className="hover:no-underline">
                <div className="flex w-full items-center justify-between pr-4">
                  <span>{dayPlan.title}</span>
                  <span className="text-sm font-normal text-text-secondary">
                    {dayCompleted}/10 completed
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-3">
                  {dayPlan.exercises.map((item) => {
                    const key = getProgressKey(item.day, item.exercise);
                    const isCompleted = progressMap.get(key) || false;
                    const isSaving = savingKey === key;

                    return (
                      <li
                        key={key}
                        className={`flex items-center gap-4 rounded-lg border p-4 transition-colors ${
                          isCompleted ? 'border-primary/20 bg-softPink/50' : 'border-border bg-grey/50'
                        }`}
                      >
                        <Checkbox
                          id={key}
                          checked={isCompleted}
                          disabled={loading || isSaving}
                          onCheckedChange={() => toggleExercise(item.day, item.exercise, isCompleted)}
                        />
                        <label
                          htmlFor={key}
                          className="flex flex-1 cursor-pointer items-center justify-between"
                        >
                          <span
                            className={`font-medium ${
                              isCompleted ? 'text-primary line-through' : 'text-text'
                            }`}
                          >
                            {item.name}
                          </span>
                          {isCompleted ? (
                            <CheckCircle2 className="h-5 w-5 text-primary" />
                          ) : (
                            <Circle className="h-5 w-5 text-text-secondary" />
                          )}
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}
