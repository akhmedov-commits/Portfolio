import "./contacts.scss"

export default function Contacts() {
    return (
        <>
            <section className="contacts" id="contacts">
                <div className="contacts__container">
                    <h2 className="contacts__title">Мои контакты</h2>
                    <div className="contacts__info">
                        <ul>
                            <li>
                                <span className="dot"></span>
                                <b>Телеграм:</b><p>@Akhm_dov</p>
                            </li>
                            <li>
                                <span className="dot"></span>
                                <b>Электронная почта:</b><p>akhmedovjahongir250@gmail.com</p>
                            </li>
                            <li>
                                <span className="dot"></span>
                                <b>Номер телефона:</b><p>+998(33)121-07-57</p>
                            </li>

                        </ul>
                    </div>
                </div>
            </section>
        </>
    )
}
