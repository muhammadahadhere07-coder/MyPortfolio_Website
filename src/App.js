import React from "react";
import Navbar from "./components/Navbar";
import Portfolio from "./components/Portfolio";
import Footer from "./components/Footer";
import "./index.css";
import "./style.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Portfolio />
      </main>
      <Footer />
    </div>
  );
}

export default App;
