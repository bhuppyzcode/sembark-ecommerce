import type { Product } from "../../types/product.types";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import axios, { AxiosError } from "axios";

export interface ProductState {
  loading: boolean;
  products: Product[];
  singleProduct: Product | null;
  singleProductLoading: boolean;
}

const initialState: ProductState = {
  products: [],
  loading: false,
  singleProduct: null,
  singleProductLoading: false,
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Get all products
    builder.addCase(handleGetAllProducts.pending, (state) => {
      state.loading = true
    });
    builder.addCase(handleGetAllProducts.fulfilled, (state, { payload }) => {
      state.loading = false
      state.products = payload
    });
    builder.addCase(handleGetAllProducts.rejected, (state) => {
      state.loading = false
    });

    // Get single product details
    builder.addCase(handleGetProductById.pending, (state) => {
      state.singleProductLoading = true;
      state.singleProduct = null;
    });
    builder.addCase(handleGetProductById.fulfilled, (state, { payload }) => {
      state.singleProductLoading = false;
      state.singleProduct = payload;
    });
    builder.addCase(handleGetProductById.rejected, (state) => {
      state.singleProductLoading = false;
      state.singleProduct = null;
    });
  }
});

export default productSlice.reducer;

interface GetProductsParams {
  limit?: number;
  offset?: number;
  categoryId?: number | string;
  title?: string;
  price_min?: number;
  price_max?: number;
}

// Fetch all products
export const handleGetAllProducts = createAsyncThunk("handleGetAllProducts", async (data: GetProductsParams | undefined, { rejectWithValue }) => {
  try {
    const response = await axios.get(
      "https://api.escuelajs.co/api/v1/products",
      {
        params: {
          limit: data?.limit ?? null,
          offset: data?.offset ?? null,
          categoryId: data?.categoryId ?? null,
          title: data?.title || null,
          price_min: data?.price_min ?? null,
          price_max: data?.price_max ?? null,
        }
      }
    )
    return response?.data
  } catch (error) {
    const err = error as AxiosError;
    const newErr = (err?.response?.data as { error?: string })?.error || "Something went wrong!"
    console.error(newErr)
    return rejectWithValue(error)
  }
})

// Fetch single product
export const handleGetProductById = createAsyncThunk("handleGetProductById", async (id: number | string, { rejectWithValue }) => {
  try {
    const response = await axios.get(`https://api.escuelajs.co/api/v1/products/${id}`)
    return response?.data
  } catch (error) {
    const err = error as AxiosError;
    const newErr = (err?.response?.data as { error?: string })?.error || "Something went wrong!"
    console.error(newErr)
    return rejectWithValue(error)
  }
})
