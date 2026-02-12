import React, { useState } from 'react';

const StudentSettings = () => {
    const [settings, setSettings] = useState({
        notifications: true,
        emailUpdates: true,
        language: 'English'
    });

    const handleSettingsChange = (setting, value) => {
        setSettings(prev => ({
            ...prev,
            [setting]: value
        }));
    };

    return (
        <div className="student-settings">
            <h2>Settings</h2>
            <div className="settings-container">
                <div className="setting-item">
                    <label>
                        Notifications
                        <input
                            type="checkbox"
                            checked={settings.notifications}
                            onChange={(e) => handleSettingsChange('notifications', e.target.checked)}
                        />
                    </label>
                </div>
                <div className="setting-item">
                    <label>
                        Email Updates
                        <input
                            type="checkbox"
                            checked={settings.emailUpdates}
                            onChange={(e) => handleSettingsChange('emailUpdates', e.target.checked)}
                        />
                    </label>
                </div>
                <div className="setting-item">
                    <label>
                        Language
                        <select
                            value={settings.language}
                            onChange={(e) => handleSettingsChange('language', e.target.value)}
                        >
                            <option value="English">English</option>
                            <option value="Spanish">Spanish</option>
                            <option value="French">French</option>
                        </select>
                    </label>
                </div>
            </div>
        </div>
    );
};

export default StudentSettings;