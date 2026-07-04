import { Link } from "react-router-dom";
import { Activity, ArrowRight, Bot, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: Activity,
    title: "Guided Exercises",
    description:
      "Follow a structured 30-day recovery program with 300 progressive exercises designed for paralysis rehabilitation.",
  },
  {
    icon: Bot,
    title: "AI Support",
    description:
      "Get personalized guidance and motivation from our AI rehabilitation assistant.",
  },
  {
    icon: Stethoscope,
    title: "Doctor Consultation",
    description:
      "Connect with healthcare professionals for expert advice and personalized recovery planning.",
  },
];

export default function Home() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-softPink via-white to-grey">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-deepPink/40 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-softPink blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-6 inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-medium text-primary shadow">
                AI Powered Rehabilitation Platform
              </span>

              <h1 className="text-5xl font-extrabold leading-tight lg:text-7xl">
                Empowering Recovery,
                <span className="block text-primary">
                  Restoring Independence
                </span>
              </h1>

              <p className="mt-6 text-xl text-text-secondary">
                Helping paralysis and stroke patients recover through guided
                exercises, AI support, doctor consultation, and progress
                tracking.
              </p>

              <div className="mt-8 flex gap-4">
                <Button asChild size="lg">
                  <Link to="/auth">
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>

                <Button asChild variant="outline" size="lg">
                  <Link to="/exercises">View Recovery Program</Link>
                  </Button>
              </div>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef"
                alt="Recovery"
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-6 md:grid-cols-4">
            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="text-4xl font-bold text-primary">500+</h3>
                <p>Patients Supported</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="text-4xl font-bold text-primary">300+</h3>
                <p>Recovery Exercises</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="text-4xl font-bold text-primary">24/7</h3>
                <p>AI Guidance</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="text-4xl font-bold text-primary">50+</h3>
                <p>Healthcare Experts</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold">
            Everything You Need For Recovery
          </h2>

          <p className="mt-4 text-lg text-text-secondary">
            A complete ecosystem for rehabilitation and recovery.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="shadow-lg">
              <CardHeader>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-softPink text-primary">
                  <feature.icon className="h-6 w-6" />
                </div>

                <CardTitle>{feature.title}</CardTitle>

                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <Button asChild variant="ghost">
                  <Link to="/auth">
                    Explore
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-4xl font-bold">How HopeMove Works</h2>

          <div className="mt-12 grid gap-8 md:grid-cols-4">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold">1. Register</h3>
                <p>Create your recovery profile.</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold">2. Assessment</h3>
                <p>Understand your rehabilitation needs.</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold">3. Daily Exercises</h3>
                <p>Follow guided recovery programs.</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold">4. Track Progress</h3>
                <p>Monitor your improvement.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-white">
            Start Your Recovery Journey Today
          </h2>

          <p className="mt-4 text-lg text-white">
            Join HopeMove and take the first step toward recovery.
          </p>

          <Button
            asChild
            size="lg"
            variant="secondary"
            className="mt-8"
          >
            <Link to="/auth">Create Your Account</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}