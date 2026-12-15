import NavBar from '@/components/NavBar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className='h-[250vh]'>
      <NavBar></NavBar>
      <Hero></Hero>
      <Projects></Projects>
      <About></About>
      <Contact></Contact>
    </main>
  );
}
