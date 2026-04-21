import { createSlice } from "@reduxjs/toolkit";
import { uploadData } from "./uploadThunks";


const uploadSlice = createSlice({
  name: "upload",
  initialState: {
    loading: false,
    upload: [],
    processedData: [],
    error: null,

  },
  reducers: {
    setProcessedData: (state, action) => {
      state.processedData = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      
      .addCase(uploadData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(uploadData.fulfilled, (state, action) => {
        state.loading = false;
        state.upload = action.payload;
      })
      .addCase(uploadData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

     

  },
});

export const { setProcessedData } = uploadSlice.actions;

export default uploadSlice.reducer;
