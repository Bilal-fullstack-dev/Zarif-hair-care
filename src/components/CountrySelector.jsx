import React from 'react';
import { Globe } from 'lucide-react';
import { COUNTRIES } from '../data/countries';
import { useCart } from '../context/CartContext';

export default function CountrySelector({ id = 'country-selector' }) {
  const { country, selectCountry } = useCart();

  return (
    <label className="selector-pill" htmlFor={id} title="Select Shipping Region">
      <Globe size={14} aria-hidden="true" />
      <select
        id={id}
        aria-label="Select Shipping Country"
        value={country.code}
        onChange={(e) => selectCountry(e.target.value)}
      >
        {COUNTRIES.map((c) => (
          <option key={c.code} value={c.code}>
            {c.code === 'AE' ? 'UAE' : c.code === 'INTL' ? 'Global' : c.name}
          </option>
        ))}
      </select>
    </label>
  );
}
