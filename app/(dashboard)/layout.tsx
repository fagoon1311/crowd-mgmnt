import AppHeader from "@/components/layout/app-header";
import AppSidebar from "@/components/layout/app-sidebar";

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    return (
        <div className="min-h-screen bg-[#F5F6F8]">
            <AppSidebar/>
            <div className="min-h-screen md:pl-60">
                <AppHeader/>
                <main className="p-6 md:p-8">{children}</main>
            </div>
        </div>
    )
}