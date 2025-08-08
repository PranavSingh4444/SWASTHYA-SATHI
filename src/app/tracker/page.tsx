"use client";

import { useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { medicines } from "@/lib/data";
import { Bell, Clock, FileText, PlusCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function TrackerPage() {
  const [medicineList, setMedicineList] = useState(medicines);

  return (
    <MainLayout title="Medicine Tracker">
      <div className="p-4">
        <Dialog>
          <DialogTrigger asChild>
            <Button className="mb-4 w-full" size="lg">
              <PlusCircle className="mr-2 h-5 w-5" />
              Add New Medicine
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add a new medicine</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Name</Label>
                <Input id="name" placeholder="e.g. Paracetamol" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="dosage" className="text-right">Dosage</Label>
                <Input id="dosage" placeholder="e.g. 500mg" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="time" className="text-right">Time</Label>
                <Input id="time" placeholder="e.g. After Lunch" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="prescription" className="text-right">Prescription</Label>
                <Input id="prescription" type="file" className="col-span-3" />
              </div>
            </div>
            <Button>Add Medicine</Button>
          </DialogContent>
        </Dialog>

        <div className="grid gap-4">
          {medicineList.map((med) => (
            <Card key={med.id} className="shadow-md">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{med.name}</CardTitle>
                  <Bell className="h-5 w-5 text-primary" />
                </div>
                <CardDescription>{med.dosage}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="mr-2 h-4 w-4" />
                  <span>{med.time}</span>
                </div>
              </CardContent>
              {med.prescription && (
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    <FileText className="mr-2 h-4 w-4" />
                    View Prescription
                  </Button>
                </CardFooter>
              )}
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
