"use client";
import { useEffect, useState, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function StaffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);
  const isMounted = useRef(true);

  // Check if user is logged in
  useEffect(() => {
    // Mark component as mounted
    isMounted.current = true;

    const loggedIn = sessionStorage.getItem("staffLoggedIn") === "true";
    // Allow access to login page without auth
    if (!loggedIn && pathname !== "/staff") {
      router.push("/staff");
    }
    if (isMounted.current) {
      setIsLoading(false);
    }

    // Cleanup function
    return () => {
      isMounted.current = false;
    };
  }, [pathname, router]);

  if (isLoading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#0A66C2] border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-gray-500 mt-4">Loading...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}