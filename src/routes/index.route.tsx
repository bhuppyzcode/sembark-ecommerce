import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
import GuestRoutes from "./guest.routes";

const routes = createBrowserRouter(
  createRoutesFromElements(
    <>
      {GuestRoutes}
      <Route path="*" element={<>404. Page Not Found!</>} />
    </>
  )
)

export default routes