import './About.css';

function About() {
  return (
    <div className="about-container">
      <h1 className="about-title">Apie aplikaciją</h1>
      <div className="about-content">
        <p className="about-text">
          Tai yra moderni užduočių tvarkymo aplikacija, sukurta naudojant React.
        </p>
        <p className="about-text">
          Aplikacija leidžia:
        </p>
        <ul className="about-features">
          <li>Pridėti naujas užduotis</li>
          <li>Pažymėti užduotis kaip atliktas</li>
          <li>Ištrinti užduotis</li>
        </ul>
        <p className="about-text">
          Visos užduotys išsaugomos naršyklės atmintyje.
        </p>
      </div>
    </div>
  )
}

export default About;