import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects"; // Assuming you saved the Projects component
import ChatBot from "./components/ChatBot";
import Joureny from "./components/Journey";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-16 max-w-7xl mx-auto">
        <Hero />
        <Skills />
        <Projects />
        <Joureny/>
        <Contact/>
      </main>

      {/* Add the global ChatBot here */}
      <ChatBot />
    </div>
  );
}

export default App;