import { Link } from 'react-router-dom';
import { ArrowLeft, Bot, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AISupport() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Card className="overflow-hidden border-0 shadow-xl">
        <div className="bg-gradient-to-br from-softPink via-white to-deepPink/30 px-6 py-12 text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-white shadow-lg">
            <Bot className="h-10 w-10" />
          </div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-primary shadow-sm">
            <Sparkles className="h-4 w-4" />
            Coming Soon
          </div>
          <CardHeader className="p-0">
            <CardTitle className="text-3xl sm:text-4xl">AI Rehabilitation Assistant</CardTitle>
            <CardDescription className="mx-auto mt-4 max-w-xl text-base leading-relaxed">
              Our intelligent AI assistant is being developed to provide personalized exercise
              recommendations, real-time form guidance, motivational support, and adaptive recovery
              plans tailored to your paralysis type and progress. Stay tuned for a smarter way to
              rehabilitate.
            </CardDescription>
          </CardHeader>
        </div>

        <CardContent className="flex flex-col items-center gap-6 py-10">
          <div className="grid w-full max-w-md gap-4 text-left text-sm text-text-secondary">
            <div className="rounded-lg bg-grey p-4">
              <strong className="text-text">Personalized Plans</strong> — AI-driven exercise
              adjustments based on your daily progress.
            </div>
            <div className="rounded-lg bg-grey p-4">
              <strong className="text-text">24/7 Support</strong> — Ask questions about your
              recovery anytime, anywhere.
            </div>
            <div className="rounded-lg bg-grey p-4">
              <strong className="text-text">Caregiver Insights</strong> — Helpful tips for those
              supporting your journey.
            </div>
          </div>

          <Button asChild size="lg">
            <Link to="/dashboard">
              <ArrowLeft className="h-5 w-5" />
              Back to Dashboard
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
