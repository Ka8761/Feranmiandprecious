import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DateMarquee from "@/components/DateMarquee";
import ScrollLines from "@/components/ScrollLines";
// import OurStory from "@/components/OurStory";
import Details from "@/components/Details";
import Schedule from "@/components/Schedule";
import Gallery from "@/components/Gallery";
import LoveNotes from "@/components/LoveNotes";
import Rsvp from "@/components/Rsvp";
import Gifts from "@/components/Gifts";
import LoveQuote from "@/components/LoveQuote";
import Footer from "@/components/Footer";
import Directions from "@/components/Directions";

export default function Home() {
  return (
    <div className="relative">
      <ScrollLines />
      <Navbar />
      <main>
        <Hero />
        <DateMarquee />
        {/* <OurStory /> */}
        <Details />
          <Directions />
                <Schedule />
        <Gallery />
        <LoveNotes />
        <Rsvp />
        <Gifts />
      </main>
      <LoveQuote />
      <Footer />
    </div>
  );
}