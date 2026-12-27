import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Education from "./sections/Education";
import Achievements from "./sections/Achievement";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
import GitHubActivity from "./sections/GitHubActivity";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <GitHubActivity />
        <Experience />
        <Education />
        <Achievements />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

export default App;