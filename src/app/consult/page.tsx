import Link from "next/link";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Stethoscope, Video } from "lucide-react";
import { doctors } from "@/lib/data";

export default function ConsultPage() {
  return (
    <MainLayout title="Teleconsultation">
      <div className="p-4">
        <p className="mb-4 text-center text-muted-foreground">
          Connect with our volunteer doctors for a consultation.
        </p>
        <div className="grid gap-4">
          {doctors.map((doctor) => (
            <Card key={doctor.id} className="shadow-md">
              <CardContent className="flex items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16 border-2 border-primary">
                    <AvatarImage src={doctor.avatar} alt={doctor.name} data-ai-hint="doctor portrait" />
                    <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-lg font-bold text-primary-foreground">{doctor.name}</h3>
                    <p className="text-muted-foreground">{doctor.specialty}</p>
                    <div className="mt-1 flex items-center gap-2 text-sm">
                      <span className={`h-2 w-2 rounded-full ${doctor.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                      <span>{doctor.isOnline ? "Online" : "Offline"}</span>
                    </div>
                  </div>
                </div>
                <Link href={`/consult/${doctor.id}`} passHref>
                  <Button disabled={!doctor.isOnline}>
                    <Stethoscope className="mr-2 h-4 w-4" />
                    Chat
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
