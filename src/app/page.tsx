import { AngularLab } from "@/components/AngularLab";
import { CallToAction } from "@/components/CallToAction";
import { Es6Playground } from "@/components/Es6Playground";
import { FAQ } from "@/components/FAQ";
import { FunChallenges } from "@/components/FunChallenges";
import { Hero } from "@/components/Hero";
import { ModuleGrid } from "@/components/ModuleGrid";
import { ResourceLibrary } from "@/components/ResourceLibrary";
import { RoadmapTimeline } from "@/components/RoadmapTimeline";
import { modules } from "@/data/modules";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 py-16 sm:px-10 lg:px-12">
      <Hero />
      <ModuleGrid modules={modules} />
      <Es6Playground />
      <AngularLab />
      <RoadmapTimeline />
      <FunChallenges />
      <ResourceLibrary />
      <FAQ />
      <CallToAction />
    </main>
  );
}
