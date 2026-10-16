import { createRoot } from "react-dom/client";
import "./index.css";
import "react-toastify/dist/ReactToastify.css";
import App from "./App.jsx";
import { store } from "./app/store/app.store.jsx";
import { Provider } from "react-redux";
import { ToastContainer } from "react-toastify";
import AppRouter from "./router/AppRouter.jsx";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <AppRouter />
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="dark"
    />
  </Provider>,
);

