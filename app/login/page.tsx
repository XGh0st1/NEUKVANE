import type { Metadata } from "next";
import { AccountPortal } from "@/components/account/AccountPortal";

export const metadata: Metadata = {
  title: "Client Portal & Member Catalog",
  description:
    "Sign in to NEUKVANE to browse the menswear catalog, select sizes, and manage saved shipping addresses.",
};

export default function LoginPage() {
  return <AccountPortal />;
}
