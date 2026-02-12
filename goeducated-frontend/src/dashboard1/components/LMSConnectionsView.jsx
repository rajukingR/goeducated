import React, { useState, useEffect } from 'react';
import { ExternalLink, Plus, BookOpen, RefreshCw, Link2 } from 'lucide-react';

const baseURL = import.meta.env.VITE_B_END;

const LMSConnectionsView = () => {
  const [lmsConnections, setLmsConnections] = useState([]);
  const [loading, setLoading] = useState(true);

  const getToken = () => localStorage.getItem('usertoken');

  useEffect(() => {
    fetchLMSConnections();
  }, []);

  const fetchLMSConnections = async () => {
    const token = getToken();
    if (!token) return;

    try {
      const response = await fetch(`${baseURL}/student/lms-connections`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      const data = await response.json();
      if (data.success) setLmsConnections(data.data);
    } catch (error) {
      console.error('Error fetching LMS connections:', error);
    } finally {
      setLoading(false);
    }
  };

  const syncLMSData = async (connectionId) => {
    const token = getToken();
    if (!token) return;

    try {
      const response = await fetch(`${baseURL}/student/lms-connections/${connectionId}/sync`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        // Refresh connections after sync
        fetchLMSConnections();
      }
    } catch (error) {
      console.error('Error syncing LMS data:', error);
    }
  };

  if (loading) {
    return (
      <div className="sd-loading">
        <div className="sd-spinner" />
        <p>Loading LMS connections...</p>
      </div>
    );
  }

  return (
    <div className="sd-section">
      <div className="sd-header-row">
        <div>
          <h2>LMS Connections</h2>
          <p className="muted">Connect to multiple university learning management systems</p>
        </div>
        <button className="sd-btn sd-btn-primary">
          <Plus size={16} />
          Add New Connection
        </button>
      </div>

      <div className="sd-grid sd-lms-grid">
        {[
          { 
            name: 'Canvas LMS', 
            logo: '🎨', 
            status: lmsConnections.some(c => c.lmsName === 'Canvas') ? 'connected' : 'available',
            description: 'Connect to your Canvas LMS account'
          },
          { 
            name: 'Moodle', 
            logo: '📚', 
            status: lmsConnections.some(c => c.lmsName === 'Moodle') ? 'connected' : 'available',
            description: 'Connect to your Moodle account'
          },
          { 
            name: 'Blackboard', 
            logo: '⚫', 
            status: lmsConnections.some(c => c.lmsName === 'Blackboard') ? 'connected' : 'available',
            description: 'Connect to your Blackboard account'
          },
        ].map(lms => (
          <div key={lms.name} className="sd-card sd-lms">
            <div className="sd-row">
              <div className="sd-lms-left">
                <div className="sd-lms-thumb">{lms.logo}</div>
                <div>
                  <div className="sd-lms-title">{lms.name}</div>
                  <div className="muted">{lms.description}</div>
                </div>
              </div>
              <div className={`sd-lms-status ${lms.status}`}>
                {lms.status === 'connected' ? 'Connected' : 'Available'}
              </div>
            </div>

            {lms.status === 'connected' ? (
              <div className="sd-stack">
                <button className="sd-btn sd-btn-primary">
                  <ExternalLink size={14} />
                  Access LMS
                </button>
                <button className="sd-btn" onClick={() => syncLMSData(lmsConnections.find(c => c.lmsName === lms.name)?._id)}>
                  <RefreshCw size={14} />
                  Sync Data
                </button>
              </div>
            ) : (
              <button className="sd-btn sd-btn-outline">
                <Link2 size={14} />
                Connect
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="sd-card">
        <div className="sd-card-header">
          <h3>Synced LMS Courses</h3>
          <button className="sd-link" onClick={fetchLMSConnections}>
            <RefreshCw size={14} />
            Refresh
          </button>
        </div>
        <div className="sd-stack">
          {lmsConnections.map(conn => (
            <div key={conn._id} className="sd-row sd-connected-course">
              <div className="sd-connected-left">
                <div className="sd-lms-course-thumb">
                  <BookOpen size={18} />
                </div>
                <div>
                  <div className="sd-connected-course-name">{conn.courseName}</div>
                  <div className="muted">{conn.lmsName} - {conn.university}</div>
                </div>
              </div>
              <div className="sd-connected-right">
                <div className="muted">
                  Last synced: {conn.lastSync ? new Date(conn.lastSync).toLocaleDateString() : 'Never'}
                </div>
                <div className="sd-connected-actions">
                  <button className="sd-icon-btn" onClick={() => syncLMSData(conn._id)}>
                    <RefreshCw size={16} />
                  </button>
                  <button className="sd-icon-btn">
                    <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {lmsConnections.length === 0 && (
          <div className="sd-empty-state">
            <Link2 size={48} />
            <p>No LMS connections yet. Connect to an LMS to see your courses here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LMSConnectionsView;