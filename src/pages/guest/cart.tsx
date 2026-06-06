import { Add, DeleteOutlined, FlashOn, Remove } from "@mui/icons-material";
import { useCart } from "../../context/cart-context";

import {
  Alert, Box, Button, Card, CardMedia, Container, Grid,
  IconButton, ListItemText, Paper, Stack, Typography
} from "@mui/material";

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();

  return (
    <Container sx={{ py: 5 }}>
      <Paper elevation={0} sx={{ p: 2, mb: 4, borderRadius: 2 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: "text.primary", mb: 0.5 }}>
          Shopping Cart
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Popular choices! Don't let someone else grab them.
        </Typography>
      </Paper>

      <Grid container rowSpacing={1.5} columnSpacing={0.75}>
        {cartItems.length === 0 ?
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={0} sx={{ p: 2, mb: 4, borderRadius: 2 }}>
              <Alert severity="info" color="primary" title="">Cart is empty</Alert>
            </Paper>
          </Grid> :
          cartItems.map((item) => (
            <Grid key={item.id} size={{ xs: 12, md: 6 }}>
              <Card
                sx={{
                  p: 1,
                  gap: 2,
                  display: "flex",
                  borderRadius: 2,
                  alignItems: "center",
                  boxShadow: "0 4px 20px #00000008",
                }}
              >
                <CardMedia
                  component="img"
                  alt={item?.title}
                  image={item?.images?.[0]}
                  onError={function (e) { e.target.src = "https://placehold.co/600x400" }}
                  sx={{
                    height: 150,
                    width: "auto",
                    borderRadius: 1.5,
                    aspectRatio: "1/1",
                    objectFit: "cover",
                    transition: "transform 0.5s ease",
                  }}
                />
                <Stack spacing={0.5}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#0f172a" }}>{item.title}</Typography>
                  <ListItemText
                    primary={<Typography variant="body2" >Price:</Typography>}
                    secondary={<Typography variant="body2" sx={{ fontWeight: 600, color: "#f59e0b" }}>${item.price.toFixed(2)}</Typography>}
                  />
                  <ListItemText
                    primary={<Typography variant="body2" >Quantity:</Typography>}
                    secondary={
                      <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                        <Box
                          sx={{
                            width: 80,
                            display: "flex",
                            borderRadius: 1.5,
                            alignItems: "center",
                            border: "1px solid #cbd5e1",
                            justifyContent: "space-between",
                          }}
                        >
                          <IconButton
                            size="small"
                            disableRipple
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Remove fontSize="small" />
                          </IconButton>
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 700,
                              userSelect: "none",
                              color: "#0f172a"
                            }}
                          >{item.quantity}
                          </Typography>
                          <IconButton
                            size="small"
                            disableRipple
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Add fontSize="small" />
                          </IconButton>
                        </Box>
                        <IconButton
                          color="error"
                          onClick={() => removeFromCart(item.id)}
                        ><DeleteOutlined />
                        </IconButton>
                      </Stack>
                    }
                  />
                </Stack>
              </Card>
            </Grid>
          ))
        }
        <Grid size={12}>
          <Card
            sx={{
              p: 2,
              gap: 2,
              borderRadius: 2,
              boxShadow: "0 4px 20px #00000008",
            }}
          >
            <Box
              sx={{
                ml: "auto",
                maxWidth: 400,
              }}
            >
              <ListItemText
                sx={{ mb: 2 }}
                primary={
                  <Typography variant="h4" sx={{ fontSize: 24, fontWeight: "600" }}>Sub Total: ${totalPrice.toFixed(2)}</Typography>}
                secondary="Excl. Tax and Delivery Charges"
              />
              <Button
                fullWidth
                size="large"
                color="secondary"
                variant="outlined"
                startIcon={<FlashOn />}
                sx={{
                  py: 1.5,
                  fontSize: "1rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  '&:hover': { transform: "scale(1.01)" }
                }}
              >go to checkout
              </Button>
            </Box>
          </Card>
        </Grid>
      </Grid>

    </Container >
  );
}

export default Cart