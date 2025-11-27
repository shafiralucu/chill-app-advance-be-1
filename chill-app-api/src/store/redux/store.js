import { configureStore } from "@reduxjs/toolkit";
import movieReducer from "./movieSlice";
import auth from "./authSlice";      

const store = configureStore({
  reducer: {
    auth, movies: movieReducer
  },
});

export default store;
