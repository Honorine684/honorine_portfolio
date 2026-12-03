'use client';
import { useRevealAll } from './motion';
import Background from './Background';
import Header from './Header';
import Hero from './Hero';
import Projects from './Projects';
import Journey from './Journey';
import Stack from './Stack';
import Contact, { Footer } from './Contact';

// captures : { [slug]: { desktop?, mobile?, mobileDark? } } détectées au build dans public/projects/
export default function Portfolio({ captures }) {
  useRevealAll();
  return (
    <>
      <Background />
      <Header />
      <main id="top">
        <Hero captures={captures} />
        <Projects captures={captures} />
        <Journey />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
