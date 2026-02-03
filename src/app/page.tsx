import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import Dock from "@/components/Dock";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import Team from "@/components/Team";
import Connection from "@/components/Connection";
import ContactPage from "@/components/ContactPage";
import VideoShorts from "@/components/VideoShorts";
import ROICalculator from "@/components/ROICalculator";
import FounderStory from "@/components/FounderStory";
import DionAI from "@/components/DionAI";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen text-white">
      <Hero />
      <DionAI/>
      <FounderStory/>
      <Projects />
      <Testimonials />
      <Blog />
      <Skills />
      <Timeline />
      <Dock />
      <VideoShorts/>
      <ROICalculator/>
      <Team/>
      <Connection/>
      <ContactPage/>
      
    </main>
  );
}
