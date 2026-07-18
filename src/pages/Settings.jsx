import React, { useState, useEffect } from 'react';
import { IoSettingsOutline, IoRefreshOutline, IoWarningOutline, IoCardOutline } from 'react-icons/io5';
import useFinance from '../hooks/useFinance';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';

const Settings = () => {
  const { resetMockData } = useFinance();

  // Local preferences state
  const [currency, setCurrency] = useState('₹');
  const [defaultPayment, setDefaultPayment] = useState('Cash');
  const [enableAlerts, setEnableAlerts] = useState(true);
  const [alertThreshold, setAlertThreshold] = useState('80');

  // Messages
  const [successMsg, setSuccessMsg] = useState('');

  // Load preferences from localStorage on mount
  useEffect(() => {
    const prefs = localStorage.getItem('ft_preferences');
    if (prefs) {
      try {
        const parsed = JSON.parse(prefs);
        setCurrency(parsed.currency || '₹');
        setDefaultPayment(parsed.defaultPayment || 'Cash');
        setEnableAlerts(parsed.enableAlerts !== undefined ? parsed.enableAlerts : true);
        setAlertThreshold(parsed.alertThreshold || '80');
      } catch (e) {
        // use defaults
      }
    }
  }, []);

  const handleSavePreferences = (e) => {
    e.preventDefault();
    setSuccessMsg('');
    
    const prefs = {
      currency,
      defaultPayment,
      enableAlerts,
      alertThreshold
    };
    
    localStorage.setItem('ft_preferences', JSON.stringify(prefs));
    setSuccessMsg('Application preferences saved successfully.');
  };

  const handleResetDatabase = () => {
    if (window.confirm('WARNING: This will wipe ALL your recorded transactions, savings goals, and budgets, and re-seed the system with default sample data. Are you sure you want to continue?')) {
      resetMockData();
      alert('Mock database has been reset to default values.');
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Title */}
      <div>
        <h2 className="text-2xl font-black text-secondary-900 tracking-tight">System Settings</h2>
        <p className="text-xs text-secondary-500 mt-1">Configure global application variables and preferences</p>
      </div>

      {successMsg && <Alert variant="success" message={successMsg} onClose={() => setSuccessMsg('')} />}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Preference Form Card */}
        <Card className="p-6 lg:col-span-2 space-y-6">
          <div>
            <h3 className="text-base font-bold text-secondary-900 flex items-center gap-2">
              <IoSettingsOutline className="w-5 h-5 text-primary" />
              <span>General Preferences</span>
            </h3>
            <p className="text-xs text-secondary-400 mt-0.5">Customize UI presentation and formats</p>
          </div>

          <form onSubmit={handleSavePreferences} className="space-y-5">
            {/* Currency settings */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-secondary-700">Reporting Currency</label>
              <select
                className="w-full bg-secondary-50 border border-secondary-100 rounded-xl px-4 py-2.5 text-sm text-secondary-800 focus:outline-none focus:bg-white"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                <option value="₹">INR (₹) - Indian Rupee</option>
                <option value="$">USD ($) - US Dollar</option>
                <option value="€">EUR (€) - Euro</option>
                <option value="£">GBP (£) - British Pound</option>
                <option value="¥">JPY (¥) - Japanese Yen</option>
              </select>
            </div>

            {/* Default payment setting */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-secondary-700">Default Log Payment Method</label>
              <select
                className="w-full bg-secondary-50 border border-secondary-100 rounded-xl px-4 py-2.5 text-sm text-secondary-800 focus:outline-none focus:bg-white"
                value={defaultPayment}
                onChange={(e) => setDefaultPayment(e.target.value)}
              >
                <option value="Cash">Cash</option>
                <option value="Debit Card">Debit Card</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Net Banking">Net Banking</option>
                <option value="UPI">UPI</option>
              </select>
            </div>

            {/* Notification alert Toggles */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-bold text-secondary-800">Enable Budget Threshold Warnings</label>
                  <p className="text-[10px] text-secondary-400">Alert me when category spending exceeds threshold limits</p>
                </div>
                <input
                  type="checkbox"
                  className="h-5 w-5 text-primary rounded border-secondary-200 focus:ring-primary/20"
                  checked={enableAlerts}
                  onChange={(e) => setEnableAlerts(e.target.checked)}
                />
              </div>

              {enableAlerts && (
                <div className="flex flex-col gap-1.5 animate-slide-down">
                  <label className="text-xs font-semibold text-secondary-700">Alert Warning Threshold (%)</label>
                  <select
                    className="w-full bg-secondary-50 border border-secondary-100 rounded-xl px-4 py-2 text-xs text-secondary-800 focus:outline-none focus:bg-white"
                    value={alertThreshold}
                    onChange={(e) => setAlertThreshold(e.target.value)}
                  >
                    <option value="70">70% of Budget Limit</option>
                    <option value="80">80% of Budget Limit</option>
                    <option value="90">90% of Budget Limit</option>
                    <option value="100">100% (Strict Breaches Only)</option>
                  </select>
                </div>
              )}
            </div>

            <Button type="submit" variant="primary" className="pt-2">
              Save Preferences
            </Button>
          </form>
        </Card>

        {/* Database control panel (Red Danger Block) */}
        <Card className="p-6 border border-danger/20 bg-danger-50/20 flex flex-col justify-between space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-danger">
              <IoWarningOutline className="w-6 h-6" />
              <h3 className="text-base font-extrabold">Danger Zone</h3>
            </div>
            <p className="text-xs text-secondary-600 leading-relaxed">
              Resetting the system will erase all your current custom transaction items, budgets configuration, and savings logs, restoring the database back to default initial seed metrics. This cannot be undone.
            </p>
          </div>

          <Button
            onClick={handleResetDatabase}
            variant="danger"
            className="w-full flex items-center justify-center gap-2"
            icon={<IoRefreshOutline className="w-5 h-5" />}
          >
            Reset Database to Seeds
          </Button>
        </Card>

      </div>
    </div>
  );
};

export default Settings;
