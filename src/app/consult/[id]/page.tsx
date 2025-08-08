import { MainLayout } from "@/components/layout/main-layout";
import { ChatInterface } from "@/components/chat-interface";
import { doctors } from "@/lib/data";
import { notFound } from "next/navigation";

export default function SingleConsultPage({ params }: { params: { id: string } }) {
  const doctor = doctors.find((d) => d.id === params.id);

  if (!doctor) {
    notFound();
  }

  return (
    <MainLayout title={doctor.name} showBackButton>
      <ChatInterface doctor={doctor} />
    </MainLayout>
  );
}
