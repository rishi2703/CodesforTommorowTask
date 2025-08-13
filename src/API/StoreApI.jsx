import { configureStore, createSlice } from "@reduxjs/toolkit";

const postsSlice = createSlice({
  name: "posts",
  initialState: {
    allPosts: [],
    currentPage: 1,
    postsPerPage: 6,
    loading: true,
  },
  reducers: {
    setPosts(state, action) {
      state.allPosts = action.payload;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
    deletePost(state, action) {
      const postId = action.payload;
      // remove using filter
      state.allPosts = state.allPosts.filter((post) => post.id !== postId);

      // adjust page if current page becomes empty
      const indexOfLast = state.currentPage * state.postsPerPage;
      const indexOfFirst = indexOfLast - state.postsPerPage;
      const currentPosts = state.allPosts.slice(indexOfFirst, indexOfLast);

      if (currentPosts.length === 0 && state.currentPage > 1) {
        state.currentPage -= 1; // shift back a page if needed
      }
    },
  },
});

export const { setPosts, setLoading, setCurrentPage, deletePost } =
  postsSlice.actions;

export const store = configureStore({
  reducer: {
    posts: postsSlice.reducer,
  },
});
