import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import LeToit from "@/components/LeToit";
import Manifeste from "@/components/Manifeste";
import Parts from "@/components/Parts";
import Excerpts from "@/components/Excerpts";
import Author from "@/components/Author";
import Acquire from "@/components/Acquire";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LeToit />
        <Manifeste />
        <Parts />
        <Excerpts />
        <Author />
        <Acquire />
      </main>
      <Footer />
    </>
  );
}
