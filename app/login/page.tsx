import GuestGuard from "@/components/auth/guest-guard";
import LoginForm from "@/components/auth/login-form";

export default function LoginPage(){
    return (
        <GuestGuard>
        <main className="flex min-h-screen items-center justify-center bg-[#F5F6F8] P-4">
            <LoginForm/>
        </main>
        </GuestGuard>
    )
}