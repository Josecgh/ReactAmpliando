import "./HomePage.css";
import logo from "../assets/pokemon-logo.webp"
function HomePage() {
  return (
    <section id="home-page">
        <h1 className="title">Bienvenido</h1>
        <img src={logo} alt="Pokemon logo" className="logo" />
        <h2 className="link">Entrar</h2>
    </section>
  )
}

export default HomePage