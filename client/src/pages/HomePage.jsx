import Hero from '../components/Hero.jsx';
import FeatureGrid from '../components/FeatureGrid.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

const HomePage = () => {
  useDocumentTitle('Home');

  return (
    <div className="container py-4">
      <Hero />
      <FeatureGrid />
      <section className="py-5">
        <div className="row g-4">
          <div className="col-md-6">
            <div className="p-4 bg-primary text-white rounded-4 h-100">
              <h3>Sell with confidence</h3>
              <p className="text-white-50">
                List a book in under two minutes, set your price, and connect with local buyers. We
                help you keep track of every conversation and sale.
              </p>
              <a className="btn btn-light" href="/sell">
                Become a Seller
              </a>
            </div>
          </div>
          <div className="col-md-6">
            <div className="p-4 bg-dark text-white rounded-4 h-100">
              <h3>Verified college community</h3>
              <p className="text-white-50">
                Every account is verified with student info so you can trust listings and meetups.
              </p>
              <a className="btn btn-outline-light" href="/register">
                Create free account
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

