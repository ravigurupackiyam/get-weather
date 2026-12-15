import React from 'react'

function RecentSearches({ recent, onSelect, onClear, disabled }) {
  if (!recent.length) return null;

  return (
    <div className="recent">
      {recent.map((city) => (
        <button key={city} onClick={() => onSelect(city)} disabled={disabled}>
          {city}
        </button>
      ))}
      <button className="clear" onClick={onClear}>
        Clear
      </button>
    </div>
  )
}

export default RecentSearches