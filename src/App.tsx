import {
  Navbar,
  Hero,
  Highlights,
  Curriculum,
  ProcessTimeline,
  Faculty,
  FAQ,
  FinalCTA,
  NexusTerminal,
  Footer,
} from "./components";

export default function App() {
  return (
    <main className="bg-black min-h-screen text-zinc-200 font-sans">
      <Navbar />
      <Hero />
      <Highlights />
      <Curriculum />
      <ProcessTimeline />
      <Faculty />
      <FAQ />
      <FinalCTA />
      <NexusTerminal />
      <Footer />
    </main>
  );
}
