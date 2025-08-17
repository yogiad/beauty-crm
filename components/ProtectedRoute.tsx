// components/ProtectedRoute.tsx
import { useAuth, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({ 
  children, 
  allowedRoles = ["admin", "therapist"] 
}: { 
  children: React.ReactNode;
  allowedRoles?: string[];
}) {
  const { isSignedIn } = useAuth();
  const { user } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isSignedIn) router.push("/");
    if (user && !allowedRoles.includes(user.primaryEmailAddress?.toString() || "")) {
      router.push("/unauthorized");
    }
  }, [isSignedIn, user, router]);

  if (!isSignedIn) return <div>Redirecting...</div>;
  return <>{children}</>;
}