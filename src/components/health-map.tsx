"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Hospital, Pill, Tent } from "lucide-react";
import { healthServices } from "@/lib/data";

export function HealthMap() {
  return (
    <div className="relative h-full w-full">
      <Image
        src="https://images.unsplash.com/photo-1588554339649-11a5c0a1372b?q=80&w=2070&auto=format&fit=crop"
        alt="Map of nearby health services"
        layout="fill"
        objectFit="cover"
        className="opacity-50"
        data-ai-hint="street map"
      />
      <div className="absolute inset-0 flex flex-col p-4">
        <Card className="mb-4 bg-background/90 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex gap-2">
              <Input placeholder="Search for a location..." />
              <Button>Search</Button>
            </div>
            <div className="mt-2 flex items-center justify-center gap-4">
                <Button variant="ghost" className="flex-col h-auto">
                    <Hospital className="w-6 h-6 text-red-500" />
                    <span className="text-xs">Clinics</span>
                </Button>
                <Button variant="ghost" className="flex-col h-auto">
                    <Pill className="w-6 h-6 text-blue-500" />
                    <span className="text-xs">Pharmacies</span>
                </Button>
                <Button variant="ghost" className="flex-col h-auto">
                    <Tent className="w-6 h-6 text-green-500" />
                    <span className="text-xs">Camps</span>
                </Button>
            </div>
          </CardContent>
        </Card>
        <Card className="flex-1 overflow-y-auto bg-background/90 backdrop-blur-sm">
            <CardContent className="p-0">
                <div className="p-4">
                    <h2 className="text-lg font-semibold">Services Near You</h2>
                </div>
                <Separator />
                <ul className="divide-y">
                    {healthServices.map(service => (
                        <li key={service.id} className="p-4 flex items-center justify-between hover:bg-muted/50 cursor-pointer">
                            <div className="flex items-center gap-4">
                                <MapPin className="h-5 w-5 text-primary" />
                                <div>
                                    <p className="font-semibold">{service.name}</p>
                                    <p className="text-sm text-muted-foreground">{service.type}</p>
                                </div>
                            </div>
                            <Button variant="outline" size="sm">View</Button>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
