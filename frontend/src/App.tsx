import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* The <main> tag will hold our sections. 
        pt-20 adds padding-top so the fixed navbar doesn't cover content 
      */}
      <main className="pt-20 px-4 max-w-7xl mx-auto">
        <div className="h-screen flex items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl">
          <h1 className="text-3xl font-bold">Hero Section Placeholder</h1>
        </div>
      </main>
    </div>
  );
}

export default App;