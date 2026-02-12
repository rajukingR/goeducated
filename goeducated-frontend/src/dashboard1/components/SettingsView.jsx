import React, { useState, useEffect } from 'react';
import { ChevronRight, Bell, Shield, Globe, Moon, Download } from 'lucide-react';

const baseURL = import.meta.env.VITE_B_END;

const SettingsView = () => {
  const [studentData, setStudentData] = useState(null);
  const [settings, setSettings] = useState({
    notifications: true,
    emailUpdates: true,
    darkMode: false,
    language: 'en',
    timezone: 'UTC'
  });
  const [loading, setLoading] = useState(true);

  const getToken = () => localStorage.getItem('usertoken');

  useEffect(() => {
    fetchStudentData();
    fetchSettings();
  }, []);

  const fetchStudentData = async () => {
    const token = getToken();
    if (!token) return;

    try {
      const response = await fetch(`${baseURL}/student/profile`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      const data = await response.json();
      if (data.success) setStudentData(data.data);
    } catch (error) {
      console.error('Error fetching student data:', error);
    }
  };

  const fetchSettings = async () => {
    const token = getToken();
    if (!token) return;

    try {
      const response = await fetch(`${baseURL}/student/settings`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      const data = await response.json();
      if (data.success) setSettings(data.data);
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateSettings = async (newSettings) => {
    const token = getToken();
    if (!token) return;

    try {
      const response = await fetch(`${baseURL}/student/settings`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newSettings)
      });

      if (response.ok) {
        setSettings(newSettings);
      }
    } catch (error) {
      console.error('Error updating settings:', error);
    }
  };

  const handleSettingChange = (key, value) => {
    const newSettings = { ...settings, [key]: value };
    updateSettings(newSettings);
  };

  if (loading) {
    return (
      <div className="sd-loading">
        <div className="sd-spinner" />
        <p>Loading settings...</p>
      </div>
    );
  }

  return (
    <div className="sd-section">
      <h2>Settings</h2>

      <div className="sd-grid">
        {/* Notifications Settings */}
        <div className="sd-card">
          <div className="sd-card-header">
            <h3>
              <Bell size={20} />
              Notifications
            </h3>
          </div>
          <div className="sd-stack">
            <div className="sd-setting-item">
              <div>
                <div className="sd-setting-label">Push Notifications</div>
                <div className="sd-setting-desc">Receive notifications for assignments and updates</div>
              </div>
              <label className="sd-switch">
                <input
                  type="checkbox"
                  checked={settings.notifications}
                  onChange={(e) => handleSettingChange('notifications', e.target.checked)}
                />
                <span className="sd-slider"></span>
              </label>
            </div>

            <div className="sd-setting-item">
              <div>
                <div className="sd-setting-label">Email Updates</div>
                <div className="sd-setting-desc">Receive weekly email summaries</div>
              </div>
              <label className="sd-switch">
                <input
                  type="checkbox"
                  checked={settings.emailUpdates}
                  onChange={(e) => handleSettingChange('emailUpdates', e.target.checked)}
                />
                <span className="sd-slider"></span>
              </label>
            </div>
          </div>
        </div>

        {/* Appearance Settings */}
        <div className="sd-card">
          <div className="sd-card-header">
            <h3>
              <Moon size={20} />
              Appearance
            </h3>
          </div>
          <div className="sd-stack">
            <div className="sd-setting-item">
              <div>
                <div className="sd-setting-label">Dark Mode</div>
                <div className="sd-setting-desc">Switch between light and dark themes</div>
              </div>
              <label className="sd-switch">
                <input
                  type="checkbox"
                  checked={settings.darkMode}
                  onChange={(e) => handleSettingChange('darkMode', e.target.checked)}
                />
                <span className="sd-slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Security Settings */}
      <div className="sd-card sd-security">
        <div className="sd-card-header">
          <h3>
            <Shield size={20} />
            Security
          </h3>
        </div>
        <div className="sd-stack">
          <button className="sd-list-btn">
            Change Password
            <ChevronRight size={16} />
          </button>
          <button className="sd-list-btn">
            Enable Two-Factor Authentication
            <ChevronRight size={16} />
          </button>
          <button className="sd-list-btn">
            Manage Devices
            <ChevronRight size={16} />
          </button>
          <button className="sd-list-btn">
            Privacy Settings
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Preferences */}
      <div className="sd-card">
        <div className="sd-card-header">
          <h3>
            <Globe size={20} />
            Preferences
          </h3>
        </div>
        <div className="sd-stack">
          <div className="sd-setting-item">
            <div>
              <div className="sd-setting-label">Language</div>
              <div className="sd-setting-desc">Choose your preferred language</div>
            </div>
            <select 
              className="sd-select"
              value={settings.language}
              onChange={(e) => handleSettingChange('language', e.target.value)}
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
            </select>
          </div>

          <div className="sd-setting-item">
            <div>
              <div className="sd-setting-label">Timezone</div>
              <div className="sd-setting-desc">Set your local timezone</div>
            </div>
            <select 
              className="sd-select"
              value={settings.timezone}
              onChange={(e) => handleSettingChange('timezone', e.target.value)}
            >
              <option value="UTC">UTC</option>
              <option value="EST">Eastern Time</option>
              <option value="PST">Pacific Time</option>
              <option value="IST">India Standard Time</option>
            </select>
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="sd-card">
        <div className="sd-card-header">
          <h3>
            <Download size={20} />
            Data Management
          </h3>
        </div>
        <div className="sd-stack">
          <button className="sd-list-btn">
            Export My Data
            <ChevronRight size={16} />
          </button>
          <button className="sd-list-btn">
            Download Transcript
            <ChevronRight size={16} />
          </button>
          <button className="sd-list-btn danger">
            Delete Account
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;