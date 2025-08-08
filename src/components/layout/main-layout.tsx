import type { ReactNode } from "react";
import { BottomNav } from "./bottom-nav";
import { Header } from "./header";

type MainLayoutProps = {
  children: ReactNode;
  title: string;
  showBackButton?: boolean;
  actions?: React.ReactNode;
};

export function MainLayout({
  children,
  title,
  showBackButton,
  actions,
}: MainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header title={title} showBackButton={showBackButton} actions={actions} />
      <main className="flex-1 pb-20">{children}</main>
      <BottomNav />
    </div>
  );
}
