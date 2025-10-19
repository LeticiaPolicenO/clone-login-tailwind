import React from 'react';

const InputField = ({ type = 'text', placeholder, value, onChange }) => (
  <input
    type={type}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    // Inputs Claros: fundo insta-input-bg (cinza claro), borda insta-input-border (fina)
    className="w-full p-3 mb-2 text-sm border border-insta-input-border rounded-sm bg-insta-input-bg focus:outline-none focus:ring-0 focus:border-gray-400"
  />
);

export default InputField;