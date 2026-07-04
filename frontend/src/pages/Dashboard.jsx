import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowRight, Bot, Stethoscope } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';

const dashboardCards = [
  {
    title: 'Exercises',
    description: 'Continue your 30-day recovery program with guided daily exercises.',
    icon: Activity,
    href: '/exercises',
    color: 'bg-softPink text-primary',
  },
  {
    title: 'AI Support',
    description: 'Get personalized rehabilitation guidance from our AI assistant.',
    icon: Bot,
    href: '/ai-support',
    color: 'bg-deepPink text-primary-dark',
  },
  {
    title: 'Talk To Doctor',
    description: 'Schedule consultations with healthcare professionals.',
    icon: Stethoscope,
    href: '/doctor',
    color: 'bg-primary text-white',
  },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [progressPercentage, setProgressPercentage] = useState(0);
  const [completedExercises, setCompletedExercises] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const { data } = await api.get('/api/progress');
        setProgressPercentage(data.progress_percentage);
        setCompletedExercises(data.completed_exercises);
      } catch {
        setProgressPercentage(0);
        setCompletedExercises(0);
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, []);

  const firstName = user?.profile?.full_name?.split(' ')[0] || 'Patient';

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 animate-fade-in">
        <h1 className="font-heading text-3xl font-bold text-text sm:text-4xl">
          Welcome, {firstName}
        </h1>
        <p className="mt-2 text-lg text-text-secondary">
          Track your recovery progress and access your rehabilitation tools.
        </p>
      </div>

      <Card className="mb-10 border-0 bg-gradient-to-r from-softPink to-white shadow-lg">
        <CardHeader>
          <CardTitle>Recovery Progress</CardTitle>
          <CardDescription>
            {loading
              ? 'Loading your progress...'
              : `${completedExercises} of 300 exercises completed`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-text-secondary">Overall Progress</span>
            <span className="font-heading text-2xl font-bold text-primary">
              {loading ? '—' : `${progressPercentage}%`}
            </span>
          </div>
          <Progress value={loading ? 0 : progressPercentage} className="h-4" />
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-3">
        {dashboardCards.map((card, index) => (
          <Card
            key={card.title}
            className="group animate-slide-up transition-all hover:-translate-y-1 hover:shadow-lg"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CardHeader>
              <div
                className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl ${card.color}`}
              >
                <card.icon className="h-6 w-6" />
              </div>
              <CardTitle>{card.title}</CardTitle>
              <CardDescription className="text-base">{card.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Link
                to={card.href}
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors group-hover:gap-2"
              >
                Open
                <ArrowRight className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
