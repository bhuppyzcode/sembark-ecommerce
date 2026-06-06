import type { AppDispatch, RootState } from "../../redux/store";
import type { Product } from "../../types/product.types";
import Productcard from "../../components/product-card";
import { useDispatch, useSelector } from "react-redux";
import { useCart } from "../../context/cart-context";
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import styled from "@emotion/styled";

import {
  handleGetProductById,
  handleGetAllProducts
} from "../../redux/guest-slice/product.slice";

import {
  Box, Container, Grid, Typography, IconButton, Rating, Chip,
  Divider, Button, Stack, Skeleton, Paper, Breadcrumbs
} from "@mui/material";

import {
  ShoppingCart,
  LocalShipping,
  Autorenew,
  Security,
  FlashOn,
  Remove,
  Add,
} from '@mui/icons-material';

const Image = styled("img")({ width: "100%", height: "100%", objectFit: "cover" })
function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImage, setActiveImage] = useState<string>("");

  const { singleProduct: product, singleProductLoading: loading, products } = useSelector(
    (s: RootState) => s.productSlice
  );

  const { addToCart, isInCart, cartItems, updateQuantity: updateCartQuantity } = useCart();
  const inCart = isInCart(product?.id);
  const cartItem = cartItems.find(item => item.id === product?.id);

  // Get product
  useEffect(() => {
    if (id) {
      dispatch(handleGetProductById(id));
    }
  }, [id, dispatch]);

  // Set default image
  useEffect(() => {
    if (product?.images && product.images.length > 0) {
      setActiveImage(product?.images?.[0] || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500");
    }
  }, [product]);

  // Get related products
  useEffect(() => {
    if (product?.category?.id) {
      dispatch(handleGetAllProducts({ categoryId: product.category.id }));
    }
  }, [product, dispatch]);

  if (loading) {
    return (
      <Container sx={{ py: 6 }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Skeleton variant="rectangular" height={400} sx={{ borderRadius: 3 }} />
            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
              <Skeleton variant="rectangular" width={80} height={80} sx={{ borderRadius: 2 }} />
              <Skeleton variant="rectangular" width={80} height={80} sx={{ borderRadius: 2 }} />
              <Skeleton variant="rectangular" width={80} height={80} sx={{ borderRadius: 2 }} />
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Skeleton width="40%" height={30} />
            <Skeleton width="80%" height={50} sx={{ my: 1 }} />
            <Skeleton width="30%" height={30} />
            <Skeleton width="50%" height={40} sx={{ my: 2 }} />
            <Skeleton width="100%" height={100} />
            <Skeleton width="100%" height={50} sx={{ mt: 3 }} />
          </Grid>
        </Grid>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h5" color="text.secondary">Product not found</Typography>
        <Button variant="contained" component={Link} to="/products" sx={{ mt: 2 }}>
          Back to Shop
        </Button>
      </Container>
    );
  }

  // Calculate prices and reviews
  const displayPrice = product.price || 99;
  const rating = ((product.id % 10) / 10 + 3.8);

  // Filter out the current product
  const relatedProducts = products
    ?.filter((p: Product) => p.id !== product.id)
    ?.slice(0, 4) || [];

  return (
    <Container sx={{ py: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 3, fontSize: "0.875rem" }}>
        <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>Home</Link>
        <Link to={`/category/${product.category.id}`} style={{ textDecoration: "none", color: "inherit" }}>
          {product.category.name}
        </Link>
        <Typography color="text.primary" sx={{ fontSize: "0.875rem" }}>{product.title}</Typography>
      </Breadcrumbs>

      <Grid container spacing={5}>
        {/* Gallery Section */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box sx={{ position: "sticky", top: 20 }}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 4,
                overflow: "hidden",
                border: "1px solid",
                borderColor: "grey.200",
                aspectRatio: "1/1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "grey.50"
              }}
            >
              <Image
                src={activeImage}
                alt={product.title}
              />
            </Paper>

            {/* Thumbnails */}
            {product.images && product.images.length > 1 && (
              <Stack direction="row" spacing={1.5} sx={{ mt: 2, overflowX: "auto", py: 1 }}>
                {product.images.map((img: string, idx: number) => (
                  <Box
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    sx={{
                      width: 76,
                      height: 76,
                      borderRadius: 2,
                      overflow: "hidden",
                      cursor: "pointer",
                      border: "2px solid",
                      borderColor: activeImage === img ? "primary.main" : "transparent",
                      transition: "border-color 0.2s",
                      '&:hover': { borderColor: "primary.light" }
                    }}
                  >
                    <img
                      src={img}
                      alt={`${product.title} thumb ${idx}`}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </Box>
                )
                )}
              </Stack>
            )}
          </Box>
        </Grid>

        {/* Product Details Section */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Stack spacing={2.5}>
            {/* Category Tag */}
            <Box>
              <Chip
                label={product.category.name}
                color="primary"
                size="small"
                component={Link}
                to={`/category/${product.category.id}`}
                sx={{
                  textTransform: "uppercase",
                  fontWeight: "bold",
                  fontSize: "0.75rem",
                  cursor: "pointer",
                  '&:hover': { opacity: 0.9 }
                }}
              />
            </Box>

            {/* Title */}
            <Typography variant="h4" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
              {product.title}
            </Typography>

            {/* Rating */}
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
              <Rating value={rating} precision={0.1} readOnly size="small" />
              <Typography variant="body2" color="text.secondary">
                ({rating.toFixed(1)})
              </Typography>
            </Stack>

            <Typography variant="h4" color="primary.main" sx={{ fontWeight: 700 }}>
              ${displayPrice}
            </Typography>

            <Divider />

            {/* Description */}
            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
              {product.description}
            </Typography>

            <Stack spacing={2}>
              {/* Quantity selection */}
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>Quantity</Typography>
                <Stack direction="row" sx={{ alignItems: "center", border: "1px solid", borderColor: "grey.300", borderRadius: 2, width: "fit-content" }}>
                  <IconButton
                    size="small"
                    disableRipple
                    disabled={quantity <= 1}
                    onClick={() => {
                      if (inCart) updateCartQuantity(product.id, (cartItem?.quantity ?? 1) - 1);
                      else setQuantity(prev => Math.max(1, prev - 1));
                    }}
                  >
                    <Remove fontSize="small" />
                  </IconButton>
                  <Typography sx={{ px: 2, fontWeight: 600, userSelect: "none" }}>
                    {inCart ? cartItem?.quantity : quantity}
                  </Typography>
                  <IconButton
                    size="small"
                    disableRipple
                    onClick={() => {
                      if (inCart) updateCartQuantity(product.id, (cartItem?.quantity ?? 1) + 1);
                      else setQuantity(prev => prev + 1);
                    }}
                  >
                    <Add fontSize="small" />
                  </IconButton>
                </Stack>
              </Box>
            </Stack>

            {/* CTAs */}
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 2 }}>
              <Button
                fullWidth
                size="large"
                variant="contained"
                startIcon={<ShoppingCart />}
                sx={{
                  py: 1.5,
                  boxShadow: 2,
                  fontWeight: 600,
                  fontSize: "1rem",
                  '&:hover': { transform: "scale(1.01)" }
                }}
                onClick={() => addToCart({ ...product, quantity })}
              >
                Add to Cart
              </Button>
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
                  '&:hover': { transform: "scale(1.01)" }
                }}
              >
                Buy Now
              </Button>
            </Stack>

            {/* Trust Badges */}
            <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, bgcolor: "grey.50", borderStyle: "dashed" }}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 4 }}>
                  <Stack spacing={0.5} sx={{ alignItems: "center", textAlign: "center" }}>
                    <LocalShipping color="primary" fontSize="small" />
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>Free Shipping</Typography>
                  </Stack>
                </Grid>
                <Grid size={{ xs: 4 }}>
                  <Stack spacing={0.5} sx={{ alignItems: "center", textAlign: "center" }}>
                    <Autorenew color="primary" fontSize="small" />
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>30 Days Returns</Typography>
                  </Stack>
                </Grid>
                <Grid size={{ xs: 4 }}>
                  <Stack spacing={0.5} sx={{ alignItems: "center", textAlign: "center" }}>
                    <Security color="primary" fontSize="small" />
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>Secure checkout</Typography>
                  </Stack>
                </Grid>
              </Grid>
            </Paper>

          </Stack>
        </Grid>
      </Grid>

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <Box sx={{ mt: 8 }}>
          <Divider sx={{ mb: 4 }} />
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
            You May Also Like
          </Typography>
          <Grid container spacing={3}>
            {relatedProducts.map((ele: Product) => (
              <Grid key={ele.id} size={{ xs: 12, sm: 6, md: 3 }}>
                <Productcard data={ele} />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Container>
  );
}

export default ProductDetail;
