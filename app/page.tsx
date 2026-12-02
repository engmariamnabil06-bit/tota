import { readdir } from "node:fs/promises";
import path from "node:path";
import Hero from "@/components/Hero/Hero";
import Navbar from "@/components/Navbar/Navbar";
import About from "@/components/About/About";
import Stats from "@/components/Stats/Stats";
import Skills from "@/components/Skills/Skills";
import FadeIn from "@/components/ui/FadeIn";
import Experience from "@/components/Experience/Experience";
import Projects from "@/components/Projects/Projects";
import Services from "@/components/Services/Services";
import Certificates from "@/components/Certificates/Certificates";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer/Footer";
import BackToTop from "@/components/ui/BackToTop";
import ScrollCompanion from "@/components/ui/ScrollCompanion";
import HowIWork from "@/components/HowIWork/HowIWork";
import Testimonials from "@/components/Testimonials/Testimonials";
import { projects } from "@/data/projects";
import { getProjectImageMap } from "@/lib/projectAssets";

export default async function Home() {
  const certificateDirectory = path.join(process.cwd(), "public", "certificates");
  const certificateFiles = await readdir(certificateDirectory).catch(() => [] as string[]);
  const certificates = certificateFiles
    .filter((file) => /\.(png|jpe?g|webp|avif)$/i.test(file))
    .sort((a, b) => a.localeCompare(b))
    .map((file) => ({
      image: `/certificates/${encodeURIComponent(file)}`,
      title: file.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim(),
    }));
  const projectImages = await getProjectImageMap(projects);

  return (
    <main className="bg-[#08070d] text-white">
      <Navbar />
      <ScrollCompanion />
      <Hero />
      <FadeIn><About /></FadeIn>
      <FadeIn><Stats /></FadeIn>
      <FadeIn><Skills /></FadeIn>
      <FadeIn><Experience /></FadeIn>
      <FadeIn><Projects imagePaths={projectImages} /></FadeIn>
      <FadeIn><HowIWork /></FadeIn>
      <FadeIn><Services /></FadeIn>
      <FadeIn><Testimonials /></FadeIn>
      <FadeIn><Certificates items={certificates} /></FadeIn>
      <FadeIn><Contact /></FadeIn>
      <FadeIn><Footer /></FadeIn>
      <FadeIn><BackToTop /></FadeIn>
    </main>
  );
}
