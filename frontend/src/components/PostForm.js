import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createPost } from '../store/postsSlice';

function PostForm() {
  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleCreate = () => {
    if (!name.trim() || !description.trim()) return;
    dispatch(createPost({ name: name.trim(), description: description.trim() }));
    setName('');
    setDescription('');
  };

  return (
    <div className="post-form">
      <input
        type="text"
        placeholder="Nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="form-input"
      />
      <input
        type="text"
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="form-input"
      />
      <button onClick={handleCreate} className="btn-create">
        Crear
      </button>
    </div>
  );
}

export default PostForm;
