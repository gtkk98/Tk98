import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* pt-16 matches the Navbar height so content doesn't get hidden under it */}
      <main className="pt-16 max-w-7xl mx-auto">
        <Hero />
      </main>
    </div>
  );
}

export default App;