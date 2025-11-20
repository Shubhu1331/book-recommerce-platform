import { Link } from 'react-router-dom';

const StarRating = ({ rating }) => {
  const stars = Array.from({ length: 5 }, (_, i) => (i < rating ? '★' : '☆')).join('');
  return <span className="text-warning fw-bold">{stars}</span>;
};

const BookCard = ({ book, showActions = true }) => {
  const rating = book.condition?.rating || 5;
  return (
    <div className="card h-100 shadow-sm border-0">
      {book.imageUrl && (
        <img
          src={book.imageUrl}
          className="card-img-top object-fit-cover"
          style={{ height: '200px' }}
          alt={book.title}
        />
      )}
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{book.title}</h5>
        <p className="card-subtitle text-muted mb-2">{book.author}</p>
        <p className="card-text small text-muted flex-grow-1">{book.description}</p>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <div>
            <span className="fw-bold">₹{book.price}</span>
            <div className="mt-1">
              <StarRating rating={rating} />
            </div>
          </div>
          {showActions && (
            <Link
              className="btn btn-outline-primary btn-sm"
              to={`/checkout/${book._id}`}
              disabled={book.status !== 'available'}
            >
              {book.status === 'available' ? 'Buy Now' : 'Sold'}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookCard;

