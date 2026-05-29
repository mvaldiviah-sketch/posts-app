import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = '/api/posts';

// Thunks
export const fetchPosts = createAsyncThunk('posts/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Failed to fetch posts');
    return await res.json();
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const createPost = createAsyncThunk('posts/create', async ({ name, description }, { rejectWithValue }) => {
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description }),
    });
    if (!res.ok) throw new Error('Failed to create post');
    return await res.json();
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const deletePost = createAsyncThunk('posts/delete', async (id, { rejectWithValue }) => {
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete post');
    return await res.json();
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    items: [],       // all posts from server (loaded once)
    filter: '',      // local filter string
    status: 'idle',  // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {
    setFilter(state, action) {
      state.filter = action.payload;
    },
  },
  extraReducers: (builder) => {
    // fetchPosts
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });

    // createPost
    builder.addCase(createPost.fulfilled, (state, action) => {
      state.items.unshift(action.payload);
    });

    // deletePost
    builder.addCase(deletePost.fulfilled, (state, action) => {
      state.items = state.items.filter((p) => p.id !== action.payload.id);
    });
  },
});

export const { setFilter } = postsSlice.actions;

// Selectors
export const selectAllPosts = (state) => state.posts.items;
export const selectFilter = (state) => state.posts.filter;
export const selectFilteredPosts = (state) => {
  const filter = state.posts.filter.toLowerCase();
  if (!filter) return state.posts.items;
  return state.posts.items.filter((p) => p.name.toLowerCase().includes(filter));
};
export const selectStatus = (state) => state.posts.status;

export default postsSlice.reducer;
