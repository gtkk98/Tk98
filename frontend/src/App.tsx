import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-16 max-w-7xl mx-auto">
        <Hero />
        <Skills />
      </main>
    </div>
  );
}

export default App;