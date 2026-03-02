import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "../node_modules/bootstrap-icons/font/bootstrap-icons.css";
import "../node_modules/bootstrap/dist/js/bootstrap.bundle.js";
import { CookiesProvider } from "react-cookie";
import { Index } from "./App.js";
import { Provider } from "react-redux";
import store from "./video-tutorial/store/store.js";
import "./index.css";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CookiesProvider>
      <Provider store={store}>
        <Index />
      </Provider>
    </CookiesProvider>
  </StrictMode>,
);
