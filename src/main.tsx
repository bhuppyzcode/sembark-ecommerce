import { CartProvider } from "./context/cart-context.tsx";
import { RouterProvider } from "react-router-dom";
import routes from "./routes/index.route.tsx";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@mui/material";
import store from "./redux/store/index.ts";
import { Provider } from "react-redux";
import theme from "./utils/theme.ts";
import "./assets/app.css"

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <ThemeProvider theme={theme}>
      <CartProvider>
        <RouterProvider router={routes} />
      </CartProvider>
    </ThemeProvider>
  </Provider>
);