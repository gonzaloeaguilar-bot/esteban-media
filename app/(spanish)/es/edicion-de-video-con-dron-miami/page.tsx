import {
  buildSpanishNicheMetadata,
  SpanishNichePage,
} from "@/components/spanish-niche-page";
import Link from "next/link";

import { CaseStudyRail } from "@/components/case-study-rail";

const slug = "edicion-de-video-con-dron-miami";

export const metadata = buildSpanishNicheMetadata(slug);

export default function Page() {
  return (
    <SpanishNichePage
      slug={slug}
      showcase={
        <>
          <CaseStudyRail ids={["banacol"]} locale="es" source="drone_service_case_es" />
          <p className="mt-6 text-sm leading-6 text-[#252a2d]">
            ¿También necesitas el vuelo? El material de dron es volado por un piloto aliado con licencia FAA Part 107.{" "}
            <Link
              href="/es/videografia-con-dron-fort-lauderdale"
              data-cta="drone_editing_to_drone_ftl_es"
              className="font-medium text-[#9f3c27] underline underline-offset-4"
            >
              Ver videografía con dron en Fort Lauderdale
            </Link>
          </p>
        </>
      }
    />
  );
}
