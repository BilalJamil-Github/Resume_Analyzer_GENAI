import { RouterProvider } from "react-router-dom";
import { router } from "./app.routes.jsx";

import * as ReactDOM from "react-dom";
import * as React from "react";

import { AuthProvider } from "./features/auth/auth.context.jsx";
import { InterviewProvider } from "./features/interview/interview.context.jsx";

function App() {
  window.React2 = React;

  return (
    <InterviewProvider>
      <AuthProvider>
        <RouterProvider router={router}></RouterProvider>
      </AuthProvider>
    </InterviewProvider>
  );
}

export default App;
