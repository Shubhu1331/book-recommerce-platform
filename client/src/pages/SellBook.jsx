import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { bookSchema } from '../utils/validators.js';
import { useBooks } from '../context/BookContext.jsx';
import FormInput from '../components/FormInput.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

const defaultValues = {
  title: '',
  author: '',
  description: '',
  genre: 'Fiction',
  condition: {
    tornPages: 0,
    markings: 0,
    coverCondition: 0,
    bindingCondition: 0,
    stains: 0
  },
  price: '',
  imageUrl: ''
};

const conditionOptions = [
  { value: 0, label: '0 - None (Perfect)' },
  { value: 1, label: '1 - Minor' },
  { value: 2, label: '2 - Noticeable' },
  { value: 3, label: '3 - Significant' }
];

const conditionQuestions = [
  { key: 'tornPages', label: 'Torn / missing / loose pages' },
  { key: 'markings', label: 'Marks or highlighting' },
  { key: 'coverCondition', label: 'Cover condition' },
  { key: 'bindingCondition', label: 'Binding / spine condition' },
  { key: 'stains', label: 'Stains or water damage' }
];

const SellBook = () => {
  const { createBook } = useBooks();
  useDocumentTitle('Sell a Book');
  const [success, setSuccess] = useState('');
  const [calculatedRating, setCalculatedRating] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues,
    resolver: yupResolver(bookSchema)
  });

  // Watch condition values to calculate rating in real-time
  const conditionValues = watch('condition');

  // Calculate rating whenever condition values change
  useEffect(() => {
    if (conditionValues) {
      const total =
        Number(conditionValues.tornPages || 0) +
        Number(conditionValues.markings || 0) +
        Number(conditionValues.coverCondition || 0) +
        Number(conditionValues.bindingCondition || 0) +
        Number(conditionValues.stains || 0);

      let rating;
      if (total <= 2) rating = 5;
      else if (total <= 5) rating = 4;
      else if (total <= 8) rating = 3;
      else if (total <= 11) rating = 2;
      else rating = 1;

      setCalculatedRating({ total, rating });
    }
  }, [conditionValues]);

  const onSubmit = async (values) => {
    await createBook({ ...values, price: Number(values.price) });
    setSuccess('Your book has been listed!');
    reset(defaultValues);
    setCalculatedRating(null);
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-7">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h3 className="mb-3">List a Book for Sale</h3>
              <p className="text-muted">
                Provide clear details to help buyers understand the condition and value of your
                book. Required fields are marked.
              </p>
              {success && <div className="alert alert-success">{success}</div>}
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <FormInput label="Title" error={errors.title?.message}>
                  <input className="form-control" {...register('title')} />
                </FormInput>
                <FormInput label="Author" error={errors.author?.message}>
                  <input className="form-control" {...register('author')} />
                </FormInput>
                <FormInput label="Description" error={errors.description?.message}>
                  <textarea className="form-control" rows="3" {...register('description')} />
                </FormInput>
                <FormInput label="Genre" error={errors.genre?.message}>
                  <select className="form-select" {...register('genre')}>
                    <option value="Fiction">Fiction</option>
                    <option value="Non-Fiction">Non-Fiction</option>
                    <option value="Academic">Academic</option>
                    <option value="Biography">Biography</option>
                  </select>
                </FormInput>
                <FormInput label="Price (₹)" error={errors.price?.message}>
                  <input type="number" className="form-control" {...register('price')} />
                </FormInput>
                <FormInput label="Cover Image URL" error={errors.imageUrl?.message}>
                  <input className="form-control" {...register('imageUrl')} />
                </FormInput>

                <hr className="my-4" />
                <h5 className="mb-3">Condition Assessment</h5>
                <p className="text-muted small mb-4">
                  Rate each aspect of your book's condition. The system will automatically calculate
                  a star rating (1-5 stars) based on your answers. Each question is scored 0-3:
                </p>
                {calculatedRating && (
                  <div className="alert alert-info">
                    <strong>Calculated Rating:</strong>{' '}
                    <span className="text-warning fs-5">
                      {Array.from({ length: 5 }, (_, i) => (i < calculatedRating.rating ? '★' : '☆')).join('')}
                    </span>{' '}
                    ({calculatedRating.rating} stars) - Total Score: {calculatedRating.total}/15
                  </div>
                )}
                {conditionQuestions.map((question) => (
                  <FormInput
                    key={question.key}
                    label={question.label}
                    error={errors.condition?.[question.key]?.message}
                  >
                    <select
                      className="form-select"
                      {...register(`condition.${question.key}`, { valueAsNumber: true })}
                    >
                      {conditionOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </FormInput>
                ))}
                <button className="btn btn-primary w-100 mt-3" disabled={isSubmitting} type="submit">
                  {isSubmitting ? 'Publishing...' : 'Publish Listing'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellBook;

