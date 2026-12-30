import { PRODUCTS_URI } from "../constants";
import { apiSlice } from "./apiSlice";

export const productApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: () => ({
        url: PRODUCTS_URI,
      }),
      keepUnusedDataFor: 5,
      providesTags: ["Products"],
    }),
  }),
});

export const { useGetProductsQuery } = productApiSlice;
