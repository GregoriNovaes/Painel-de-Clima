import "../css/Painel.css"

function Painel() {
    return (
        <div className="container">
            <div className="header">
                <img src="/assets/nuvens.svg" alt="Nuvens" />
                <p className="title">Clima</p>
                <img className="sun" src="/assets/Sun.svg" alt="Sol" />
            </div>

            <div className="search">
                <input type="text" name="city" id="city" placeholder="Buscar por cidade"/>
                <button type="button"></button>
            </div>
            
            <div className="widget">
                <h3>São Paulo</h3>

                <div className="separator">
                    <div className="climate">
                        <img src="/assets/Sun.svg" alt="" />
                        <p>Céu Limpo</p>
                    </div>

                    <div className="divisor"></div>

                    <div className="information">
                        <div className="temperatura box">
                            <img src="/assets/Thermometer.svg" alt="" />
                            <p>30º</p>
                        </div>

                        <div className="humidade box">
                            <img src="/assets/Humidity.svg" alt="" />
                            <p>40</p>
                        </div>

                        <div className="nuvens box">
                            <img src="/assets/Cloud.svg" alt="" />
                            <p>20</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Painel