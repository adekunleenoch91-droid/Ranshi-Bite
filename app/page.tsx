"use client";

import SmoothScroll from "@/components/providers/SmoothScroll";
import Loader from "@/components/ui/Loader";
import Cursor from "@/components/ui/Cursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Featured from "@/components/sections/Featured";
import Story from "@/components/sections/Story";
import Ingredients from "@/components/sections/Ingredients";
import Menu from "@/components/sections/Menu";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import Process from "@/components/sections/Process";
import Partners from "@/components/sections/Partners";
import FAQ from "@/components/sections/FAQ";
import Location from "@/components/sections/Location";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Loader />
      <Cursor />
      <ScrollProgress />
      <SmoothScroll>
        <Navbar />
        <main>
          <Hero />
          <Featured />
          <Story />
          <Ingredients />
          <Menu />
          <Testimonials />
          <Gallery />
          <Process />
          <Partners />
          <FAQ />
          <Location />
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
