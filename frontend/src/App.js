import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts, selectStatus } from './store/postsSlice';
import PostFilter from './components/PostFilter';
import PostList from './components/PostList';
import PostForm from './components/PostForm';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const status = useSelector(selectStatus);

  // Load posts only once when the view mounts
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchPosts());
    }
  }, [status, dispatch]);

  return (
    <div className="app-container">
      <h2 className="app-title">Propuesta visual</h2>
      <div className="app-box">
        <PostFilter />
        <PostList />
        <PostForm />
      </div>
    </div>
  );
}

export default App;
