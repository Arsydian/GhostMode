import React, { useState } from 'react';
import { Save, UserCircle, MapPin, Mail } from 'lucide-react';

function Profile() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    aliases: ''
  });

  React.useEffect(() => {
    const saved = localStorage.getItem('userProfile');
    if (saved) {
      setFormData(JSON.parse(saved));
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('userProfile', JSON.stringify(formData));
    alert('Profile data saved securely.');
  };

  return (
    <div className="animate-fade-in">
      <header className="mb-8">
        <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Personal Data Profile</h1>
        <p style={{ color: 'hsl(var(--text-muted))' }}>
          This information is stored strictly on your local machine and uses it solely for generating removal requests.
        </p>
      </header>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass-card">
            <div className="flex-between mb-4">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><UserCircle size={20} className="text-gradient"/> Basic Info</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="input-group">
                <label className="input-label">First Name</label>
                <input type="text" name="firstName" className="input-field" placeholder="John" value={formData.firstName} onChange={handleChange} required />
              </div>
              <div className="input-group">
                <label className="input-label">Last Name</label>
                <input type="text" name="lastName" className="input-field" placeholder="Doe" value={formData.lastName} onChange={handleChange} required />
              </div>
            </div>
            <div className="input-group mt-2">
              <label className="input-label">Aliases / Maiden Names</label>
              <textarea name="aliases" className="input-field" placeholder="Separate by commas (e.g. John Smith, Johnny Doe)" value={formData.aliases} onChange={handleChange} rows={2} style={{ resize: 'vertical' }}></textarea>
            </div>
          </div>

          <div className="glass-card">
            <div className="flex-between mb-4">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Mail size={20} className="text-gradient"/> Contact</h3>
            </div>
            <div className="input-group">
              <label className="input-label">Primary Email</label>
              <input type="email" name="email" className="input-field" placeholder="john.doe@example.com" value={formData.email} onChange={handleChange} required />
              <span style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', marginTop: '4px' }}>We recommend using a dedicated email address for opt-outs.</span>
            </div>
            <div className="input-group">
              <label className="input-label">Phone Number</label>
              <input type="tel" name="phone" className="input-field" placeholder="(555) 123-4567" value={formData.phone} onChange={handleChange} />
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass-card">
            <div className="flex-between mb-4">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><MapPin size={20} className="text-gradient"/> Current Address</h3>
            </div>
            <div className="input-group">
              <label className="input-label">Street Address</label>
              <input type="text" name="address" className="input-field" placeholder="123 Privacy St" value={formData.address} onChange={handleChange} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '16px' }}>
              <div className="input-group">
                <label className="input-label">City</label>
                <input type="text" name="city" className="input-field" placeholder="Seattle" value={formData.city} onChange={handleChange} />
              </div>
              <div className="input-group">
                <label className="input-label">State</label>
                <input type="text" name="state" className="input-field" placeholder="WA" value={formData.state} onChange={handleChange} />
              </div>
              <div className="input-group">
                <label className="input-label">ZIP Code</label>
                <input type="text" name="zipCode" className="input-field" placeholder="98101" value={formData.zipCode} onChange={handleChange} />
              </div>
            </div>
          </div>

          <div className="glass-card" style={{ background: 'hsla(var(--primary), 0.05)', borderColor: 'hsla(var(--primary), 0.2)' }}>
            <h3 className="mb-4">Data Security</h3>
            <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.9rem', marginBottom: '16px' }}>
              Your personally identifiable information (PII) is securely stored locally in your browser/application directory. It is never uploaded to any central server, and is transmitted strictly over HTTPS directly to the data brokers when generating removal requests.
            </p>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <Save size={18} />
              Save Profile Data
            </button>
          </div>
        </div>

      </form>
    </div>
  );
}

export default Profile;
