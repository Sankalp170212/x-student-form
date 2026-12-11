import { useState, type ChangeEvent, type FormEvent } from 'react';
import './App.css';

interface FormData {
  name: string;
  username: string;
  college: string;
  email: string;
  password: string;
  address: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

interface FieldConfig {
  name: keyof FormData;
  label: string;
  type: string;
  placeholder: string;
}

const INITIAL_FORM_DATA: FormData = {
  name: '',
  username: '',
  college: '',
  email: '',
  password: '',
  address: '',
};

const FORM_FIELDS: FieldConfig[] = [
  { name: 'name', label: 'Name', type: 'text', placeholder: 'Enter name' },
  { name: 'username', label: 'Username', type: 'text', placeholder: 'Enter username' },
  { name: 'college', label: 'College', type: 'text', placeholder: 'Enter college' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'Enter email' },
  { name: 'password', label: 'Password', type: 'password', placeholder: 'Enter password' },
  { name: 'address', label: 'Address', type: 'text', placeholder: 'Enter address' },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.name.trim()) {
    errors.name = 'Name is required';
  }
  if (!data.username.trim()) {
    errors.username = 'Username is required';
  }
  if (!data.college.trim()) {
    errors.college = 'College is required';
  }
  if (!data.email.trim()) {
    errors.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Enter a valid email address';
  }
  if (!data.password) {
    errors.password = 'Password is required';
  } else if (data.password.length < 8) {
    errors.password = 'Password must be at least 8 characters';
  }
  if (!data.address.trim()) {
    errors.address = 'Address is required';
  }

  return errors;
}

function App() {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const fieldName = name as keyof FormData;

    setFormData((prev) => ({ ...prev, [fieldName]: value }));
    if (errors[fieldName]) {
      setErrors((prev) => ({ ...prev, [fieldName]: undefined }));
    }
    if (isSubmitted) {
      setIsSubmitted(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitted(false);
      return;
    }

    setErrors({});
    setIsSubmitted(true);
    setFormData(INITIAL_FORM_DATA);
  };

  return (
    <main className="page-container">
      <div className="form-card">
        <h1 className="form-title">Student Registration Form</h1>

        {isSubmitted && (
          <p className="success-message" role="status">
            Registration successful!
          </p>
        )}

        <form className="registration-form" onSubmit={handleSubmit} noValidate>
          {FORM_FIELDS.map(({ name, label, type, placeholder }) => {
            const error = errors[name];
            return (
              <div className="form-group" key={name}>
                <label className="form-label" htmlFor={name}>
                  {label}
                </label>
                <input
                  id={name}
                  name={name}
                  type={type}
                  value={formData[name]}
                  onChange={handleChange}
                  placeholder={placeholder}
                  className={`form-input${error ? ' input-error' : ''}`}
                />
                {error && (
                  <p className="error-message" role="alert">
                    {error}
                  </p>
                )}
              </div>
            );
          })}

          <button type="submit" className="submit-button">
            Register
          </button>
        </form>
      </div>
    </main>
  );
}

export default App;
