import type { Metadata } from "next";
import { SiteDocument } from "@/components/SiteDocument";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata("pt");

export default function PtLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="pt">{children}</SiteDocument>;
}
