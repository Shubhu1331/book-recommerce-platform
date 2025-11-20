const features = [
  {
    title: 'Verified Sellers',
    description: 'Each listing is tied to a verified student account to keep the marketplace safe.'
  },
  {
    title: 'Smart Recommendations',
    description: 'Filter by course, genre, or condition to find exactly what you need faster.'
  },
  {
    title: 'Secure Checkouts',
    description: 'Built-in order tracking, payment choices, and receipts keep both sides informed.'
  }
];

const FeatureGrid = () => (
  <section className="py-5">
    <div className="container">
      <div className="row g-4">
        {features.map((feature) => (
          <div className="col-md-4" key={feature.title}>
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <h5 className="card-title text-primary">{feature.title}</h5>
                <p className="card-text text-muted">{feature.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeatureGrid;

