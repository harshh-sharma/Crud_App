import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import taskReducer from "./slices/taskSlice";

const appStore = configureStore({
  reducer:{
    auth: authReducer,
    task: taskReducer
  }
});

export default appStore;
