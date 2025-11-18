import { Hero } from "./components/landing-page/hero";

export default function Home() {
  return (
    <main>
      <div className="bg-background-primary">Hello World</div>
      <div className="max-w-7xl mx-auto">
        <Hero />

        {/* <Header />
      <VideoExplanation />
      <Pricing />
      <FAQ /> */}
      </div>
    </main>
  );
}
