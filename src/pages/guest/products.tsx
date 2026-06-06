import { handleGetAllProducts } from "../../redux/guest-slice/product.slice"
import type { Product, Category } from "../../types/product.types";
import type { AppDispatch, RootState } from "../../redux/store";
import { Search, Tune, FilterList } from "@mui/icons-material";
import Productcard from "../../components/product-card";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useRef } from "react";
import { debounce } from "../../hooks/useDebounce";
import axios from "axios";

import {
  Container, Grid, Skeleton, Box, Typography, Stack,
  TextField, IconButton, Tooltip, InputAdornment,
  Slider, FormControl, InputLabel, Select, MenuItem,
  Button, Collapse, Paper, Pagination,
} from "@mui/material";

function Products() {
  const LIMIT = 20;
  const [page, setPage] = useState<number>(1);
  const dispatch = useDispatch<AppDispatch>()
  const { products, loading } = useSelector((s: RootState) => s.productSlice)


  // Only two states: filter panel visibility & categories list (async data)
  const [showFilters, setShowFilters] = useState(false)
  const [categories, setCategories] = useState<Category[]>([])

  // Refs for filter values — no re-renders on change
  const searchRef = useRef("")
  const priceRangeRef = useRef<number[]>([0, 2000])
  const categoryRef = useRef<number | "">("")

  // Build params from refs
  const buildParams = () => {
    const params: Record<string, unknown> = {}
    if (searchRef.current.trim()) params.title = searchRef.current.trim()
    if (priceRangeRef.current[0] > 0) params.price_min = priceRangeRef.current[0]
    if (priceRangeRef.current[1] < 2000) params.price_max = priceRangeRef.current[1]
    if (categoryRef.current !== "") params.categoryId = categoryRef.current
    return Object.keys(params).length ? params : undefined
  }

  // Search products
  const debouncedFetch = useRef(
    debounce(() => dispatch(handleGetAllProducts(buildParams())), 500)
  ).current

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    searchRef.current = e.target.value
    debouncedFetch()
  }

  // Apply filters
  const handleApplyFilters = () => {
    dispatch(handleGetAllProducts(buildParams()))
    setShowFilters(false)
  }

  // Reset filters
  const handleClearFilters = () => {
    searchRef.current = ""
    priceRangeRef.current = [0, 2000]
    categoryRef.current = ""

    const searchInput = document.getElementById("product-search-field") as HTMLInputElement
    if (searchInput) searchInput.value = ""

    dispatch(handleGetAllProducts(undefined))
    setShowFilters(false)
  }

  // Get all
  useEffect(() => {
    axios.get("https://api.escuelajs.co/api/v1/categories")
      .then(res => setCategories(res.data))
      .catch(() => setCategories([]))
  }, [])

  // Initial fetch
  useEffect(() => {
    dispatch(handleGetAllProducts({ limit: LIMIT, offset: (page - 1) * LIMIT }))
    // eslint-disable-next-line
  }, [page])

  return (
    <Container sx={{ py: 4 }}>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: "text.primary", mb: 0.5 }}>
          All Products
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Discover our curated collection of premium products
        </Typography>
      </Box>

      {/* Search & Filter Bar */}
      <Paper
        elevation={0}
        sx={{
          mb: 3, p: 2, borderRadius: 3,
          border: "1px solid", borderColor: "grey.200",
          bgcolor: "background.paper",
          boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
        }}
      >
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <TextField
            id="product-search-field"
            fullWidth
            size="small"
            placeholder="Search products by title..."
            defaultValue=""
            onChange={handleSearchChange}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: "text.secondary", fontSize: "1.25rem" }} />
                  </InputAdornment>
                ),
              }
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2.5, bgcolor: "#f8fafc",
                transition: "all 0.2s ease",
                "&:hover": { bgcolor: "#f1f5f9" },
                "&.Mui-focused": { bgcolor: "#fff", boxShadow: "0 0 0 3px rgba(79,70,229,0.1)" },
              },
            }}
          />

          {/* Filter Toggle */}
          <Tooltip title={showFilters ? "Hide filters" : "Show filters"} placement="top">
            <IconButton
              id="filter-toggle-btn"
              onClick={() => setShowFilters(prev => !prev)}
              sx={{
                bgcolor: showFilters ? "primary.main" : "grey.100",
                color: showFilters ? "primary.contrastText" : "text.primary",
                borderRadius: 2.5, width: 42, height: 42,
                border: "1px solid",
                borderColor: showFilters ? "primary.main" : "grey.200",
                transition: "all 0.25s ease",
                "&:hover": {
                  bgcolor: showFilters ? "primary.dark" : "grey.200",
                  transform: "scale(1.05)",
                },
              }}
            >
              <Tune sx={{ fontSize: "1.3rem" }} />
            </IconButton>
          </Tooltip>
        </Stack>

        {/* Filter Panel */}
        <Collapse in={showFilters} timeout={350}>
          <Box sx={{ mt: 2.5, pt: 2.5, borderTop: "1px solid", borderColor: "grey.100" }}>
            <Stack direction="row" spacing={0.5} sx={{ alignItems: "center", mb: 2 }}>
              <FilterList sx={{ fontSize: "1.1rem", color: "primary.main" }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                Filter Options
              </Typography>
            </Stack>

            <Grid container spacing={3} sx={{ alignItems: "flex-end" }}>
              {/* Price Range */}
              <Grid size={{ xs: 12, sm: 5 }}>
                <Typography
                  variant="caption"
                  sx={{ fontWeight: 600, color: "text.secondary", textTransform: "uppercase", letterSpacing: "0.05em", mb: 1, display: "block" }}
                >
                  Price Range
                </Typography>
                <Box sx={{ px: 1 }}>
                  <Slider
                    id="price-range-slider"
                    defaultValue={[0, 2000]}
                    onChange={(_, val) => { priceRangeRef.current = val as number[] }}
                    min={0}
                    max={2000}
                    step={10}
                    valueLabelDisplay="auto"
                    valueLabelFormat={(v) => `$${v}`}
                    sx={{
                      "& .MuiSlider-thumb": {
                        width: 18, height: 18,
                        boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                        "&:hover": { boxShadow: "0 0 0 6px rgba(79,70,229,0.15)" },
                      },
                      "& .MuiSlider-track": { height: 4 },
                      "& .MuiSlider-rail": { height: 4, opacity: 0.25 },
                    }}
                  />
                </Box>
              </Grid>

              {/* Category */}
              <Grid size={{ xs: 12, sm: 4 }}>
                <FormControl fullWidth size="small">
                  <InputLabel id="category-filter-label">Category</InputLabel>
                  <Select
                    labelId="category-filter-label"
                    id="category-filter-select"
                    defaultValue=""
                    label="Category"
                    onChange={(e) => { categoryRef.current = e.target.value as number | "" }}
                    sx={{ borderRadius: 2.5, bgcolor: "#f8fafc", "&:hover": { bgcolor: "#f1f5f9" } }}
                  >
                    <MenuItem value="">
                      <em>All Categories</em>
                    </MenuItem>
                    {categories.map(cat => (
                      <MenuItem key={cat.id} value={cat.id}>{cat.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Actions */}
              <Grid size={{ xs: 12, sm: 3 }}>
                <Stack direction="row" spacing={1}>
                  <Button
                    id="apply-filters-btn"
                    variant="contained"
                    fullWidth
                    onClick={handleApplyFilters}
                    disableElevation
                    sx={{
                      borderRadius: 2.5, py: 1, fontWeight: 600, fontSize: "0.85rem",
                      textTransform: "none",
                      background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                      "&:hover": { background: "linear-gradient(135deg, #4338ca 0%, #6d28d9 100%)" },
                    }}
                  >
                    Apply
                  </Button>
                  <Button
                    id="clear-filters-btn"
                    variant="outlined"
                    fullWidth
                    onClick={handleClearFilters}
                    sx={{
                      borderRadius: 2.5, py: 1, fontWeight: 600, fontSize: "0.85rem",
                      textTransform: "none", borderColor: "grey.300", color: "text.secondary",
                      "&:hover": { borderColor: "grey.400", bgcolor: "grey.50" },
                    }}
                  >
                    Clear
                  </Button>
                </Stack>
              </Grid>
            </Grid>
          </Box>
        </Collapse>
      </Paper>

      {/* Results count */}
      {!loading && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontWeight: 500 }}>
          {products?.length || 0} product{products?.length !== 1 ? "s" : ""} found
        </Typography>
      )}

      {/* Products Grid */}
      <Grid container rowSpacing={3} columnSpacing={1}>
        {loading ?
          new Array(8).fill(null)?.map((_, i) => (
            <Grid key={i} size={{ xs: 12, sm: 6, md: 3 }}>
              <Box sx={{ height: 320 }}>
                <Skeleton variant="rectangular" height={180} sx={{ borderRadius: 2 }} />
                <Skeleton width="60%" sx={{ mt: 1.5 }} />
                <Skeleton width="90%" sx={{ mt: 1 }} />
                <Skeleton width="30%" sx={{ mt: 1 }} />
              </Box>
            </Grid>
          )) :
          products && products.length > 0 ?
            <>
              {
                products?.map((ele: Product) => (
                  <Grid key={ele?.id} size={{ xs: 12, sm: 6, md: 3 }}>
                    <Productcard data={ele} />
                  </Grid>
                ))
              }
              <Grid size={12}>
                <Pagination
                  count={10}
                  page={page}
                  color="primary"
                  onChange={(_, value) => setPage(value)}
                />
              </Grid>
            </> :
            (
              <Grid size={{ xs: 12 }}>
                <Box
                  sx={{
                    py: 10, textAlign: "center", bgcolor: "grey.50",
                    borderRadius: 4, border: "1px dashed", borderColor: "grey.300",
                  }}
                >
                  <Search sx={{ fontSize: 48, color: "grey.400", mb: 2 }} />
                  <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 600 }}>
                    No products found
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    Try adjusting your search or filter criteria
                  </Typography>
                </Box>
              </Grid>
            )
        }
      </Grid>
    </Container>
  )
}

export default Products