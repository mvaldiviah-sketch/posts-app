import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deletePost, selectFilteredPosts, selectStatus } from '../store/postsSlice';

function PostList() {
  const dispatch = useDispatch();
  const posts = useSelector(selectFilteredPosts);
  const status = useSelector(selectStatus);

  if (status === 'loading') {
    return <p className="status-msg">Cargando posts...</p>;
  }

  if (status === 'failed') {
    return <p className="status-msg error">Error al cargar los posts.</p>;
  }

  return (
    <table className="posts-table">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        {posts.length === 0 ? (
          <tr>
            <td colSpan={3} className="empty-msg">
              No hay posts
            </td>
          </tr>
        ) : (
          posts.map((post) => (
            <tr key={post.id}>
              <td>{post.name}</td>
              <td>{post.description}</td>
              <td>
                <button
                  className="btn-delete"
                  onClick={() => dispatch(deletePost(post.id))}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default PostList;
