import { cookies } from "next/headers";
import { SESSION_COOKIE_NAME, validateSessionToken } from "@/lib/auth";
import { getVisibility } from "@/lib/visibility";
import CaseStudyGate from "@/components/CaseStudyGate";
import TillCaseStudy from "@/components/TillCaseStudy";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Till — Money That Lasts the Month | Product Design Case Study",
  description:
    "A product design case study for Till, a money app concept that helps teenagers aged 16 to 19 see how far their money goes, using a 3D coin purse character as a gauge.",
};

export default async function TillCaseStudyPage() {
  const cookieStore = await cookies();
  const isAdmin = Boolean(validateSessionToken(cookieStore.get(SESSION_COOKIE_NAME)?.value));
  const visibility = await getVisibility();
  const isVisible = visibility["till"] !== false;

  return (
    <CaseStudyGate
      slug="till"
      title="Till — Money That Lasts the Month"
      isVisible={isVisible}
      isAdmin={isAdmin}
    >
      <TillCaseStudy />
    </CaseStudyGate>
  );
}
