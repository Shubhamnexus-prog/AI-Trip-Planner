import { useState } from 'react';
import { createBlogPost } from '../services/api';
import { useAuth } from '../hooks/useAuth';

export default function CreateBlogPage({ onNavigate, showToast }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image_url: '',
    tags: []
  });

  async function handleSubmit(e) {
    e.preventDefault();
    if (!formData.title || !formData.content) {
      showToast('Title and content are required', 'error');
      return;
    }

    setLoading(true);
    try {
      await createBlogPost({
        ...formData,
        author: user.displayName || user.email || 'Anonymous'
      });
      showToast('Blog shared successfully!', 'success');
      onNavigate('blogs');
    } catch (error) {
      console.error('Error sharing blog:', error);
      showToast('Failed to share blog', 'error');
    } finally {
      setLoading(false);
    }
  }

  function handleTagChange(e) {
    const tags = e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag);
    setFormData({ ...formData, tags });
  }

  return (
    <div className="container" style={{ paddingTop: '100px', paddingBottom: '60px' }}>
      <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
        <h1 className="gradient-text font-display" style={{ fontSize: '2.5rem', marginBottom: '32px' }}>
          Share Your Journey
        </h1>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Title</label>
            <input 
              type="text" 
              placeholder="Give your story a catchy title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              style={{
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                padding: '12px 16px',
                color: 'var(--text-bright)',
                fontSize: '1.1rem',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Story Content</label>
            <textarea 
              placeholder="Tell us everything about your adventure..."
              rows={8}
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              style={{
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                padding: '12px 16px',
                color: 'var(--text-bright)',
                fontSize: '1rem',
                outline: 'none',
                resize: 'none',
                lineHeight: 1.6
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Image URL (Optional)</label>
            <input 
              type="text" 
              placeholder="Enter a URL for your cover image"
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
              style={{
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                padding: '12px 16px',
                color: 'var(--text-bright)',
                fontSize: '1rem',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Tags (comma separated)</label>
            <input 
              type="text" 
              placeholder="adventure, beach, budget, etc."
              onChange={handleTagChange}
              style={{
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                padding: '12px 16px',
                color: 'var(--text-bright)',
                fontSize: '1rem',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
            <button 
              type="submit" 
              className="btn-primary" 
              disabled={loading}
              style={{ flex: 1 }}
            >
              {loading ? <div className="spinner-sm" /> : 'Post Your Story'}
            </button>
            <button 
              type="button" 
              onClick={() => onNavigate('blogs')}
              style={{ 
                flex: 1,
                background: 'transparent',
                border: '1px solid var(--glass-border)',
                color: 'var(--text-muted)',
                borderRadius: '12px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: 600,
                transition: 'all 0.3s'
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
