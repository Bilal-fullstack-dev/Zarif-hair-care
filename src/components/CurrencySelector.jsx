import React from 'react';
import { CURRENCIES } from '../data/countries';
import { useCart } from '../context/CartContext';

export default function CurrencySelector({ id = 'currency-selector' }) {
  const { currency, selectCurrency } = useCart();

  return (
    <label className="selector-pill" htmlFor={id} title="Select Display Currency">
      <select
        id={id}
        aria-label="Select Currency"
        value={currency.code}
        onChange={(e) => selectCurrency(e.target.value)}
      >
        {Object.values(CURRENCIES).map((curr) => (
          <option key={curr.code} value={curr.code}>
            {curr.code}
          </option>
        ))}
      </select>
    </label>
  );
}
