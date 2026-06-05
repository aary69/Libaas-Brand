'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Save, Store, CreditCard, Truck, Bell, Shield, Upload, Copy, CheckCircle2, Loader2, QrCode, Building2, Smartphone } from 'lucide-react';

const TABS = [
  { id: 'general',       label: 'General Info',   icon: Store },
  { id: 'payment',       label: 'Payments',        icon: CreditCard },
  { id: 'shipping',      label: 'Shipping',        icon: Truck },
  { id: 'notifications', label: 'Notifications',   icon: Bell },
  { id: 'security',      label: 'Security',        icon: Shield },
];

interface PaymentSettings {
  upiId: string;
  upiName: string;
  qrImageUrl: string;
  bankName: string;
  bankAccountNumber: string;
  bankIfsc: string;
  bankAccountHolder: string;
  paymentEnabled: boolean;
  paymentNote: string;
}

function PaymentsTab() {
  const [settings, setSettings]   = useState<PaymentSettings>({
    upiId: '', upiName: 'Libaas Chikankari Closet', qrImageUrl: '',
    bankName: '', bankAccountNumber: '', bankIfsc: '', bankAccountHolder: '',
    paymentEnabled: true,
    paymentNote: 'Please complete your payment and enter the UTR/transaction ID below.',
  });
  const [loading,   setLoading]   = useState(true);
  const [saving,    setSaving]    = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saved,     setSaved]     = useState(false);
  const [copied,    setCopied]    = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch('/api/settings')
      .then(r => r.json())
      .then(({ data }) => { if (data) setSettings(s => ({ ...s, ...data })); })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  const handleQrUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const form = new FormData();
      form.append('file', file);
      const res = await fetch('/api/upload/signature', { method: 'POST' });
      const { signature, timestamp, cloudName, apiKey } = await res.json();

      const cloudForm = new FormData();
      cloudForm.append('file', file);
      cloudForm.append('api_key', apiKey);
      cloudForm.append('timestamp', timestamp);
      cloudForm.append('signature', signature);
      cloudForm.append('folder', 'libaas/qr');

      const upload = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: 'POST', body: cloudForm,
      });
      const { secure_url } = await upload.json();
      setSettings(s => ({ ...s, qrImageUrl: secure_url }));
    } catch (err) {
      console.error('QR upload failed', err);
    } finally {
      setUploading(false);
    }
  };

  const copyUpi = () => {
    navigator.clipboard.writeText(settings.upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) return (
    <div className="admin-card">
      <div className="admin-card__body p-12 flex items-center justify-center">
        <Loader2 className="size-6 text-pink-500 animate-spin" />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Enable/Disable Toggle */}
      <div className="admin-card">
        <div className="admin-card__header">
          <div>
            <div className="admin-card__title">Payment Status</div>
            <div className="admin-card__subtitle">Enable or disable the UPI payment option at checkout</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={settings.paymentEnabled}
              onChange={e => setSettings(s => ({ ...s, paymentEnabled: e.target.checked }))}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-500"></div>
          </label>
        </div>
      </div>

      {/* UPI Details */}
      <div className="admin-card">
        <div className="admin-card__header">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-50 rounded-lg">
              <Smartphone className="size-5 text-purple-600" />
            </div>
            <div>
              <div className="admin-card__title">UPI Details</div>
              <div className="admin-card__subtitle">Shown to buyers at checkout for payment</div>
            </div>
          </div>
        </div>
        <div className="admin-card__body p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">UPI ID *</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. libaas@paytm"
                  value={settings.upiId}
                  onChange={e => setSettings(s => ({ ...s, upiId: e.target.value }))}
                  className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors font-mono"
                />
                {settings.upiId && (
                  <button
                    onClick={copyUpi}
                    title="Copy UPI ID"
                    className="px-3 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg transition-colors"
                  >
                    {copied ? <CheckCircle2 className="size-4 text-green-600" /> : <Copy className="size-4 text-gray-500" />}
                  </button>
                )}
              </div>
              <p className="text-[11px] text-gray-400">This will be displayed with a copy button at checkout</p>
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">Account Name (shown to buyer)</label>
              <input
                type="text"
                placeholder="e.g. Libaas Chikankari Closet"
                value={settings.upiName}
                onChange={e => setSettings(s => ({ ...s, upiName: e.target.value }))}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">Payment Note (shown at checkout)</label>
            <textarea
              rows={2}
              value={settings.paymentNote}
              onChange={e => setSettings(s => ({ ...s, paymentNote: e.target.value }))}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors leading-relaxed"
            />
          </div>
        </div>
      </div>

      {/* QR Code */}
      <div className="admin-card">
        <div className="admin-card__header">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <QrCode className="size-5 text-blue-600" />
            </div>
            <div>
              <div className="admin-card__title">UPI QR Code</div>
              <div className="admin-card__subtitle">Upload your payment QR code image — buyers will scan this</div>
            </div>
          </div>
        </div>
        <div className="admin-card__body p-6">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* QR Preview */}
            <div className="flex-shrink-0">
              {settings.qrImageUrl ? (
                <div className="relative group">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={settings.qrImageUrl}
                    alt="UPI QR Code"
                    className="w-40 h-40 object-contain border-2 border-gray-200 rounded-2xl p-2 bg-white shadow-sm"
                  />
                  <button
                    onClick={() => setSettings(s => ({ ...s, qrImageUrl: '' }))}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                  >×</button>
                </div>
              ) : (
                <div className="w-40 h-40 border-2 border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center gap-2 bg-gray-50">
                  <QrCode className="size-10 text-gray-300" />
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider">No QR yet</span>
                </div>
              )}
            </div>

            {/* Upload Controls */}
            <div className="flex-1 space-y-4">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">Upload QR Image</label>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleQrUpload} />
                <button
                  onClick={() => fileRef.current?.click()}
                  disabled={uploading}
                  className="flex items-center gap-2 px-4 py-2.5 bg-pink-50 hover:bg-pink-100 border border-pink-200 rounded-lg text-sm font-medium text-pink-700 transition-colors disabled:opacity-50"
                >
                  {uploading
                    ? <><Loader2 className="size-4 animate-spin" /> Uploading…</>
                    : <><Upload className="size-4" /> Choose QR Image</>
                  }
                </button>
                <p className="text-[11px] text-gray-400">Recommended: 400×400px PNG. Export from PhonePe, GPay, or Paytm.</p>
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">Or paste image URL</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={settings.qrImageUrl}
                  onChange={e => setSettings(s => ({ ...s, qrImageUrl: e.target.value }))}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors font-mono"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bank Details */}
      <div className="admin-card">
        <div className="admin-card__header">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-50 rounded-lg">
              <Building2 className="size-5 text-green-600" />
            </div>
            <div>
              <div className="admin-card__title">Bank Account Details (Optional)</div>
              <div className="admin-card__subtitle">For buyers who prefer NEFT / IMPS transfer</div>
            </div>
          </div>
        </div>
        <div className="admin-card__body p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">Account Holder Name</label>
              <input
                type="text"
                placeholder="e.g. Libaas Chikankari Closet"
                value={settings.bankAccountHolder}
                onChange={e => setSettings(s => ({ ...s, bankAccountHolder: e.target.value }))}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">Bank Name</label>
              <input
                type="text"
                placeholder="e.g. HDFC Bank"
                value={settings.bankName}
                onChange={e => setSettings(s => ({ ...s, bankName: e.target.value }))}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">Account Number</label>
              <input
                type="text"
                placeholder="e.g. 1234567890"
                value={settings.bankAccountNumber}
                onChange={e => setSettings(s => ({ ...s, bankAccountNumber: e.target.value }))}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 font-mono transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">IFSC Code</label>
              <input
                type="text"
                placeholder="e.g. HDFC0001234"
                value={settings.bankIfsc}
                onChange={e => setSettings(s => ({ ...s, bankIfsc: e.target.value.toUpperCase() }))}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 font-mono uppercase transition-colors"
              />
            </div>
          </div>
          <p className="text-[11px] text-gray-400">Leave blank if you only want to accept UPI payments.</p>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleSave}
          disabled={saving}
          className="admin-btn-primary px-8"
          size="lg"
        >
          {saving ? <><Loader2 className="size-4 mr-2 animate-spin" />Saving…</> :
           saved  ? <><CheckCircle2 className="size-4 mr-2 text-green-400" />Saved!</> :
                    <><Save className="size-4 mr-2" />Save Payment Settings</>}
        </Button>
      </div>
    </div>
  );
}

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  const currentTab = TABS.find(t => t.id === activeTab) || TABS[0];
  const CurrentIcon = currentTab.icon;

  return (
    <div className="admin-dashboard max-w-5xl">
      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Settings</h1>
          <p className="admin-page-subtitle">Manage your store preferences and configurations</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Settings Navigation */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-1">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-pink-600 shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-100'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100 border border-transparent'
              }`}
            >
              <tab.icon className={`size-4 ${activeTab === tab.id ? 'text-pink-600' : 'text-gray-400'}`} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Settings Content Area */}
        <div className="flex-1 w-full space-y-6">
          {activeTab === 'general' ? (
            <>
              <div className="admin-card">
                <div className="admin-card__header">
                  <div>
                    <div className="admin-card__title">Store Details</div>
                    <div className="admin-card__subtitle">Your brand and contact information</div>
                  </div>
                </div>
                <div className="admin-card__body p-6 space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">Store Name</label>
                      <input type="text" defaultValue="Libaas Chikankari Closet" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">Contact Email</label>
                      <input type="email" defaultValue="hello@libaas.com" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">Store Description</label>
                      <textarea rows={4} defaultValue="Premium handcrafted Chikankari apparel straight from the artisans of Lucknow." className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors leading-relaxed"></textarea>
                    </div>
                  </div>
                </div>
              </div>

              <div className="admin-card">
                <div className="admin-card__header">
                  <div>
                    <div className="admin-card__title">Store Address</div>
                    <div className="admin-card__subtitle">Physical location for invoices and returns</div>
                  </div>
                </div>
                <div className="admin-card__body p-6 space-y-5">
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">Street Address</label>
                    <input type="text" defaultValue="Sector 18, Block B, Warehouse 42" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-2">
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">City</label>
                      <input type="text" defaultValue="Lucknow" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">State</label>
                      <input type="text" defaultValue="Uttar Pradesh" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">PIN Code</label>
                      <input type="text" defaultValue="226010" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors" />
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : activeTab === 'payment' ? (
            <PaymentsTab />
          ) : (
            <div className="admin-card">
              <div className="admin-card__body p-12 text-center">
                <CurrentIcon className="size-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">Configure {currentTab.label}</h3>
                <p className="text-gray-500 max-w-md mx-auto text-sm">
                  This section allows you to manage settings related to {currentTab.label.toLowerCase()}.
                </p>
                <Button variant="outline" className="mt-6 border-gray-200">
                  Documentation &amp; Help
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
