import { useState, useEffect } from 'react';
import axios from 'axios';
import { Star } from 'lucide-react';

const API_URL = 'http://localhost:5000/feedbacks';

export default function FeedbackList() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [subjectFilter, setSubjectFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchFeedbacks();
  }, [subjectFilter]);

  const fetchFeedbacks = async () => {
    setLoading(true);
    try {
      const url = subjectFilter ? `${API_URL}/${subjectFilter}` : API_URL;
      const response = await axios.get(url);
      setFeedbacks(response.data.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch feedbacks');
    } finally {
      setLoading(false);
    }
  };

  // Calculate average rating
  const avgRating = feedbacks.length > 0 
    ? (feedbacks.reduce((acc, curr) => acc + curr.rating, 0) / feedbacks.length).toFixed(1)
    : 0;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Admin Dashboard</h2>
        <div className="filters">
          <select 
            value={subjectFilter} 
            onChange={(e) => setSubjectFilter(e.target.value)}
          >
            <option value="">All Subjects</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Physics">Physics</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Literature">Literature</option>
          </select>
        </div>
      </div>

      <div className="stats-container">
        <div className="stat-box">
          <div className="stat-value">{feedbacks.length}</div>
          <div className="stat-label">Total Feedbacks</div>
        </div>
        <div className="stat-box">
          <div className="stat-value" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            {avgRating} <Star fill="var(--primary)" size={32} />
          </div>
          <div className="stat-label">Average Rating</div>
        </div>
      </div>

      {loading ? (
        <div className="text-center" style={{ padding: '3rem' }}>Loading feedbacks...</div>
      ) : error ? (
        <div className="text-center error-text" style={{ padding: '3rem' }}>{error}</div>
      ) : feedbacks.length === 0 ? (
        <div className="card text-center" style={{ padding: '3rem', color: 'var(--text-muted)' }}>
          No feedbacks found for the selected subject.
        </div>
      ) : (
        <div className="feedback-grid">
          {feedbacks.map((fb) => (
            <div key={fb._id} className="card feedback-card">
              <div className="feedback-header">
                <div>
                  <div className="feedback-name">{fb.studentName}</div>
                  <div style={{ marginTop: '0.25rem' }}>
                    <span className="feedback-subject">{fb.subject}</span>
                  </div>
                </div>
                <div className="feedback-rating">
                  {[...Array(fb.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
              </div>
              <div className="feedback-comments">
                {fb.comments ? `"${fb.comments}"` : <span style={{ fontStyle: 'italic', opacity: 0.5 }}>No comments provided.</span>}
              </div>
              <div className="feedback-date">
                {new Date(fb.createdAt).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
