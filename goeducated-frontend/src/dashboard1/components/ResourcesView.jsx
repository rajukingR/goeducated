import React, { useState, useEffect } from 'react';
import { ExternalLink, Download, BookOpen, FileText, Video, Search, Filter } from 'lucide-react';

const baseURL = import.meta.env.VITE_B_END;

const ResourcesView = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  const getToken = () => localStorage.getItem('usertoken');

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    const token = getToken();
    if (!token) return;

    try {
      const response = await fetch(`${baseURL}/student/resources`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      const data = await response.json();
      if (data.success) setResources(data.data);
    } catch (error) {
      console.error('Error fetching resources:', error);
    } finally {
      setLoading(false);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'document': return <FileText size={20} />;
      case 'video': return <Video size={20} />;
      case 'book': return <BookOpen size={20} />;
      default: return <ExternalLink size={20} />;
    }
  };

  const categories = ['All', 'Documents', 'Videos', 'Books', 'Links', 'Other'];
  const filteredResources = resources.filter(resource => 
    activeCategory === 'All' || resource.type === activeCategory.toLowerCase()
  );

  if (loading) {
    return (
      <div className="sd-loading">
        <div className="sd-spinner" />
        <p>Loading resources...</p>
      </div>
    );
  }

  return (
    <div className="sd-section">
      <div className="sd-header-row">
        <h2>Learning Resources</h2>
        <div className="sd-actions">
          <div className="sd-search">
            <Search size={16} />
            <input placeholder="Search resources..." />
          </div>
          <button className="sd-btn">Filter</button>
        </div>
      </div>

      <div className="sd-tabs">
        {categories.map(category => (
          <button
            key={category}
            className={`sd-tab ${activeCategory === category ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="sd-grid sd-resources-grid">
        {filteredResources.map(resource => (
          <div key={resource._id} className="sd-card sd-resource-card">
            <div className="sd-resource-header">
              <div className={`sd-resource-icon ${resource.type}`}>
                {getIcon(resource.type)}
              </div>
              <div className="sd-resource-meta">
                <span className="sd-resource-type">{resource.type}</span>
                <span className="sd-resource-size">{resource.size}</span>
              </div>
            </div>
            
            <div className="sd-resource-body">
              <h3 className="sd-resource-title">{resource.title}</h3>
              <p className="sd-resource-description">{resource.description}</p>
              <div className="sd-resource-course">{resource.courseName}</div>
            </div>

            <div className="sd-resource-footer">
              <div className="sd-resource-actions">
                <button className="sd-btn sd-btn-primary">
                  <Download size={16} />
                  Download
                </button>
                {resource.link && (
                  <button className="sd-btn">
                    <ExternalLink size={16} />
                    View
                  </button>
                )}
              </div>
              <div className="sd-resource-date">
                Added {new Date(resource.uploadedAt).toLocaleDateString()}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="sd-empty-state">
          <BookOpen size={48} />
          <p>No resources found in this category</p>
        </div>
      )}
    </div>
  );
};

export default ResourcesView;