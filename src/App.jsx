import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between min-w-screen cursor-default">
      <Header />
      <Hero />
      <Footer />
    </div>
  );
}

export default App;