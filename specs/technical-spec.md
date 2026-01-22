# Technical Specification

> **Implementation Status Legend:** ✅ = Implemented | ⬜ = Not Started | 🔄 = In Progress

## Backend Routes (Flask) ✅

### `GET /`
- Homepage
- Lists all series folders from `manga/` directory
- Renders `index.html` template

### `GET /series/<series_name>`
- Series page
- Lists all volume/chapter subfolders
- Renders `series.html` template

### `GET /read/<series_name>/<volume_name>`
- Reader page
- Loads all images from the specified volume folder
- Sorts images naturally (handles various naming formats)
- Renders `reader.html` template

### `GET /manga/<path:filepath>`
- Static file serving for manga images
- Returns the requested image file

### `GET /api/images/<series_name>/<volume_name>`
- JSON endpoint returning sorted list of image filenames
- Used by reader JavaScript to know page order

## Image Sorting Strategy
Since image naming varies, use **natural sorting**:
- Extract numbers from filenames
- Sort by numeric value
- Example: `image00035.jpg` → extracts `35`
- Python's `natsort` library or custom regex-based sorting

## Frontend JavaScript (Reader)

### State Management
```javascript
{
  images: [],        // Array of image URLs
  currentPage: 0,    // Current page index
  totalPages: 0,     // Total number of pages
}
```

### Progress Storage (localStorage)
- Key format: `manga_progress_<series>_<volume>`
- Value: page number (integer)
- Save on every page turn
- Load on reader initialization

### Touch Handling
Screen divided into three vertical zones:
- **Left third:** Tap to go to previous page (forward in manga)
- **Middle third:** Tap to toggle controls overlay visibility
- **Right third:** Tap to go to next page (backward in manga)

Swipe gestures:
- **Swipe left:** Previous page
- **Swipe right:** Next page
- Use touch events: `touchstart`, `touchend`, `touchmove`

### Controls Overlay
- Initially hidden
- Shown when user taps middle zone
- Auto-hides after ~3 seconds of inactivity
- Contains: back button, fullscreen toggle, page indicator

### End of Volume Overlay
- Displayed when user is on last page and taps "next"
- Shows "End of Volume" message
- Contains "Return to home page" button
- Button navigates to `/` (homepage)

### Fullscreen API
- Use `document.documentElement.requestFullscreen()`
- Listen for `fullscreenchange` event to update UI
- Show/hide exit button based on fullscreen state

## File Structure Details

```
static/
├── css/
│   └── style.css          # All styles
└── js/
    └── reader.js          # Reader functionality

templates/
├── base.html              # Base template with common elements
├── index.html             # Homepage grid
├── series.html            # Volume listing
└── reader.html            # Manga reader
```

## Dependencies
- Python 3.x
- Flask
- natsort (for natural sorting of filenames)

## Running the Server
```bash
pip install flask natsort
python app.py
```
Server will run on `http://localhost:5000` (or similar)
