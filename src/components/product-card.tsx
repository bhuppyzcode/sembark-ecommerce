import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import type { Product } from "../types/product.types";
import { Add, DeleteOutlined, Remove, StarRounded } from '@mui/icons-material';
import { useCart } from '../context/cart-context';
import { useNavigate } from "react-router-dom";

import {
  Box, Card, CardContent, CardMedia, Chip,
  Stack, Typography, Tooltip, Button,
  IconButton
} from "@mui/material";

interface ProductCardProps {
  data: Product;
}

function Productcard({ data }: ProductCardProps) {
  const navigate = useNavigate();
  const { addToCart, cartItems, isInCart, removeFromCart, updateQuantity, } = useCart();
  const cartItem = cartItems.find((item) => item.id === data.id);
  const inCart = isInCart(data.id);

  // Navigate to single product
  const handleCardClick = () => {
    // console.log(data)
    // return
    if (data?.id) {
      navigate(`/products/${data.id}`);
    }
  };

  // Navigate to category page
  const handleCategoryClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (data?.category?.id) {
      navigate(`/category/${data.category.id}`);
    }
  };

  // Add to cart
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(data);
  };

  // Fake rating and price
  const displayPrice = data?.price || 99;
  const ratingValue = ((data?.id || 1) % 10) / 10 + 3.8;

  return (
    <Card
      onClick={handleCardClick}
      sx={{
        height: "100%",
        display: "flex",
        borderRadius: 4,
        cursor: "pointer",
        overflow: "hidden",
        border: "1px solid",
        position: "relative",
        borderColor: "grey.100",
        flexDirection: "column",
        bgcolor: "background.paper",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        boxShadow: "0 4px 20px hsla(0, 0%, 0%, 0.03)",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
        },
      }}
    >
      {/* Category Chip Overlay */}
      {data?.category?.name && (
        <Chip
          size="small"
          label={data.category.name}
          onClick={handleCategoryClick}
          sx={{
            top: 14,
            left: 14,
            position: "absolute",
            zIndex: 2,
            fontWeight: 600,
            fontSize: "0.72rem",
            textTransform: "uppercase",
            bgcolor: "#ffffffe6",
            backdropFilter: "blur(4px)",
            color: "text.primary",
            boxShadow: "0 2px 8px #0000000d",
            border: "1px solid",
            borderColor: "grey.200",
            "&:hover": {
              bgcolor: "primary.main",
              color: "primary.contrastText",
            },
          }}
        />
      )}

      {/* Image Container with Zoom effect */}
      <Box sx={{ position: "relative", overflow: "hidden", aspectRatio: "4/3", bgcolor: "grey.50" }}>
        <CardMedia
          component="img"
          alt={data?.title}
          image={data?.images?.[0] ?? "https://placehold.co/600x400"}
          onError={function (e) { e.target.src = "https://placehold.co/600x400" }}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.5s ease",
            ".MuiCard-root:hover &": {
              transform: "scale(1.06)",
            },
          }}
        />
      </Box>

      {/* Card Body */}
      <CardContent sx={{ p: 2, flexGrow: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <Stack spacing={1}>
          {/* Rating */}
          <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
            <Typography variant="h6" color="primary.main" sx={{ fontWeight: 700, mr: "auto !important" }}>
              ${displayPrice}
            </Typography>
            <StarRounded color="warning" sx={{ fontSize: 20 }} />
            <Typography variant="caption" color="text.secondary">
              ({ratingValue})
            </Typography>
          </Stack>

          {/* Title */}
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 600,
              lineHeight: 1.3,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              height: 40,
              fontSize: "0.95rem"
            }}
          >
            {data?.title}
          </Typography>

          {/* Description */}
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              fontSize: "0.75rem",
              lineHeight: 1.4
            }}
          >
            {data?.description}
          </Typography>

          {inCart ?
            <Stack
              spacing={1}
              sx={{ mt: 1 }}
              direction="row"
              onClick={(e) => { e.stopPropagation() }}
            >
              <Box
                sx={{
                  flexGrow: "1",
                  height: "34.5px",
                  display: "flex",
                  borderRadius: 1.5,
                  border: "1px solid",
                  alignItems: "center",
                  borderColor: "primary.main",
                  justifyContent: "space-between",
                }}
              >
                <IconButton
                  size="small"
                  disableRipple
                  color="primary"
                  onClick={() => updateQuantity(data.id, cartItem?.quantity - 1)}
                >
                  <Remove fontSize="small" />
                </IconButton>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 700,
                    userSelect: "none",
                    color: "primary.main"
                  }}
                >{cartItem?.quantity}
                </Typography>
                <IconButton
                  size="small"
                  disableRipple
                  color="primary"
                  onClick={() => updateQuantity(data.id, cartItem?.quantity + 1)}
                >
                  <Add fontSize="small" />
                </IconButton>
              </Box>
              <Button
                color="error"
                variant="outlined"
                startIcon={<DeleteOutlined />}
                onClick={() => removeFromCart(data.id)}
              >Remove
              </Button>
            </Stack> :
            <Tooltip title="Add to Cart" placement="top">
              <Button
                sx={{
                  bgcolor: "primary.light",
                  color: "primary.contrastText",
                  "&:hover": {
                    bgcolor: "primary.main",
                  },
                }}
                onClick={handleAddToCart}
                startIcon={<ShoppingCartIcon sx={{ fontSize: "1.1rem" }} />}
              >Add to Cart
              </Button>
            </Tooltip>
          }

        </Stack>

      </CardContent>
    </Card>
  );
}

export default Productcard;