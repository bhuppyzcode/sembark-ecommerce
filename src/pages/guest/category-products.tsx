import { Container, Grid, Skeleton, Box, Typography, Paper, Breadcrumbs } from "@mui/material";
import { handleGetAllProducts } from "../../redux/guest-slice/product.slice";
import type { AppDispatch, RootState } from "../../redux/store";
import type { Product } from "../../types/product.types";
import Productcard from "../../components/product-card";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { useEffect } from "react";

function CategoryProducts() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const { products, loading } = useSelector((s: RootState) => s.productSlice);

  // Get category products
  useEffect(() => {
    if (categoryId) {
      dispatch(handleGetAllProducts({ categoryId }));
    }
  }, [categoryId, dispatch]);

  // Get current category
  const currentCategory = products?.[0]?.category;
  const categoryName = currentCategory?.name || "Category Products";
  const bannerImage = currentCategory?.image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500";

  return (
    <Container sx={{ py: 4 }}>
      <Breadcrumbs sx={{ mb: 3, fontSize: "0.875rem" }}>
        <Link to="/" sx={{ textDecoration: "none", color: "inherit" }}>Home</Link>
        <Typography color="text.primary" sx={{ fontSize: "0.875rem" }}>{categoryName}</Typography>
      </Breadcrumbs>

      {loading ?
        <Skeleton variant="rectangular" height={220} sx={{ borderRadius: 4, mb: 5 }} /> :
        currentCategory && (
          <Paper
            elevation={0}
            sx={{
              p: 6,
              minHeight: 220,
              color: "white",
              display: "flex",
              borderRadius: 4,
              overflow: "hidden",
              position: "relative",
              backgroundSize: "cover",
              flexDirection: "column",
              justifyContent: "center",
              backgroundPosition: "center",
              backgroundImage: `linear-gradient(#00000073, #00000073), url(${bannerImage})`,
            }}
          >
            <Box sx={{ maxWidth: 600 }}>
              <Typography variant="h3" sx={{ fontWeight: 750, mb: 1, textTransform: "capitalize" }}>
                {categoryName}
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 400, opacity: 0.9 }}>
                Discover the latest trends and items in our {categoryName} section.
              </Typography>
            </Box>
          </Paper>
        )}

      {/* Products Grid */}
      <Grid container spacing={3} sx={{ mt: 5 }}>
        {loading ?
          (
            new Array(8).fill(null).map((_, i) => (
              <Grid key={i} size={{ xs: 12, sm: 6, md: 3 }}>
                <Box sx={{ height: 320 }}>
                  <Skeleton variant="rectangular" height={180} sx={{ borderRadius: 2 }} />
                  <Skeleton height={25} width="60%" sx={{ mt: 1.5 }} />
                  <Skeleton height={25} width="90%" sx={{ mt: 1 }} />
                  <Skeleton height={25} width="30%" sx={{ mt: 1 }} />
                </Box>
              </Grid>
            ))
          ) :
          products && products.length > 0 ?
            (
              products.map((ele: Product) => (
                <Grid key={ele.id} size={{ xs: 12, sm: 6, md: 3 }}>
                  <Productcard data={ele} />
                </Grid>
              ))
            ) :
            (
              <Grid size={{ xs: 12 }}>
                <Box sx={{ py: 8, textAlign: "center" }}>
                  <Typography variant="h6" color="text.secondary">
                    No products found in this category.
                  </Typography>
                </Box>
              </Grid>
            )
        }
      </Grid>
    </Container>
  );
}

export default CategoryProducts;
