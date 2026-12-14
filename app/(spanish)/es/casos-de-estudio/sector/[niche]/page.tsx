import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { NicheCasePage } from "@/components/niche-case-page";
import {
  buildNicheCaseMetadata,
  getNicheCaseBySlug,
  NICHE_CASE_IDS,
  NICHE_CASES,
} from "@/lib/niche-cases";

type NicheRouteProps = {
  params: Promise<{ niche: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return NICHE_CASE_IDS.map((id) => ({ niche: NICHE_CASES[id].slug.es }));
}

export async function generateMetadata({ params }: NicheRouteProps): Promise<Metadata> {
  const { niche } = await params;
  const def = getNicheCaseBySlug("es", niche);
  if (!def) notFound();
  return buildNicheCaseMetadata(def, "es");
}

export default async function SpanishNicheCasePage({ params }: NicheRouteProps) {
  const { niche } = await params;
  const def = getNicheCaseBySlug("es", niche);
  if (!def) notFound();
  return <NicheCasePage niche={def} locale="es" />;
}
