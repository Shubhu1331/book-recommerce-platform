import * as yup from 'yup';

export const registerSchema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Enter a valid email').required('Email is required'),
  password: yup.string().min(6, 'Min 6 characters').required('Password is required'),
  location: yup.string().required('Location is required')
});

export const loginSchema = yup.object({
  email: yup.string().email('Enter a valid email').required('Email is required'),
  password: yup.string().required('Password is required')
});

export const bookSchema = yup.object({
  title: yup.string().required('Title is required'),
  author: yup.string().required('Author is required'),
  description: yup.string().required('Description is required'),
  genre: yup.string().required('Genre is required'),
  condition: yup.object({
    tornPages: yup.number().min(0).max(3).required(),
    markings: yup.number().min(0).max(3).required(),
    coverCondition: yup.number().min(0).max(3).required(),
    bindingCondition: yup.number().min(0).max(3).required(),
    stains: yup.number().min(0).max(3).required()
  }),
  price: yup
    .number()
    .typeError('Price must be a number')
    .positive('Price must be positive')
    .required('Price is required'),
  imageUrl: yup.string().url('Enter a valid URL').required('Image URL is required')
});

export const orderSchema = yup.object({
  buyerName: yup.string().required('Name is required'),
  buyerEmail: yup.string().email('Enter a valid email').required('Email is required'),
  address: yup.string().required('Address is required'),
  paymentMethod: yup.string().oneOf(['card', 'upi', 'cod']).required('Payment method is required')
});

