import { Box, Button, IconButton, Stack, Typography } from "@mui/material";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Link } from "react-router-dom";
import menus from "./menus";

function Header() {
  return (
    <Box sx={{ p: 1, boxShadow: "0 0 12px 0 #00000020" }}>
      <Stack
        direction={"row"}
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: "600", color: "primary.main" }}>LOGO</Typography>
        <Stack direction={"row"} spacing={1}>
          {menus?.map((ele, i) => (
            <Button
              type="button"
              disableRipple
              to={ele?.path}
              component={Link}
              key={`${ele?.name}-${i}`}
              sx={{
                fontSize: 16,
                fontWeight: "400",
                textTransform: "capitalize",
                bgcolor: "transparent !important"
              }}
            >{ele?.name}
            </Button>
          ))
          }
        </Stack>
        <IconButton
          to="/cart"
          color="primary"
          component={Link}
        >
          <ShoppingCartIcon />
        </IconButton>
      </Stack>
    </Box>
  )
}

export default Header;