import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function ProfilePage() {
  return (
    <MainLayout title="My Profile">
      <div className="p-4 space-y-6">
        <Card className="shadow-md">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center space-y-4">
              <Avatar className="h-24 w-24 border-4 border-primary">
                <AvatarImage src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1780&auto=format&fit=crop" alt="User" data-ai-hint="profile picture" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
              <div className="text-center">
                <h2 className="text-2xl font-bold">Aaradhya Patil</h2>
                <p className="text-muted-foreground">aaradhya.patil@example.com</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Medical Information</CardTitle>
                <CardDescription>This information is vital in case of an emergency.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid gap-2">
                    <Label htmlFor="blood-type">Blood Type</Label>
                    <Input id="blood-type" defaultValue="O+"/>
                </div>
                <Separator />
                <div className="grid gap-2">
                    <Label htmlFor="emergency-contact-1">Emergency Contact 1</Label>
                    <Input id="emergency-contact-1" placeholder="Name and phone number" defaultValue="Rohan Patil - 123-456-7890"/>
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="emergency-contact-2">Emergency Contact 2</Label>
                    <Input id="emergency-contact-2" placeholder="Name and phone number"/>
                </div>
            </CardContent>
        </Card>
        
        <Button className="w-full" size="lg">Save Changes</Button>
      </div>
    </MainLayout>
  );
}
