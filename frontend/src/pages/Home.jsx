
import { useState } from "react";
import {
  Search,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Clock,
  Star,
  CheckCircle2,
  Users,
  BriefcaseBusiness,
  IndianRupee,
  ArrowUpRight,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";
import { services, workers } from "../data/siteData";

function Home() {
  // State for the search fields.
  const [searchText, setSearchText] = useState("");
  const [location, setLocation] = useState("");

  // State for the service category filter.
  const [activeFilter, setActiveFilter] = useState("All");

  // Filter the service cards based on the user's search.
  const filteredServices = services.filter((service) => {
    return service.name.toLowerCase().includes(searchText.toLowerCase());
  });

  // Filter the worker cards based on the selected category.
  const filteredWorkers = workers.filter((worker) => {
    return (
      activeFilter === "All" ||
      worker.profession === activeFilter
    );
  });

  // Scroll to the service section when the search form is submitted.
  const handleSearch = (event) => {
    event.preventDefault();
    document.getElementById("services")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      <Navbar />

      <main>
        {/* ================= HERO SECTION ================= */}
        <section className="hero" id="home">
          <div className="hero-decoration hero-decoration-one"></div>
          <div className="hero-decoration hero-decoration-two"></div>

          <div className="container hero-layout">
            <div className="hero-content">
              <div className="hero-label">
                <span className="live-dot"></span>
                YOUR LOCAL SERVICE MARKETPLACE
              </div>

              <h1>
                Find the right
                <span className="highlight-text"> skilled worker </span>
                for every job.
              </h1>

              <p className="hero-description">
                From fixing a leaking tap to building your dream home,
                discover skilled professionals you can trust.
              </p>

              {/* Search form: currently frontend-only demo */}
              <form className="hero-search" onSubmit={handleSearch}>
                <div className="search-field">
                  <Search size={21} />
                  <div>
                    <label htmlFor="service-search">What service?</label>
                    <input
                      id="service-search"
                      type="text"
                      placeholder="Electrician, plumber..."
                      value={searchText}
                      onChange={(e) => setSearchText(e.target.value)}
                    />
                  </div>
                </div>

                <div className="search-divider"></div>

                <div className="search-field">
                  <MapPin size={21} />
                  <div>
                    <label htmlFor="location-search">Your location</label>
                    <input
                      id="location-search"
                      type="text"
                      placeholder="Enter city or area"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>
                </div>

                <button type="submit" className="search-button">
                  Search <ArrowRight size={18} />
                </button>
              </form>

              <div className="hero-trust">
                <div className="trust-avatars">
                  <span>R</span>
                  <span>S</span>
                  <span>M</span>
                  <span>+</span>
                </div>
                <p>
                  <strong>Skilled professionals</strong>
                  <br />
                  for everyday needs
                </p>
              </div>
            </div>

            {/* Hero image */}
            <div className="hero-visual">
              <div className="hero-image-wrap">
                <img
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1000"
                  alt="Professional worker carrying out home maintenance"
                />

                <div className="hero-image-shade"></div>

                <div className="floating-card floating-card-top">
                  <span className="floating-icon green-icon">
                    <ShieldCheck size={22} />
                  </span>
                  <div>
                    <strong>Trusted professionals</strong>
                    <small>Find the right skills</small>
                  </div>
                </div>

                <div className="floating-card floating-card-bottom">
                  <span className="floating-icon amber-icon">
                    <Star size={22} fill="currentColor" />
                  </span>
                  <div>
                    <strong>Quality service</strong>
                    <small>Compare before booking</small>
                  </div>
                </div>
              </div>

              <div className="hero-circle"></div>
            </div>
          </div>

          <div className="container hero-bottom">
            <span><CheckCircle2 size={17} /> Multiple service categories</span>
            <span><CheckCircle2 size={17} /> Compare worker prices</span>
            <span><CheckCircle2 size={17} /> Local skilled professionals</span>
          </div>
        </section>

        {/* ================= SERVICES SECTION ================= */}
        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">WHAT DO YOU NEED?</span>
                <h2>Explore our popular services</h2>
                <p>Find the right professional for your everyday work.</p>
              </div>

              <a href="#workers" className="text-link">
                Explore workers <ArrowUpRight size={18} />
              </a>
            </div>

            {/* Service search is connected to the service cards. */}
            <div className="service-search-box">
              <Search size={19} />
              <input
                type="text"
                placeholder="Search a service..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                aria-label="Search service categories"
              />
            </div>

            <div className="services-grid">
              {filteredServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>

            {filteredServices.length === 0 && (
              <p className="empty-message">
                No matching service found. Try another name.
              </p>
            )}
          </div>
        </section>

        {/* ================= HOW IT WORKS ================= */}
        <section className="section how-section" id="how-it-works">
          <div className="container">
            <div className="center-heading">
              <span className="eyebrow">SIMPLE PROCESS</span>
              <h2>Get your work done in 3 steps</h2>
              <p>Finding skilled help should be easy. We make it simple.</p>
            </div>

            <div className="steps-grid">
              <div className="step-card">
                <div className="step-number">01</div>
                <div className="step-icon"><Search size={29} /></div>
                <h3>Find a service</h3>
                <p>Choose what you need and explore available skilled workers.</p>
              </div>

              <div className="step-card">
                <div className="step-number">02</div>
                <div className="step-icon"><Users size={29} /></div>
                <h3>Compare workers</h3>
                <p>Check their experience, prices and customer reviews.</p>
              </div>

              <div className="step-card">
                <div className="step-number">03</div>
                <div className="step-icon"><CheckCircle2 size={29} /></div>
                <h3>Book your worker</h3>
                <p>Request a booking and agree on the work and price.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FEATURED WORKERS ================= */}
        <section className="section workers-section" id="workers">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">MEET THE PROFESSIONALS</span>
                <h2>Featured skilled workers</h2>
                <p>Explore sample profiles from our marketplace design.</p>
              </div>
            </div>

            {/* Worker category filter */}
            <div className="filter-row">
              {["All", "Electrician", "Plumber", "Carpenter"].map((filter) => (
                <button
                  key={filter}
                  className={`filter-chip ${activeFilter === filter ? "active" : ""}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="workers-grid">
              {filteredWorkers.map((worker) => (
                <article className="worker-card" key={worker.id}>
                  <div className="worker-image">
                    <img src={worker.image} alt={worker.profession} />
                    <span className="worker-tag">Demo profile</span>
                  </div>

                  <div className="worker-info">
                    <div className="worker-title-row">
                      <div>
                        <h3>{worker.name}</h3>
                        <p>{worker.profession}</p>
                      </div>
                      <span className="rating">
                        <Star size={15} fill="currentColor" />
                        {worker.rating}
                      </span>
                    </div>

                    <p className="worker-location">
                      <MapPin size={15} /> {worker.location}
                    </p>

                    <p className="worker-experience">
                      <BriefcaseBusiness size={15} />
                      {worker.experience}
                    </p>

                    <div className="worker-card-bottom">
                      <div className="worker-price">
                        <strong><IndianRupee size={16} />{worker.price}</strong>
                        <span>Starting price / visit</span>
                      </div>
                      <a href="#join" className="worker-arrow" aria-label="View worker">
                        <ArrowUpRight size={19} />
                      </a>
                    </div>

                    <small className="review-count">
                      {worker.reviews} sample reviews
                    </small>
                  </div>
                </article>
              ))}
            </div>

            {filteredWorkers.length === 0 && (
              <p className="empty-message">No sample workers in this category yet.</p>
            )}
          </div>
        </section>

        {/* ================= TRUST SECTION ================= */}
        <section className="trust-section">
          <div className="container trust-layout">
            <div>
              <span className="eyebrow light-eyebrow">WHY SERVORA?</span>
              <h2>Skills deserve opportunities. People deserve reliable service.</h2>
              <p>
                Servora aims to bring customers and skilled professionals
                together through a simple, transparent marketplace.
              </p>
            </div>

            <div className="trust-points">
              <div><ShieldCheck size={25} /><span><strong>Trust-focused profiles</strong><small>Designed for verified professionals.</small></span></div>
              <div><IndianRupee size={25} /><span><strong>Transparent pricing</strong><small>Compare rates before requesting work.</small></span></div>
              <div><Clock size={25} /><span><strong>Convenient discovery</strong><small>Find services in your area.</small></span></div>
            </div>
          </div>
        </section>

        {/* ================= WORKER REGISTRATION CTA ================= */}
        <section className="section join-section" id="join">
          <div className="container">
            <div className="join-card">
              <div className="join-decoration"></div>
              <div className="join-content">
                <span className="eyebrow light-eyebrow">ARE YOU A SKILLED PROFESSIONAL?</span>
                <h2>Your skills can create new opportunities.</h2>
                <p>
                  Join the Servora community and showcase your skills
                  to customers looking for reliable professionals.
                </p>
                <a href="mailto:hello@servora.in" className="join-button">
                  Register as a worker <ArrowRight size={18} />
                </a>
                <small>Registration link is a demo placeholder for now.</small>
              </div>

              <div className="join-graphic">
                <div className="join-graphic-circle">
                  <BriefcaseBusiness size={82} strokeWidth={1.2} />
                </div>
                <span className="join-floating-icon"><Star size={22} /></span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;