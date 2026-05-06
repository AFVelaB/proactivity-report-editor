import type { ReactNode } from "react";

interface DashboardLayoutProps {
  children?: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="grid grid-cols-2 gap-6 p-6 h-full bg-gray-100">
      {children}
    </div>
  );
}