const Hero = () => (
  <section className="py-5 bg-light rounded-4 shadow-sm">
    <div className="container">
      <div className="row align-items-center g-4">
        <div className="col-lg-7">
          <h1 className="display-5 fw-bold mb-3">
            Discover, Buy, and Sell Pre-loved Books Effortlessly
          </h1>
          <p className="lead text-muted mb-4">
            Book Bazaar connects book lovers so you can give stories a second life. Browse
            curated collections, list your own titles, and complete orders securely.
          </p>
          <div className="d-flex gap-3 flex-wrap">
            <a href="/marketplace" className="btn btn-primary btn-lg px-4">
              Explore Marketplace
            </a>
            <a href="/sell" className="btn btn-outline-secondary btn-lg px-4">
              List a Book
            </a>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="ratio ratio-4x3 rounded-4 overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80"
              alt="Stack of vintage books"
              className="w-100 h-100 object-fit-cover"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;

