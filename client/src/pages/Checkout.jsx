import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { orderSchema } from '../utils/validators.js';
import { useBooks } from '../context/BookContext.jsx';
import FormInput from '../components/FormInput.jsx';
import LoadingState from '../components/LoadingState.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

const Checkout = () => {
  const { bookId } = useParams();
  const { getBookById, fetchBooks, purchaseBook } = useBooks();
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const book = getBookById(bookId);
  useDocumentTitle('Checkout');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: yupResolver(orderSchema),
    defaultValues: {
      buyerName: '',
      buyerEmail: '',
      address: '',
      paymentMethod: 'card'
    }
  });

  useEffect(() => {
    if (!book) {
      fetchBooks();
    }
  }, [book, fetchBooks]);

  const onSubmit = async (values) => {
    setSuccess('');
    setError('');
    try {
      await purchaseBook({ ...values, bookId });
      setSuccess('Order placed successfully! Check your dashboard for status.');
    } catch (err) {
      setError(err.message || 'Unable to place order');
    }
  };

  if (!book) {
    return <LoadingState message="Preparing checkout..." />;
  }

  return (
    <div className="container py-4">
      <div className="row g-4">
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="text-muted">Order summary</h5>
              <h3>{book.title}</h3>
              <p className="text-muted">{book.author}</p>
              <p>{book.description}</p>
              {book.condition?.rating && (
                <div className="mb-3">
                  <span className="text-muted">Condition Rating: </span>
                  <span className="text-warning fw-bold fs-5">
                    {Array.from({ length: 5 }, (_, i) => (i < book.condition.rating ? '★' : '☆')).join('')}
                  </span>
                  <span className="text-muted small ms-2">({book.condition.rating}/5 stars)</span>
                </div>
              )}
              <div className="d-flex justify-content-between fw-bold">
                <span>Price</span>
                <span>₹{book.price}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h3 className="mb-3">Checkout</h3>
              {success && <div className="alert alert-success">{success}</div>}
              {error && <div className="alert alert-danger">{error}</div>}
              <form noValidate onSubmit={handleSubmit(onSubmit)}>
                <FormInput label="Full name" error={errors.buyerName?.message}>
                  <input className="form-control" {...register('buyerName')} />
                </FormInput>
                <FormInput label="Email" error={errors.buyerEmail?.message}>
                  <input type="email" className="form-control" {...register('buyerEmail')} />
                </FormInput>
                <FormInput label="Shipping address" error={errors.address?.message}>
                  <textarea className="form-control" rows="3" {...register('address')} />
                </FormInput>
                <FormInput label="Payment method" error={errors.paymentMethod?.message}>
                  <select className="form-select" {...register('paymentMethod')}>
                    <option value="card">Credit / Debit Card</option>
                    <option value="upi">UPI</option>
                    <option value="cod">Cash on Delivery</option>
                  </select>
                </FormInput>
                <button className="btn btn-primary w-100" disabled={isSubmitting} type="submit">
                  {isSubmitting ? 'Processing...' : 'Place Order'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

