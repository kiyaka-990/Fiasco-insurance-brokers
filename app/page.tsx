import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Ticker from '@/components/Ticker';
import Stats from '@/components/Stats';
import About from '@/components/About';
import Services from '@/components/Services';
import WhyUs from '@/components/WhyUs';
import Process from '@/components/Process';
import Products from '@/components/Products';
import Testimonials from '@/components/Testimonials';
import Team from '@/components/Team';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Ticker />
      <Stats />
      <About />
      <Services />
      <WhyUs />
      <Process />
      <Products />
      <Testimonials />
      <Team />
      <FAQ />
      <Contact />
      <Footer />
      <Chatbot />
    </main>
  );
}
