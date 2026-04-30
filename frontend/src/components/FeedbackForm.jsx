import { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { CheckCircle, AlertCircle } from 'lucide-react';

const API_URL = 'http://localhost:5000/feedback';

export default function FeedbackForm() {
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [errorMessage, setErrorMessage] = useState('');
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = async (data) => {
    try {
      // Ensure rating is a number
      data.rating = Number(data.rating);
      await axios.post(API_URL, data);
      setStatus('success');
      reset();
      setTimeout(() => setStatus(null), 5000);
    } catch (err) {
      setStatus('error');
      setErrorMessage(err.response?.data?.error || 'Failed to submit feedback');
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2 className="mb-6 text-center">Student Feedback Form</h2>
      
      {status === 'success' && (
        <div className="card mb-6 alert-success">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)' }}>
            <CheckCircle size={20} />
            <p>Thank you! Your feedback has been submitted successfully.</p>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="card mb-6" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', borderColor: 'var(--danger)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--danger)' }}>
            <AlertCircle size={20} />
            <p>{errorMessage}</p>
          </div>
        </div>
      )}

      <div className="card">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label htmlFor="studentName">Full Name</label>
            <input 
              id="studentName"
              placeholder="e.g. John Doe"
              {...register('studentName', { required: 'Name is required' })} 
            />
            {errors.studentName && <span className="error-text">{errors.studentName.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <select 
              id="subject"
              {...register('subject', { required: 'Please select a subject' })}
              defaultValue=""
            >
              <option value="" disabled>Select a subject...</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Physics">Physics</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Literature">Literature</option>
            </select>
            {errors.subject && <span className="error-text">{errors.subject.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="rating">Rating (1-5)</label>
            <select 
              id="rating"
              {...register('rating', { required: 'Rating is required' })}
              defaultValue=""
            >
              <option value="" disabled>Rate out of 5</option>
              <option value="5">5 - Excellent</option>
              <option value="4">4 - Good</option>
              <option value="3">3 - Average</option>
              <option value="2">2 - Poor</option>
              <option value="1">1 - Terrible</option>
            </select>
            {errors.rating && <span className="error-text">{errors.rating.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="comments">Comments (Optional)</label>
            <textarea 
              id="comments"
              rows="4"
              placeholder="Tell us what you think..."
              {...register('comments')}
            ></textarea>
          </div>

          <button type="submit" className="btn-primary">Submit Feedback</button>
        </form>
      </div>
    </div>
  );
}
