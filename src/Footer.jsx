import "./footer.scss"

const Footer = () => {

    return (
        <footer className="footer">
            <div className="footer__container">

                <div className="footer__brand">
                    <h2 className="footer__name">Akhmedov</h2>
                    <p className="footer__tag">Front-end developer</p>
                </div>

                <div className="footer__contacts">
                    <ul>
                        <li>Телеграм: @Akhm_dov</li>
                        <li>Электронная почта: akhmedovjahongir250@gmail.com</li>
                        <li>Номер телефона: +998(33)121-07-57</li>
                    </ul>
                </div>

            </div>

            <div className="footer__bottom">
                <p>© 2026 Akhmedov's Portfolio. All rights reserved.</p>
            </div>
        </footer>
    )
}

export default Footer
