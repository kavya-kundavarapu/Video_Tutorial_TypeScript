// import { configureStore } from "@reduxjs/toolkit";
// import videoSlicer from "../slicers/video-slicer";

// // eslint-disable-next-line react-refresh/only-export-components
// export default configureStore({
//   reducer: videoSlicer,
// });
///new////////////
// import { configureStore } from "@reduxjs/toolkit";
// import videoReducer from "../slicers/video-slicer";

// export const store = configureStore({
//   reducer: {
//     videos: videoReducer,
//   },
// });

// export type RootState = ReturnType<typeof store.getState>;
// export default store;
////////
// src/video-tutorial/store/store.tsx
import { configureStore } from "@reduxjs/toolkit";
import videoReducer from "../slicers/video-slicer";

export const store = configureStore({
  reducer: {
    videos: videoReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
