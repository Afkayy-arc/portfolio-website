import type { Metadata } from "next";
import Desktop from "@/components/desktop/Desktop";
import Summary from "@/components/Summary";

export const metadata: Metadata = { title: "Muhammad Abdullah, desktop version", alternates: { canonical: "/desktop" } };

export default function DesktopPage() {
  return (
    <>
      <Desktop summary={<Summary />} />
      {/* Without JavaScript there is no desktop, so the summary becomes the page. */}
      <noscript>
        <style>{`.desktop{overflow:auto!important}#sum{display:block!important}#sum .bk{display:none}`}</style>
      </noscript>
    </>
  );
}
