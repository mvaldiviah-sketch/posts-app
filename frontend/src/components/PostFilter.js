import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setFilter } from '../store/postsSlice';

function PostFilter() {
  const dispatch = useDispatch();
  const [inputValue, setInputValue] = useState('');

  const handleSearch = () => {
    dispatch(setFilter(inputValue));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Filtro de Nombre"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        className="filter-input"
      />
      <button onClick={handleSearch} className="btn-search">
        Buscar
      </button>
    </div>
  );
}

export default PostFilter;
