import React from 'react';
import { Provider } from 'react-redux';
import { store } from './app/store';
import Comments from './features/comments/Comments';

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <Comments />
      </div>
    </Provider>
  );
}

export default App;
