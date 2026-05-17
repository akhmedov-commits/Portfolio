import porsche from "../public/Снимок экрана 2026-05-10 214117.png";
import perfume from "../public/Снимок экрана 2026-05-10 214047.png";
import mountain from "../public/Снимок экрана 2026-05-10 214101.png";
import clothing from "../public/Снимок экрана 2026-05-10 213643.png";
import brutalism from "../public/Снимок экрана 2026-05-10 213950.png";
import "./projects.scss";



export default function Projects() {
    return (
        <>

            <section className="projects" id="projects">



                <div className="projects__container">

                    <div className="projects__title">
                        <h1>Мои проекты</h1>
                    </div>

                    <div className="projects__cards">

                        <div className="projects__card">
                            <img src={porsche} alt="" />
                            <div className="projects__card_info">
                                <a href="https://akhmedov-commits.github.io/Porsche/" className="projects__card_info-link" target="_blank" rel="noopener noreferrer">Porsche</a>
                            </div>
                        </div>

                        <div className="projects__card">
                            <img src={perfume} alt="" />
                            <div className="projects__card_info">
                                <a href="https://akhmedov-commits.github.io/Perfume/" className="projects__card_info-link" target="_blank" rel="noopener noreferrer">Perfume</a>
                            </div>
                        </div>

                        <div className="projects__card">
                            <img src={mountain} alt="" />
                            <div className="projects__card_info">
                                <a href="https://akhmedov-commits.github.io/Mountain/" className="projects__card_info-link" target="_blank" rel="noopener noreferrer">Mountain</a>
                            </div>
                        </div>

                        <div className="projects__card">
                            <img src={clothing} alt="" />
                            <div className="projects__card_info">
                                <a href="https://akhmedov-commits.github.io/Clothing/" className="projects__card_info-link" target="_blank" rel="noopener noreferrer">Clothing</a>
                            </div>
                        </div>

                        <div className="projects__card">
                            <img src={brutalism} alt="" />
                            <div className="projects__card_info">
                                <a href="https://akhmedov-commits.github.io/Brutalism/" className="projects__card_info-link" target="_blank" rel="noopener noreferrer">Brutalism</a>
                            </div>
                        </div>

                    </div>

                </div>
            </section>

        </>
    )
}
