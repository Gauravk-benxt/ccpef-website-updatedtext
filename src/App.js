import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Pillars from './components/Pillars';
import Projects from './components/Projects';
import Leadership from './components/Leadership';
import Events from './components/Events';
import Newsletter from './components/Newsletter';
import Join from './components/Join';
import Allies from './components/Allies';
// import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '');

  if (
    currentPath === '/events' ||
    currentPath === '/newsletter' ||
    currentPath === '/contact' ||
    currentPath === '/about' ||
    currentPath === '/projects'
  ) {
    return (
      <div className="site">
        <Navbar />
        <main>
          {currentPath === '/events' ? (
            <Events showAll />
          ) : currentPath === '/newsletter' ? (
            <Newsletter />
          ) : currentPath === '/contact' ? (
            <Contact />
          ) : currentPath === '/about' ? (
            <Leadership />
          ) : (
            <Projects />
          )}
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="site">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Pillars />
        <Projects />
        {/* <Documentary /> */}
        <Leadership compact />
        <Events />
        <Join />
        {/* <Faq /> */}
        <Allies />
      </main>
      <Footer />
    </div>
  );
}

export default App;
