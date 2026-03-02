import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface Video {
  video_id: number;
  title: string;
  url: string;
  views: number;
}

interface VideoState {
  archivedVideos: Video[];
}

const initialState: VideoState = {
  archivedVideos: [],
};

const videoSlice = createSlice({
  name: "videos",
  initialState,
  reducers: {
    setArchiveList: (state, action: PayloadAction<Video[]>) => {
      state.archivedVideos = action.payload;
    },

    addToSaveList: (state, action: PayloadAction<Video>) => {
      const exists = state.archivedVideos.find(
        (v) => v.video_id === action.payload.video_id,
      );

      if (!exists) {
        state.archivedVideos.push(action.payload);
      }
    },

    removeFromSaveList: (state, action: PayloadAction<number>) => {
      state.archivedVideos = state.archivedVideos.filter(
        (v) => v.video_id !== action.payload,
      );
    },
  },
});

export const { setArchiveList, addToSaveList, removeFromSaveList } =
  videoSlice.actions;

export default videoSlice.reducer;
