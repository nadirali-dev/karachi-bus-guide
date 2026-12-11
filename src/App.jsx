
import { useState, useEffect } from "react";
import { categories, HOURS } from "./Routes.js";

// Images for bus categories
function getCategoryImage(cat) {
  const name = cat.title.toLowerCase();

  if (name.includes("people")) return "/images/Peoples_Bus_Service.jpg";
  if (name.includes("pink")) return "/images/Pink-bus.jpeg";
  if (name.includes("electric")) return "/images/EV-bus.jpeg";
  if (name.includes("green")) return "/images/Green Bus.jpg";
  if (name.includes("orange")) return "/images/Orange Bus.jpg";
  if (name.includes("local")) return "/images/Karachi-ki-local.jpg";

  return "/images/Peoples_Bus_Service.jpg";
}

// Homepage
function Home({ onPickCategory, onPickRoute }) {
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();

  const filteredCategories = categories.filter((cat) =>
    `${cat.title} ${cat.sub}`.toLowerCase().includes(query)
  );

  
const normalize = (value) =>
  value.toLowerCase().replace(/[^a-z0-9]/g, "");

const normalizedQuery = normalize(query);

const matchingRoutes = query
  ? categories.flatMap((cat) =>
      cat.routes
        .filter((route) => {
          const routeName = normalize(route.name);

          const otherDetails = normalize(
            `${route.from} ${route.to} ${route.stops.join(" ")}`
          );

          return (
            routeName.startsWith(normalizedQuery) ||
            otherDetails.includes(normalizedQuery)
          );
        })
        .map((route) => ({ cat, route }))
    )
  : [];


  const featured = categories
    .flatMap((cat) =>
      cat.routes
        .filter((route) => route.doubleDecker)
        .map((route) => ({ cat, route }))
    )[0];

  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">KARACHI PUBLIC TRANSPORT</span>

          <h1>
            Your city.
            <br />
            Your route.
            <br />
            <span>Know before you go.</span>
          </h1>

          <p>
            Find Karachi bus services, explore routes and check every stop
            before starting your journey.
          </p>

          <div className="search-box">
            <span className="search-icon">⌕</span>
            <input
              type="text"
              placeholder="Search bus, route or destination..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button onClick={() => setSearch("")} aria-label="Clear search">
                ×
              </button>
            )}
          </div>
        </div>

        <div className="hero-image">
          <picture>
  <source
    media="(min-width: 601px)"
    srcSet="/images/laptop-hero-img.jpg"
  />

  <img
    src="/images/karachi-buses.png"
    alt="Karachi Public Transport Buses"
  />
</picture>
          <div className="hero-image-label">
            <span>EXPLORE KARACHI</span>
            <strong>Move around with confidence.</strong>
          </div>
        </div>
      </section>

      {query && (
        <section className="search-results">
          <h2>Search results</h2>

          {matchingRoutes.length === 0 && filteredCategories.length === 0 ? (
            <p>No results found. Try another bus name or destination.</p>
          ) : (
            <>
              {matchingRoutes.slice(0, 6).map(({ cat, route }) => (
                <button
                  className="search-result"
                  key={`${cat.id}-${route.id}`}
                  onClick={() => onPickRoute(cat, route)}
                >
                  <span>
                    <strong>{route.name}</strong>
                    <small>{cat.title}</small>
                  </span>
                  <span>{route.from} → {route.to}</span>
                </button>
              ))}

              {filteredCategories.map((cat) => (
                <button
                  className="search-result"
                  key={cat.id}
                  onClick={() => onPickCategory(cat)}
                >
                  <span>
                    <strong>{cat.title}</strong>
                    <small>Explore this bus service</small>
                  </span>
                  <span>View routes →</span>
                </button>
              ))}
            </>
          )}
        </section>
      )}

      <section id="services" className="services-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EXPLORE SERVICES</span>
            <h2>Choose your bus service</h2>
            <p>Select a transport service to explore its available routes.</p>
          </div>
          <span className="service-count">
            {categories.length} SERVICES
          </span>
        </div>

        <div className="service-grid">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className="service-card"
              style={{ "--c": cat.color }}
              onClick={() => onPickCategory(cat)}
            >
              <div className="service-image">
                <img src={getCategoryImage(cat)} alt={cat.title} />
                <span className="image-arrow">↗</span>
              </div>

              <div className="service-info">
                <span className="service-label">BUS SERVICE</span>
                <h3>{cat.title}</h3>
                <p>{cat.sub}</p>
                <div className="service-bottom">
                  <span>
                    {cat.routes.filter((r) => r.running).length} active routes
                  </span>
                  <span className="view-link">Explore routes →</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {featured && (
        <section className="featured-section">
          <div className="featured-image">
            <img
              src="/images/double-decker.jpg"
              alt="Double Decker bus in Karachi"
            />
          </div>

          <div className="featured-content">
            <span className="eyebrow">SPECIAL FEATURE</span>
            <h2>Discover the Double Decker</h2>
            <p>
              Explore the featured Double Decker bus route and check its
              stops before your journey.
            </p>
            <button
              className="primary-button"
              onClick={() => onPickRoute(featured.cat, featured.route)}
            >
              Explore route →
            </button>
          </div>
        </section>
      )}

      <section id="how-it-works" className="how-section">
        <span className="eyebrow">SIMPLE & EASY</span>
        <h2>Plan your journey in 3 steps</h2>

        <div className="how-grid">
          <div className="how-card">
            <span>01</span>
            <h3>Choose a service</h3>
            <p>Select the bus service you want to travel with.</p>
          </div>

          <div className="how-card">
            <span>02</span>
            <h3>Find your route</h3>
            <p>Explore available routes and their destinations.</p>
          </div>

          <div className="how-card">
            <span>03</span>
            <h3>Check the stops</h3>
            <p>See the stops in order and plan your journey.</p>
          </div>
        </div>
      </section>
    </>
  );
}

