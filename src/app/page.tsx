import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ArrowRight, HeartPulse, Map, Stethoscope, BookOpen, BellRing, ClipboardPlus } from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";
import Image from 'next/image';

const featureCards = [
  {
    title: "Nearby Services",
    description: "Find clinics, camps & pharmacies.",
    href: "/services",
    icon: Map,
  },
  {
    title: "Teleconsultation",
    description: "Chat with volunteer doctors.",
    href: "/consult",
    icon: Stethoscope,
  },
   {
    title: "Symptom Checker",
    description: "Analyze symptoms with AI.",
    href: "/symptom-checker",
    icon: ClipboardPlus,
  },
  {
    title: "Health Resources",
    description: "Read articles on health & wellness.",
    href: "/resources",
    icon: BookOpen,
  },
    {
    title: "Medicine Tracker",
    description: "Reminders for your prescriptions.",
    href: "/tracker",
    icon: BellRing,
  },
];

export default function Home() {
  return (
    <MainLayout title="Swasthya Sathi">
      <div className="flex flex-col p-4">
        <Card className="mb-4 overflow-hidden bg-primary/20 shadow-lg">
          <CardHeader className="p-0">
            <div className="flex items-center justify-between p-6">
                <div>
                    <CardTitle className="text-2xl font-bold text-primary-foreground">Emergency Help</CardTitle>
                    <CardDescription className="text-primary-foreground/80">
                        Need immediate assistance?
                    </CardDescription>
                </div>
                 <Button size="lg" variant="destructive" className="shrink-0 rounded-full shadow-md">
                    <HeartPulse className="mr-2 h-6 w-6" />
                    SOS
                </Button>
            </div>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {featureCards.map((feature) => (
            <Link href={feature.href} key={feature.title}>
              <Card className="flex h-full transform-gpu flex-col justify-between transition-transform duration-300 ease-in-out hover:scale-[1.02] hover:shadow-xl">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                        <feature.icon className="h-8 w-8 text-primary" />
                        <div>
                            <CardTitle>{feature.title}</CardTitle>
                            <CardDescription>{feature.description}</CardDescription>
                        </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                      <div className="flex items-center justify-end text-sm font-semibold text-primary">
                        Go <ArrowRight className="ml-1 h-4 w-4" />
                      </div>
                  </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        
        <div className="mt-6">
            <h2 className="mb-2 text-xl font-bold text-primary-foreground">Health Tip of the Day</h2>
            <Card className="overflow-hidden shadow-lg">
                <Image src="https://images.unsplash.com/photo-1576091160550-2173dba9996a?q=80&w=2070&auto=format&fit=crop" alt="Health Tip" width={600} height={200} className="w-full object-cover" data-ai-hint="medical health" />
                <CardHeader>
                    <CardTitle>Stay Hydrated</CardTitle>
                    <CardDescription>Drinking enough water is crucial for maintaining energy levels, brain function, and overall health. Aim for 8 glasses a day!</CardDescription>
                </CardHeader>
            </Card>
        </div>

      </div>
    </MainLayout>
  );
}
