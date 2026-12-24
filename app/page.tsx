import Desktop from "@/components/desktop/Desktop";
import Summary from "@/components/Summary";

export default function Home() {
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