// Back button
function BackButton({ onClick, label }) {
  return (
    <button className="back-button" onClick={onClick}>
      ← {label}
    </button>
  );
}

// Category page
function CategoryPage({ cat, onBack, onPick }) {
  return (
    <section className="inner-page" style={{ "--c": cat.color }}>
      <BackButton onClick={onBack} label="All services" />

      <div className="category-heading">
        <span className="eyebrow">BUS SERVICE</span>
        <h1>{cat.title}</h1>
        <p>{cat.sub}</p>
      </div>

      <div className="category-facts">
        <div>
          <span>FARE</span>
          <strong>{cat.fare}</strong>
        </div>
        <div>
          <span>OPERATING HOURS</span>
          <strong>{HOURS}</strong>
        </div>
      </div>

      <h2 className="inner-section-title">Available routes</h2>

      <div className="route-grid">
        {cat.routes.map((route) => (
          <button
            key={route.id}
            className="route-card"
            disabled={!route.running}
            onClick={() => onPick(route)}
          >
            <span className="route-card-top">
              <strong>{route.name}</strong>
              <span>{route.running ? "View route →" : "Inactive"}</span>
            </span>

            <span className="route-path">
              {route.running
                ? `${route.from} → ${route.to}`
                : "Not running right now"}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

// Route details
function RouteDetail({ cat, route, onBack }) {
  return (
    <section className="inner-page" style={{ "--c": cat.color }}>
      <BackButton onClick={onBack} label="Back to routes" />

      <div className="route-detail-hero">
        <span className="eyebrow">{cat.title}</span>
        <h1>{route.name}</h1>
        <p>{route.from} → {route.to}</p>

        <div className="route-badges">
          {route.pink && cat.title.toLowerCase().includes("pink") && (
  <span>Pink Bus · Women only</span>
)}
          {route.doubleDecker && <span>Double Decker</span>}
        </div>
      </div>

      <div className="route-facts">
        <div>
          <span>FARE</span>
          <strong>{cat.fare}</strong>
        </div>
        <div>
          <span>OPERATING HOURS</span>
          <strong>{HOURS}</strong>
        </div>
        <div>
          <span>TOTAL STOPS</span>
          <strong>{route.stops.length}</strong>
        </div>
      </div>

      <div className="stops-heading">
        <span className="eyebrow">YOUR JOURNEY</span>
        <h2>Route stops</h2>
        <p>Stops are listed in travel order.</p>
      </div>

      <ol className="stops-list">
        {route.stops.map((stop, index) => (
          <li
            key={`${index}-${stop}`}
            className={
              index === 0
                ? "first"
                : index === route.stops.length - 1
                  ? "last"
                  : ""
            }
          >
            <span className="stop-number">{String(index + 1).padStart(2, "0")}</span>
            <span className="stop-name">{stop}</span>
            {index === 0 && <span className="stop-tag">START</span>}
            {index === route.stops.length - 1 && (
              <span className="stop-tag">END</span>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

// Main application
export default function App() {
  const [view, setView] = useState({ cat: null, route: null });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const cat = categories.find((c) => c.id === view.cat);
  const route = cat && cat.routes.find((r) => r.id === view.route);

  const pickCategory = (category) =>
    setView({
      cat: category.id,
      route:
        category.routes.length === 1 ? category.routes[0].id : null,
    });

  const pickRoute = (category, selectedRoute) =>
    setView({ cat: category.id, route: selectedRoute.id });

  const backFromRoute = () =>
    setView(
      cat.routes.length === 1
        ? { cat: null, route: null }
        : { cat: cat.id, route: null }
    );

  return (
    <div className="app">
      <header className="site-header">
        <div className="nav-container">
          <button
            className="brand"
            onClick={() => setView({ cat: null, route: null })}
          >
            <span className="brand-icon">KBG</span>
            <span>
              <strong>Karachi Bus Guide</strong>
              <small>PUBLIC TRANSPORT DIRECTORY</small>
            </span>
          </button>

          <nav className="main-nav">
            <button onClick={() => setView({ cat: null, route: null })}>
              Home
            </button>
            <a href="#services">Bus Services</a>
            <a href="#how-it-works">How it works</a>
          </nav>
        </div>
      </header>

      <main>
        {!cat && (
          <Home
            onPickCategory={pickCategory}
            onPickRoute={pickRoute}
          />
        )}

        {cat && !route && (
          <CategoryPage
            cat={cat}
            onBack={() => setView({ cat: null, route: null })}
            onPick={(selectedRoute) => pickRoute(cat, selectedRoute)}
          />
        )}

        {cat && route && (
          <RouteDetail
            cat={cat}
            route={route}
            onBack={backFromRoute}
          />
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <strong>Karachi Bus Guide</strong>
            <p>Making public transport information easier to access.</p>
          </div>

          <p className="footer-note">
            Route information is provided for guidance. Services and routes
            may change. Please verify details before travelling.
          </p>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} Karachi Bus Guide
        </div>
      </footer>
    </div>
  );
}
