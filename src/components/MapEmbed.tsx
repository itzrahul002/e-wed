import React, { Component } from 'react';
interface MapEmbedProps {
  location?: string;
  className?: string;
}
export function MapEmbed({
  location = 'Mumbai India',
  className = ''
}: MapEmbedProps) {
  const handleOpen = () => {
    window.open(
      `https://maps.google.com/?q=${encodeURIComponent(location)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };
  return (
    <button
      onClick={handleOpen}
      className={`w-full rounded-xl overflow-hidden ${className}`}
      aria-label={`Open ${location} in Google Maps`}>

      <div
        className="w-full h-32 flex items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, #2D1018, #3D1520)',
          border: '1px solid rgba(139, 26, 47, 0.4)'
        }}>

        <span
          className="font-body text-sm"
          style={{
            color: '#C4956A'
          }}>

          📍 {location}
        </span>
      </div>
    </button>);

}