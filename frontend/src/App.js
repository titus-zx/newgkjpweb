import React, { useState } from "react";
import "./App.css";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Schedule } from "./components/Schedule";
import { Ministries } from "./components/Ministries";
import { Events } from "./components/Events";
import { Gallery } from "./components/Gallery";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { translations } from "./mockData";

function App() {
  const [currentLang, setCurrentLang] = useState('id');

  return (
    <div className="App">
      <Header 
        currentLang={currentLang} 
        setCurrentLang={setCurrentLang}
        translations={translations}
      />
      <Hero translations={translations} currentLang={currentLang} />
      <About translations={translations} currentLang={currentLang} />
      <Schedule translations={translations} currentLang={currentLang} />
      <Ministries translations={translations} currentLang={currentLang} />
      <Events translations={translations} currentLang={currentLang} />
      <Gallery translations={translations} currentLang={currentLang} />
      <Contact translations={translations} currentLang={currentLang} />
      <Footer translations={translations} currentLang={currentLang} />
    </div>
  );
}

export default App;
