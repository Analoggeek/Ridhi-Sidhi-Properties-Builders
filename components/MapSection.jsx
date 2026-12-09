'use client';

import { useState } from 'react';

const OFFICE = {
  lat: 29.9227,
  lng: 73.878,
  address: 'C-12, Ridhi Sidhi 2nd, near Pari Chowk, Sri Ganganagar, Rajasthan 335001',
};

function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function MapSection({ dark = false }) {
  const [me, setMe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const findMe = () => {
    setError('');
    if (!navigator.geolocation) {
      setError('Your browser does not support location access.');
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLoading(false);
        setMe({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      () => {
        setLoading(false);
        setError('Please allow location permission in your browser.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(OFFICE.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const myMapSrc = me
    ? `https://maps.google.com/maps?q=${me.lat},${me.lng}&z=14&output=embed`
    : mapSrc;

  const directionsUrl = me
    ? `https://www.google.com/maps/dir/?api=1&origin=${me.lat},${me.lng}&destination=${OFFICE.lat},${OFFICE.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${OFFICE.lat},${OFFICE.lng}`;

  const distance = me ? haversine(me.lat, me.lng, OFFICE.lat, OFFICE.lng) : null;

  return (
    <div className={`overflow-hidden rounded-3xl border ${dark ? 'border-white/10' : 'border-ink/10'} shadow-soft`}>
      <div className="relative">
        <iframe
          title="Ridhi Sidhi Properties & Builders location map"
          src={myMapSrc}
          className="map-frame h-[300px] w-full sm:h-[360px] md:h-[420px]"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
        {/* Overlay card */}
        <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 md:right-auto md:w-[340px]">
          <div className="glass-panel p-3.5 sm:p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-brass">Our Office</p>
            <p className="mt-1.5 text-[13.5px] font-semibold leading-snug text-ink">{OFFICE.address}</p>

            {distance !== null && (
              <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-forest/10 px-3 py-1 text-[11.5px] font-bold text-forest">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                You are {distance < 1 ? `${Math.round(distance * 1000)} m` : `${distance.toFixed(1)} km`} away
              </p>
            )}

            {error && <p className="mt-2 text-[11.5px] font-semibold text-clay">{error}</p>}

            <div className="mt-3 flex flex-wrap gap-2">
              <button onClick={findMe} disabled={loading} className="btn bg-ink px-4 py-2.5 text-[12px] text-cream disabled:opacity-60">
                {loading ? 'Locating…' : me ? 'Refresh Location' : 'Find My Location'}
              </button>
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn border border-brass/50 bg-brass/10 px-4 py-2.5 text-[12px] text-ink hover:bg-brass/20">
                {me ? 'Get Directions' : 'Open in Maps'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
