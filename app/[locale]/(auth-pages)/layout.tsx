import { ReactNode } from "react";
import { AuthGate } from "@/components/auth/AuthGate";

const AuthLayout = async ({
  children,
}: Readonly<{
  children: ReactNode;
}>) => {
  return <AuthGate>{children}</AuthGate>;
};
export default AuthLayout;
