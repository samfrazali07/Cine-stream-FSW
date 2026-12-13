import { useEffect, useState } from 'react';
import { Plus, LayoutGrid, AlertCircle, Loader2, Edit2, Trash2, Image as ImageIcon } from 'lucide-react';
import StatusMessage from '../components/StatusMessage';
import LoadingSkeleton from '../components/LoadingSkeleton';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { API_URL } from '../utils/constants';

/**
 * My Library Page
 * Handles CRUD operations for MongoDB blog/movie records.
 */
export default function Library() {
  useDocumentTitle('My Library');

  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image: null,
    imagePreview: null
  });

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/posts`);
      if (!response.ok) throw new Error('Failed to fetch library records');
      const data = await response.json();
      setRecords(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        image: file,
        imagePreview: URL.createObjectURL(file)
      }));
    }
  };

  const resetForm = () => {
    setFormData({ title: '', content: '', image: null, imagePreview: null });
    setEditingRecord(null);
    setIsFormOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // 1. Ensure we have a valid authorId
      let authorId = localStorage.getItem('cine-stream:authorId');
      
      if (!authorId) {
        // Try to fetch existing users
        const userRes = await fetch(`${API_URL}/users`);
        const users = await userRes.json();
        
        if (users.length > 0) {
          authorId = users[0]._id;
        } else {
          // Create a default user if none exists
          const newUserRes = await fetch(`${API_URL}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: 'Library Admin', email: 'admin@cinestream.com' })
          });
          const newUser = await newUserRes.json();
          authorId = newUser._id;
        }
        localStorage.setItem('cine-stream:authorId', authorId);
      }

      const data = new FormData();
      data.append('title', formData.title);
      data.append('content', formData.content);
      data.append('authorId', authorId); 

      if (formData.image) {
        data.append('image', formData.image);
      }

      const url = editingRecord 
        ? `${API_URL}/posts/${editingRecord._id}` 
        : `${API_URL}/posts`;
      
      const method = editingRecord ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        body: data,
        // Note: Content-Type is NOT set manually for FormData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to save record');
      }

      setSuccessMessage(editingRecord ? 'Record updated successfully!' : 'Record created successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
      
      resetForm();
      fetchRecords();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (record) => {
    setEditingRecord(record);
    setFormData({
      title: record.title,
      content: record.content,
      image: null,
      imagePreview: record.imageUrl || null
    });
    setIsFormOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;

    try {
      const response = await fetch(`${API_URL}/posts/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete record');
      
      setRecords(prev => prev.filter(r => r._id !== id));
      setSuccessMessage('Record deleted successfully');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container page-library">
      <header className="library-header">
        <div className="library-header__text">
          <h1 className="library-header__title">My Library</h1>
          <p className="library-header__subtitle">Manage your personal collection of movies and thoughts.</p>
        </div>
        <button 
          className="btn btn--primary" 
          onClick={() => {
            if (isFormOpen) resetForm();
            else setIsFormOpen(true);
          }}
        >
          {isFormOpen ? <X size={20} /> : <Plus size={20} />}
          {isFormOpen ? 'Cancel' : 'Add New'}
        </button>
      </header>

      {successMessage && (
        <div className="status-toast success">
          {successMessage}
        </div>
      )}

      {isFormOpen && (
        <section className="library-form-section">
          <form className="library-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="title">Title</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
                placeholder="Enter title..."
                disabled={isSubmitting}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="content">Description / Content</label>
              <textarea
                id="content"
                name="content"
                value={formData.content}
                onChange={handleInputChange}
                required
                placeholder="Write something about this..."
                rows={4}
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="image">Thumbnail / Image</label>
              <div className="image-upload-container">
                <input
                  type="file"
                  id="image"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="sr-only"
                  disabled={isSubmitting}
                />
                <label htmlFor="image" className="image-upload-dropzone">
                  {formData.imagePreview ? (
                    <img src={formData.imagePreview} alt="Preview" className="image-preview" />
                  ) : (
                    <div className="image-upload-placeholder">
                      <ImageIcon size={32} />
                      <span>Click to upload image</span>
                    </div>
                  )}
                </label>
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="btn btn--secondary" onClick={resetForm} disabled={isSubmitting}>
                Cancel
              </button>
              <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : (editingRecord ? 'Update' : 'Create')}
              </button>
            </div>
          </form>
        </section>
      )}

      {error && (
        <StatusMessage
          tone="error"
          icon={AlertCircle}
          title="Something went wrong"
          message={error}
        />
      )}

      {isLoading ? (
        <div className="library-grid">
          {[1, 2, 3, 4].map(i => <LoadingSkeleton key={i} variant="card" />)}
        </div>
      ) : records.length === 0 ? (
        <StatusMessage
          tone="neutral"
          icon={LayoutGrid}
          title="Your library is empty"
          message="Start adding your favorite movies or blog posts to see them here."
        />
      ) : (
        <div className="library-grid">
          {records.map(record => (
            <article key={record._id} className="library-card">
              <div className="library-card__media">
                {record.imageUrl ? (
                  <img src={record.imageUrl} alt={record.title} loading="lazy" />
                ) : (
                  <div className="library-card__placeholder">
                    <ImageIcon size={48} />
                  </div>
                )}
                <div className="library-card__actions">
                  <button className="btn-icon" onClick={() => handleEdit(record)} title="Edit">
                    <Edit2 size={18} />
                  </button>
                  <button className="btn-icon btn-icon--danger" onClick={() => handleDelete(record._id)} title="Delete">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <div className="library-card__body">
                <h3 className="library-card__title">{record.title}</h3>
                <p className="library-card__content">{record.content}</p>
                <div className="library-card__footer">
                  <span className="library-card__date">
                    {new Date(record.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
