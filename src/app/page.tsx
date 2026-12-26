import { Hero } from '@/sections/Hero';
import { Projects } from '@/sections/Projects';
import { Stack } from '@/sections/Stack';
import { About } from '@/sections/About';
import { Contact } from '@/sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Stack />
      <About />
      <Contact />
    </>
  );
}
