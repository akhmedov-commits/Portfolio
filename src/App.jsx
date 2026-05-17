import { useState } from "react";
import { translations } from "./assets/translations";
import "./style.scss"
import About from './About.jsx'
import Skill from './Skills.jsx';
import Projects from './Projects.jsx';
import Contacts from './Contacts.jsx';
import Footer from './Footer.jsx';

export default function App() {

  const [lang, setLang] = useState("ru");
  const t = translations[lang];

  const toggleLang = () => {
    setLang(prev => (prev === "ru" ? "en" : "ru"));
  };


  return (
    <>
      <header className="home" id="home">
        <nav className="nav container">

          <h2 className="nav__title">{t.title}</h2>

          <div className="nav__list">

            <a className="nav__list_link" href="#home">{t.home}</a>
            <a className="nav__list_link" href="#about">{t.about}</a>
            <a className="nav__list_link" href="#skills">{t.skills}</a>
            <a className="nav__list_link" href="#projects">{t.projects}</a>
            <a className="nav__list_link" href="#contacts">{t.contact}</a>

          </div>

          <button className="lang" onClick={toggleLang}>
            {lang.toUpperCase()}
          </button>

        </nav>

        <div className="hero">
          <h1 className="hero__title">{t.title1}</h1>
          <h2 className="hero__text">{t.text}</h2>
          <span className="hero__span">{t.profi}</span>

        </div>

      </header>

      <main className="main">
        <div className="main__container">
          <div className="main__container-left">
            <img src="" alt="" />
          </div>
          <div className="main__container-right"></div>
        </div>
      </main>
      <About />
      <Skill />
      <Projects />
      <Contacts />
      <Footer />
    </>
  )
}
