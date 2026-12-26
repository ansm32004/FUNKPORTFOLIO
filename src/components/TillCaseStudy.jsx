import Link from "next/link";
import { ArrowLeft } from "lucide-react";

// Till is a self-contained, heavily interactive page (physics toys, sliders,
// its own fonts and palette), so it is rendered as-is in a full-screen frame
// rather than re-styled into the portfolio's paper theme.
export default function TillCaseStudy() {
  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#d9f24f]">
      <iframe
        src="/case-study/till/content"
        title="Till — product design case study"
        className="block h-full w-full border-0"
      />
      <Link
        href="/#work"
        className="fixed bottom-4 left-4 z-50 inline-flex items-center gap-2 rounded-full bg-[#15120f] px-4 py-2.5 text-[13px] font-medium text-white shadow-lg transition-transform hover:-translate-y-0.5"
      >
        <ArrowLeft className="h-4 w-4" />
        Portfolio
      </Link>
    </div>
  );
}
