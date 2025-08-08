import { MainLayout } from "@/components/layout/main-layout";
import { HealthMap } from "@/components/health-map";

export default function ServicesPage() {
  return (
    <MainLayout title="Nearby Health Services">
      <div className="h-[calc(100vh-8rem)]">
        <HealthMap />
      </div>
    </MainLayout>
  );
}
