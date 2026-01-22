# UI/UX Specifications

> **Implementation Status Legend:** ✅ = Implemented | ⬜ = Not Started | 🔄 = In Progress

## Target Device ✅

- Samsung tablet (touch-primary interface) ✅
- No keyboard navigation required initially ✅

## Homepage (Series Grid)

- Grid layout displaying all manga series
- Each series shown as:
  - Thumbnail image (dedicated cover image named `cover.jpg` in series folder)
  - Series name underneath
- File-system-like appearance
- Clicking a series navigates to the series page

## Series Page (Volume/Chapter Listing)

- Displays all volumes/chapters within a series
- Grid or list of subfolders
- **Back button** to return to homepage
- Clicking a volume/chapter opens the reader

## Reader Page

### Display

- **Single page view** (double-page spreads are pre-combined in source images)
- **Right-to-left reading direction** (traditional manga style)
- Image should fit the screen appropriately

### Navigation

- **Tap left side of screen:** Go to previous page (which is "forward" in manga)
- **Tap right side of screen:** Go to next page (which is "backward" in manga)
- **Swipe left:** Go to previous page
- **Swipe right:** Go to next page
- Note: In right-to-left reading, "next" page is to the LEFT

### Controls

- **Auto-hide behavior:** Controls hide automatically after a few seconds
- **Tap middle of screen:** Reveals the controls overlay
  - The "middle" is the portion of the screen that doesn't trigger left/right navigation
- **Back button:** Returns to the volume/chapter listing (series page)
- **Fullscreen button:** Enters fullscreen mode
- **Exit fullscreen button:** Visible in fullscreen mode to exit

### End of Volume Behavior

- When user reaches the last page and taps "next," display an **"End of Volume"** message
- Below the message, show a **"Return to home page"** button
- Button navigates user back to the homepage

### Progress Tracking

- Automatically saves current page position per volume/chapter
- Uses browser localStorage (keyed by folder path)
- When reopening a volume/chapter, automatically resumes from last read page
- Example: User reads to page 10, closes reader, reopens later → starts at page 10

## Visual Style

- Clean, minimal interface
- Reader controls auto-hide, revealed by tapping center of screen
- Dark background recommended for reading (reduces eye strain)
