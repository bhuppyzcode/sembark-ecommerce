import { Outlet } from "react-router-dom"
import Header from "./header"
import { Box } from "@mui/material"

function Layout() {
  return (
    <Box sx={{
      display: "grid",
      minHeight: "100vh",
      gridTemplateRows: "auto 1fr"
    }}>
      <Header />
      <Outlet />
    </Box>
  )
}

export default Layout