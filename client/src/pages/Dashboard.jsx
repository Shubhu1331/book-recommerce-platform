import { useEffect, useState } from 'react';
import apiClient from '../utils/api.js';
import LoadingState from '../components/LoadingState.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useDocumentTitle('Dashboard');

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await apiClient.get('/orders');
        setOrders(data);
      } catch (err) {
        setError(err.message || 'Unable to load orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <LoadingState message="Loading your recent purchases..." />;
  }

  return (
    <div className="container py-4">
      <h2 className="mb-4">Your Purchases</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {orders.length === 0 ? (
        <div className="alert alert-info">You have not placed any orders yet.</div>
      ) : (
        <div className="list-group">
          {orders.map((order) => (
            <div className="list-group-item list-group-item-action" key={order._id}>
              <div className="d-flex justify-content-between">
                <div>
                  <h5>{order.book?.title || 'Book'}</h5>
                  <p className="text-muted mb-1">{order.book?.author}</p>
                  <p className="mb-0 small">
                    {order.paymentMethod.toUpperCase()} • {order.status}
                  </p>
                </div>
                <div className="text-end">
                  <p className="fw-bold mb-1">₹{order.totalPrice}</p>
                  <span className="text-muted small">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;

