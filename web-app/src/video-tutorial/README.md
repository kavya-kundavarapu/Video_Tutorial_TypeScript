# Video Tutorial Project - README

## Overview

The **Video Tutorial** project is a full-stack web application that provides a platform for managing and watching video content. It features separate interfaces for admins (who manage videos) and users (who watch and save videos), with authentication, video management, and user engagement tracking capabilities.

## Project Structure

```
src/video-tutorial/
├── Admin/                      # Admin dashboard and video management
│   ├── admin-dashboard.tsx     # Main admin interface
│   ├── admin-login.tsx         # Admin authentication
│   ├── add-video.tsx           # Add new video functionality
│   ├── edit-video.tsx          # Edit existing videos
│   └── delete-video.tsx        # Delete video functionality
├── user/                       # User dashboard and video viewing
│   ├── user-dashboard.tsx      # Main user interface
│   ├── userLogin.tsx           # User authentication
│   ├── userRegister.tsx        # User registration
│   ├── watchVideo.tsx          # Video player component
│   └── user-login-error.tsx    # Error handling
├── contracts/                  # TypeScript interfaces/types
│   ├── CategoryContract.ts     # Video category structure
│   └── videoCategory.ts        # Video data model
├── slicers/                    # Redux state management
│   └── video-slicer.tsx        # Redux reducer for video state
├── store/                      # Redux store configuration
│   └── store.tsx               # Centralized store setup
└── archive/                    # Archived/experimental features
    └── archive.tsx             # Archive functionality
```

## Key Features

### For Admins

- **Login**: Secure admin authentication using cookies
- **Video Management**: Add, edit, and delete videos
- **Video Dashboard**: View all videos in the system
- **Video Metadata**: Manage titles, descriptions, URLs, and categories

### For Users

- **Registration & Login**: Create account and authenticate
- **Video Browsing**: View all available videos
- **Video Playback**: Watch videos with integrated player
- **Save Videos**: Save favorite videos to personal list
- **View Tracking**: System tracks video views (counted once per user)
- **Interaction Metrics**: Like and view counters on videos

## Technology Stack

- **Frontend**: React + TypeScript
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **Routing**: React Router
- **Authentication**: Cookies
- **Notifications**: React Toastify
- **Server**: Node.js (API at `http://127.0.0.1:5050`)

## Core Interfaces

### VideoContract

```typescript
{
  video_id: number;
  title: string;
  description: string;
  url: string;
  views: number;
  likes: number;
}
```

### CategoryContract

```typescript
{
  category_id: number;
  category_name: string;
}
```

## API Endpoints

- `GET /get-videos` - Retrieve all videos
- Additional endpoints handled through Redux and backend API

## Authentication

- **Admin**: Uses `admin_id` cookie
- **User**: Uses `userid` cookie
- Both roles sign out by removing their respective cookies

## Redux State Management

The app uses Redux for managing:

- **Save List**: Track user's saved/favorite videos
- **View History**: Track which videos have been viewed by users
- **User Selections**: Manage UI state across components

## How to Run

1. Ensure the backend API is running at `http://127.0.0.1:5050`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Navigate to the admin or user dashboard based on your role

## Notes

- Archive functionality is currently experimental
- View tracking system ensures each view is counted only once per user
- The application uses toast notifications for user feedback
