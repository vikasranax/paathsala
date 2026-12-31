'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { getOwnContact } from '@/lib/profileContact';
import ToggleSwitch from './ToggleSwitch';

type Props = {
  userId: string;
  contactLoaded: boolean;
  initial: {
    displayName: string;
    bio: string;
    city: string;
    contactEmail: string;
    showCity: boolean;
    showEmail: boolean;
    onLeaderboard: boolean;
  };
  onClose: () => void;
  onSaved: (updates: Partial<Props['initial']>) => void;
};

export default function SettingsModal({ userId, contactLoaded, initial, onClose, onSaved }: Props) {
  const [displayName, setDisplayName] = useState(initial.displayName);
  const [bio, setBio] = useState(initial.bio);
  const [city, setCity] = useState(initial.city);
  const [contactEmail, setContactEmail] = useState(initial.contactEmail);
  const [showCity, setShowCity] = useState(initial.showCity);
  const [showEmail, setShowEmail] = useState(initial.showEmail);
  const [onLeaderboard, setOnLeaderboard] = useState(initial.onLeaderboard);
  const [gender, setGender] = useState('');
  useEffect(() => {
    getOwnContact().then((c) => setGender(c?.gender ?? ''));
  }, []);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  async function handleSave() {
    setSaving(true);
    setError('');
    const { error: saveError } = await supabase
      .from('profiles')
      .update({
        display_name: displayName.trim() || initial.displayName,
        bio,
        // Left out when not loaded, so a blank box never overwrites them.
        ...(contactLoaded ? { city, contact_email: contactEmail, gender: gender || null } : {}),
        show_city: showCity,
        show_email: showEmail,
        show_on_leaderboard: onLeaderboard,
      })
      .eq('id', userId);
    setSaving(false);
    if (saveError) {
      console.error('settings save error:', saveError);
      setError('Could not save. Please try again.');
      return;
    }
    onSaved({ displayName: displayName.trim() || initial.displayName, bio, city, contactEmail, showCity, showEmail, onLeaderboard });
    onClose();
  }

  return (
    <div
      onClick={onClose}
      className="hide-scrollbar"
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '20px' }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="hide-scrollbar"
        style={{ background: 'var(--surface)', border: '1px solid var(--border)', maxWidth: '480px', width: '100%', maxHeight: '85vh', overflowY: 'auto', padding: '28px', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 className="font-display text-xl" style={{ color: 'var(--indigo)' }}>Settings</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Display name</label>
        <input
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          style={{ width: '100%', padding: '8px', border: '1px solid var(--border)', background: 'var(--paper)', color: 'var(--ink)', marginBottom: '16px' }}
        />

        <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Bio</label>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows={3}
          style={{ width: '100%', padding: '8px', border: '1px solid var(--border)', background: 'var(--paper)', color: 'var(--ink)', marginBottom: '16px', fontFamily: 'inherit' }}
        />

        <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>City</label>
        <input
          value={city}
          disabled={!contactLoaded}
          onChange={(e) => setCity(e.target.value)}
          style={{ width: '100%', padding: '8px', border: '1px solid var(--border)', background: 'var(--paper)', color: 'var(--ink)', marginBottom: '10px' }}
        />
        <ToggleSwitch checked={showCity} onChange={setShowCity} label="City visibility" />

        <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Contact email</label>
        <input
          value={contactEmail}
          disabled={!contactLoaded}
          onChange={(e) => setContactEmail(e.target.value)}
          style={{ width: '100%', padding: '8px', border: '1px solid var(--border)', background: 'var(--paper)', color: 'var(--ink)', marginBottom: '10px' }}
        />
        <ToggleSwitch checked={showEmail} onChange={setShowEmail} label="Email visibility" />

        <ToggleSwitch checked={onLeaderboard} onChange={setOnLeaderboard} label="Leaderboard visibility" />
        <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)', margin: '12px 0 4px' }}>Gender (private, picks your starting robot)</label>
        <select value={gender} disabled={!contactLoaded} onChange={(e) => setGender(e.target.value)} style={{ width: '100%', padding: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)' }}>
          <option value="">Not set</option>
          <option value="male">Male (Nova Bot)</option>
          <option value="female">Female (Ruby Bot)</option>
        </select>
        {!contactLoaded && <p style={{ color: 'var(--kumkum)', fontSize: '13px' }}>City and email could not be loaded. Reload the page to edit them.</p>}
        {error && <p role="alert" style={{ color: 'var(--kumkum)', fontSize: '13px' }}>{error}</p>}

        <button
          onClick={handleSave}
          disabled={saving}
          style={{ width: '100%', padding: '10px', background: 'var(--marigold)', color: 'var(--ink)', border: 'none', fontWeight: 600, marginTop: '20px' }}
        >
          {saving ? 'Saving...' : 'Save changes'}
        </button>
      </div>
    </div>
  );
}
