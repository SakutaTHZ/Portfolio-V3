import { useCallback, useState } from "react";
import PageTemplate from "./pages/PageTemplate";
import Preloader from "./components/Preloader";
import PortfolioTerminal from "./components/PortfolioTerminal";
import GatoJumpscare from "./components/GatoJumpscare";
import SectionTimeline from "./components/SectionTimeline";
import Hero from "./components/landing/Hero";
import Studio from "./components/landing/Studio";
import { prefersReducedMotion } from "./hooks/hooks";
import InstallPrompt from "./components/InstallPrompt";

export default function App() {
  const [ready, setReady] = useState(() =>
    typeof window !== "undefined" ? prefersReducedMotion() : false
  );
  const finish = useCallback(() => setReady(true), []);

  return (
    <PageTemplate ready={ready}>
      <InstallPrompt />
      {!ready && <Preloader onDone={finish} />}
      <Hero ready={ready} />
      <Studio />
      {ready && <PortfolioTerminal />}
      {ready && <GatoJumpscare />}
      {ready && <SectionTimeline />}
    </PageTemplate>
  );
}
