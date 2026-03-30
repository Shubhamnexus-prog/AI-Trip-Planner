import { useState, useEffect } from 'react';
import { fetchBlogs } from '../services/api';
import { useAuth } from '../hooks/useAuth';

export default function BlogPage({ onNavigate }) {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    async function loadBlogs() {
      try {
        const data = await fetchBlogs();
        setBlogs(data);
      } catch (error) {
        console.error('Error fetching blogs:', error);
      } finally {
        setLoading(false);
      }
    }
    loadBlogs();
  }, []);

  return (
    <div className="container" style={{ paddingTop: '100px', paddingBottom: '60px' }}>
      <header style={{ 
        textAlign: 'center', 
        marginBottom: '60px',
        animation: 'fadeInUp 0.8s ease' 
      }}>
        <h1 className="gradient-text font-display" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>
          Travel Chronicles
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          Real stories, real adventures. Discover the world through the eyes of our community.
        </p>
        
        {user && (
          <button 
            onClick={() => onNavigate('create-blog')}
            className="btn-primary"
            style={{ marginTop: '32px' }}
          >
            Share Your Story
          </button>
        )}
      </header>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '100px 0' }}>
          <div className="spinner"></div>
        </div>
      ) : blogs.length > 0 ? (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
          gap: '32px' 
        }}>
          {blogs.map((blog, idx) => (
            <article 
              key={blog._id} 
              className="glass-card"
              style={{ 
                animation: `fadeInUp 0.8s ease ${idx * 0.1}s forwards`,
                opacity: 0,
                display: 'flex',
                flexDirection: 'column',
                height: '100%'
              }}
            >
              {blog.image_url && (
                <div style={{ 
                  height: '200px', 
                  overflow: 'hidden', 
                  borderRadius: '16px',
                  marginBottom: '16px'
                }}>
                  <img 
                    src={blog.image_url} 
                    alt={blog.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              )}
              <h2 className="font-display" style={{ color: 'var(--text-bright)', fontSize: '1.5rem', marginBottom: '12px' }}>
                {blog.title}
              </h2>
              <p style={{ 
                color: 'var(--text-muted)', 
                flex: 1, 
                marginBottom: '20px',
                lineHeight: 1.6,
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              }}>
                {blog.content}
              </p>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                paddingTop: '16px',
                borderTop: '1px solid var(--glass-border)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ 
                    width: '32px', 
                    height: '32px', 
                    borderRadius: '50%', 
                    background: 'var(--primary-600)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.8rem'
                  }}>
                    {blog.author[0].toUpperCase()}
                  </div>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{blog.author}</span>
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                  {new Date(blog.created_at).toLocaleDateString()}
                </span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '100px 0', opacity: 0.5 }}>
          <p>No stories shared yet. Be the first!</p>
        </div>
      )}
    </div>
  );
}
