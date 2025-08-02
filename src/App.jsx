import React from 'react';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import TrialHome from './Features/Trial/TrialHome';
import Questions from './Features/Trial/Questions';
import { Provider } from "react-redux";
import store from './Redux/store';

const App = () => {
  const routes = createBrowserRouter([
    {path:"/", element: <TrialHome /> },
    {path:"/questions",element:<Questions/>}
  ])
 
  return (
    <Provider store={store}>
      <RouterProvider router={routes}>
        
      </RouterProvider>
    </Provider>
  );
}

export default App;
