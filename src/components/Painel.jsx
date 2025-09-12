import { useState, useEffect } from "react"
import "../css/Painel.css"

function Painel() {
    const [city, setCity] = useState("")
    const [weather, setWeather] = useState({})
    const [imagem, setImagem] = useState("/assets/")

    const searchCityWeather = async () => {
        const fullAPI = `${import.meta.env.VITE_API_URL}q=${city}&appid=${import.meta.env.VITE_API_KEY}&lang=pt_br&units=metric`

        try {
            const response = await fetch(fullAPI)
            let data = await response.json()

            if (data.cod > 201) {
                data = {};
            }

            setWeather(data)
        }  catch (error) {
            setWeather({})
        }
    }

    useEffect(() => {
        if (Object.keys(weather).length > 0) {
            const description = weather.weather[0].description

            if (description.includes("limpo")) {
                setImagem("/assets/Sun.svg")
            } else if (description.includes("algumas")) {
                setImagem("/assets/Partly-Cloudy-Day.svg")
            } else if (description.includes("nublado")) {
                setImagem("/assets/Clouds.svg")
            } else if (description.includes("neve")) {
                setImagem("/assets/Snow.svg")
            } else if (description.includes("chuva")) {
                setImagem("/assets/Rain.svg")
            } else if (description.includes("trovoada")) {
                setImagem("/assets/Storm.svg")
            }
        }

    }, [weather])

    return (
        <div className="container">
            <div className="header">
                <img src="/assets/nuvens.svg" alt="Nuvens" />
                <p className="title">Clima</p>
                <img className="sun" src="/assets/Sun.svg" alt="Sol" />
            </div>

            <div className="search">
                <input type="text" name="city" id="city" onChange={(e) => setCity(e.target.value)} onKeyDown={(t) => {if (t.key === "Enter") searchCityWeather()}} placeholder="Buscar por cidade"/>
                <button type="button" onClick={searchCityWeather}></button>
            </div>
            
            <div className="widget">
                {
                    Object.keys(weather).length > 0 ? (
                        <>
                            <h3>{weather.name}</h3>

                            <div className="separator">
                                <div className="climate">
                                    <img src={imagem} alt="Clima atual" />
                                    <p>{weather.weather[0].description}</p>
                                </div>

                                <div className="divisor"></div>

                                <div className="information">
                                    <div className="temperatura box">
                                        <img src="/assets/Thermometer.svg" alt="" />
                                        <p>{Math.floor(weather.main.temp)}º</p>
                                    </div>

                                    <div className="humidade box">
                                        <img src="/assets/Humidity.svg" alt="" />
                                        <p>{weather.main.humidity}</p>
                                    </div>

                                    <div className="nuvens box">
                                        <img src="/assets/Cloud.svg" alt="" />
                                        <p>{weather.clouds.all}</p>
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="notFound">
                            <img src="/assets/Windsock.svg" alt="" />
                            <p>
                                <b>Cidade não informada ou não encontrada</b> <br />
                                tente informando uma cidade válida.
                            </p>
                        </div>
                    )
                }
            </div>
        </div>
    )
}

export default Painel