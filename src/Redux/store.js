import { getFilesReducer } from "./Reducers/getFilesReducer";
import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
    reducer: {
        getFiles: getFilesReducer
    }
});

export default store;