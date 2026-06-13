const menuItems = [
  {
    name: 'Coal-roasted carrots',
    description: 'Harissa yogurt, pistachio crunch, lemon oil',
    price: '$13',
  },
  {
    name: 'Handmade ricotta cavatelli',
    description: 'Wild mushroom ragu, parmesan, thyme',
    price: '$25',
  },
  {
    name: 'Crispy skin salmon',
    description: 'Charred broccolini, farro, preserved citrus',
    price: '$29',
  },
  {
    name: 'Dry-aged steak frites',
    description: 'Cafe de Paris butter, peppercorn jus, herbs',
    price: '$38',
  },
];

const highlights = [
  ['Market-led', 'Menus change with the best produce from nearby growers.'],
  ['Open-fire kitchen', 'Char, smoke, and slow heat bring depth to every plate.'],
  ['Built for gathering', 'A lively room for weeknight dinners and milestone nights.'],
];

const hours = [
  'Tuesday - Thursday, 5 PM - 10 PM',
  'Friday - Saturday, 5 PM - 11 PM',
  'Sunday brunch, 10 AM - 3 PM',
];

function Header() {
  return (
    <header className="site-header">
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Nat's Restaurant home">
          <span className="brand-mark">N</span>
          <span>Nat's</span>
        </a>
        <div className="nav-links">
          <a href="#menu">Menu</a>
          <a href="#experience">Experience</a>
          <a href="#visit">Visit</a>
        </div>
        <a className="nav-button" href="#reserve">Reserve</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">Downtown supper club</p>
        <h1>Nat's turns dinner into the best part of the day.</h1>
        <p>
          A modern neighborhood restaurant serving fire-kissed plates, bright
          seasonal sides, and cocktails made for lingering.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#reserve">Book a table</a>
          <a className="button secondary" href="#menu">See the menu</a>
        </div>
      </div>
      <div className="hero-visual" aria-label="Layered restaurant collage">
        <div className="orb orb-one"></div>
        <div className="orb orb-two"></div>
        <div className="dish-card">
          <span className="tag">Chef's pick</span>
          <strong>Smoked short rib</strong>
          <span>Potato pave, black garlic jus, pickled shallot</span>
        </div>
      </div>
    </section>
  );
}

function Highlights() {
  return (
    <section className="highlights" aria-label="Restaurant highlights">
      {highlights.map(([title, description], index) => (
        <article key={title}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </article>
      ))}
    </section>
  );
}

function Menu() {
  return (
    <section className="section menu-section" id="menu">
      <div className="section-kicker">House menu</div>
      <div className="split-heading">
        <h2>Seasonal food with a little fire.</h2>
        <p>
          Choose a few plates for the table or settle in for a full dinner.
          Every dish is built around balance, texture, and comfort.
        </p>
      </div>
      <div className="menu-list">
        {menuItems.map((item) => (
          <article className="menu-item" key={item.name}>
            <div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>
            <strong>{item.price}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="experience-card">
        <span>Private dining</span>
        <h2>A warm room for birthdays, team dinners, and family tables.</h2>
      </div>
      <div className="experience-copy">
        <p className="section-kicker">The experience</p>
        <h2>Easygoing service, polished details.</h2>
        <p>
          Nat's feels like your favorite corner table: low lights, generous
          pacing, and a team that knows when to guide and when to let the night
          unfold.
        </p>
        <a href="#visit">Plan your night</a>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section className="section visit-section" id="visit">
      <div>
        <p className="section-kicker">Visit Nat's</p>
        <h2>Find us near the market district.</h2>
      </div>
      <div className="visit-grid">
        <article>
          <h3>Hours</h3>
          {hours.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </article>
        <article>
          <h3>Address</h3>
          <p>124 Market Street</p>
          <p>Downtown District</p>
          <p>(555) 010-2410</p>
        </article>
      </div>
    </section>
  );
}

function Reservation() {
  return (
    <section className="reserve-section" id="reserve">
      <div>
        <p className="section-kicker">Reservations</p>
        <h2>Save a seat for tonight.</h2>
        <p>
          Send a request and our host team will confirm availability. For groups
          larger than six, call the restaurant directly.
        </p>
      </div>
      <form className="reserve-form" aria-label="Reservation request">
        <label>
          Name
          <input name="name" placeholder="Your name" type="text" />
        </label>
        <label>
          Date
          <input name="date" type="date" />
        </label>
        <label>
          Guests
          <select name="guests">
            <option>2 guests</option>
            <option>4 guests</option>
            <option>6 guests</option>
          </select>
        </label>
        <button type="submit">Request reservation</button>
      </form>
    </section>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Highlights />
        <Menu />
        <Experience />
        <Visit />
        <Reservation />
      </main>
      <footer className="footer">
        <strong>Nat's Restaurant</strong>
        <span>Seasonal plates. Honest drinks. A room with a pulse.</span>
      </footer>
    </>
  );
}

export default App;
