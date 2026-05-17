import "./about.scss";
import profile from "../public/photo_2026-04-17_21-15-56.jpg";

export default function About() {

    return (
        <>
            <section className="about" id="about">
                <div className="about__container">

                    <div className="about__image">
                        <img src={profile} alt="profile" />
                    </div>

                    <div className="about__info">

                        <h1>Жахонгир Ахмедов</h1>
                        <h3>Front-end разработчик</h3>

                        <ul>

                            <li>
                                <span className="dot"></span>
                                <b>Адрес:</b><p>Яшнабадский район, город Ташкент, Республика Узбекистан.</p>
                            </li>
                            <li>
                                <span className="dot"></span>
                                <b>Возраст:</b><p>16</p>
                            </li>
                            <li>
                                <span className="dot"></span>
                                <b>Пол:</b><p>Мужской</p>
                            </li>

                        </ul>
                    </div>


                </div>
            </section>
        </>
    );

}