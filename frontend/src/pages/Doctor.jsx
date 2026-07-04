import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Stethoscope, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Doctor() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Card className="overflow-hidden border-0 shadow-xl">
        <div className="bg-gradient-to-br from-primary/10 via-white to-softPink px-6 py-12 text-center">
          <div className="mx-auto mb-6 flex h-32 w-32 items-center justify-center rounded-full bg-softPink shadow-inner">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-white">
              <Stethoscope className="h-12 w-12" />
            </div>
          </div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-white">
            Coming Soon
          </div>
          <CardHeader className="p-0">
            <CardTitle className="text-3xl sm:text-4xl">Talk To Doctor</CardTitle>
            <CardDescription className="mx-auto mt-4 max-w-xl text-base leading-relaxed">
              Connect with licensed rehabilitation specialists and neurologists through secure video
              consultations. Get expert medical advice, review your exercise progress, and receive
              personalized treatment recommendations — all from the comfort of your home.
            </CardDescription>
          </CardHeader>
        </div>

        <CardContent className="flex flex-col items-center gap-6 py-10">
          <div className="grid w-full max-w-md gap-4 text-left text-sm text-text-secondary">
            <div className="flex items-start gap-3 rounded-lg bg-grey p-4">
              <Video className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <strong className="text-text">Video Consultations</strong>
                <p className="mt-1">Speak face-to-face with qualified doctors via secure video calls.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg bg-grey p-4">
              <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <strong className="text-text">Easy Scheduling</strong>
                <p className="mt-1">Book appointments that fit your recovery routine.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg bg-grey p-4">
              <Stethoscope className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <strong className="text-text">Progress Reviews</strong>
                <p className="mt-1">Doctors can review your exercise data and adjust your plan.</p>
              </div>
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
