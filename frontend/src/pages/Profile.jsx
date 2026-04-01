import React from 'react';

const Profile = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-text-1">Account Settings</h1>
        <p className="text-text-2">Manage your profile and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface border border-border-1 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-text-1 mb-4">Profile Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-1 mb-2">Name</label>
              <input type="text" className="w-full px-3 py-2 bg-base border border-border-1 rounded text-text-1" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-1 mb-2">Email</label>
              <input type="email" className="w-full px-3 py-2 bg-base border border-border-1 rounded text-text-1" />
            </div>
            <button className="px-4 py-2 bg-navy text-white rounded hover:bg-navy2 transition-colors">
              Update Profile
            </button>
          </div>
        </div>

        <div className="bg-surface border border-border-1 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-text-1 mb-4">Alert Email Configuration</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-1 mb-2">Alert Email</label>
              <input type="email" className="w-full px-3 py-2 bg-base border border-border-1 rounded text-text-1" />
            </div>
            <div>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 text-navy rounded" />
                <span className="text-text-1">Enable daily risk summaries</span>
              </label>
            </div>
            <button className="px-4 py-2 bg-navy text-white rounded hover:bg-navy2 transition-colors">
              Save Email Settings
            </button>
          </div>
        </div>

        <div className="bg-surface border border-border-1 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-text-1 mb-4">Preferences</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-1 mb-2">Default Risk Threshold</label>
              <input type="number" className="w-full px-3 py-2 bg-base border border-border-1 rounded text-text-1" />
            </div>
            <div>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 text-navy rounded" />
                <span className="text-text-1">Show advanced risk metrics</span>
              </label>
            </div>
          </div>
        </div>

        <div className="bg-surface border border-red rounded-lg p-6">
          <h2 className="text-lg font-semibold text-red mb-4">Danger Zone</h2>
          <div className="space-y-4">
            <p className="text-text-2 text-sm">
              Once you delete your account, there is no going back. Please be certain.
            </p>
            <button className="px-4 py-2 bg-red text-white rounded hover:bg-red/80 transition-colors">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
