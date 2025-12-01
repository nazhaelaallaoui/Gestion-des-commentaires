import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  comments: [
    { id: '1', user: 'Alice', texte: 'Super article, merci' },
    { id: '2', user: 'Bob', texte: 'Très instructif !' },
  ],
};

const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    addComment: {
      reducer(state, action) {
        state.comments.push({
          id: nanoid(),
          user: action.payload.user,
          texte: action.payload.texte
        });
      },
      prepare({ user, texte }) {
        return { payload: { user, texte } };
      },
    },
    resetComments: (state) => {
      state.comments = [];
    },
    deleteComment: (state, action) => {
      state.comments = state.comments.filter(comment => comment.id !== action.payload);
    },
  },
});

export const { addComment, resetComments, deleteComment } = commentsSlice.actions;

export default commentsSlice.reducer;