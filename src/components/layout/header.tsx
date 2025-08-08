"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

type HeaderProps = {
  title: string;
  showBackButton?: boolean;
  actions?: React.ReactNode;
};

export function Header({ title, showBackButton = false, actions }: HeaderProps) {
  const router = useRouter();

  const isSwasthyaSathi = title === "Swasthya Sathi";

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm">
      <div className="flex items-center gap-2">
        {showBackButton && (
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => router.back()}
          >
            <ChevronLeft className="h-5 w-5" />
            <span className="sr-only">Back</span>
          </Button>
        )}
         {isSwasthyaSathi ? (
          <h1 className="text-2xl font-extrabold tracking-tight uppercase text-red-600" style={{textShadow: '1px 1px 2px rgba(0,0,0,0.3)'}}>
            {title}
          </h1>
        ) : (
          <h1 className="text-xl font-bold text-primary-foreground">{title}</h1>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </header>
  );
}
