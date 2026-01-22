# Project Overview: Local Manga Reader

> **Implementation Status Legend:** ✅ = Implemented | ⬜ = Not Started | 🔄 = In Progress

## Purpose ✅
A local web server that serves manga from the filesystem, allowing users to browse and read manga on a Samsung tablet.

## Technology Stack
- **Backend:** Python with Flask (simple, reliable, easy to set up)
- **Frontend:** HTML, CSS, JavaScript (vanilla - no frameworks needed)
- **Storage:** Local filesystem
- **Progress Tracking:** Browser localStorage

## Why Flask?
- Minimal setup required
- Easy to serve static files
- Simple routing for directory navigation
- Python is widely installed and beginner-friendly
- Reliability over speed (as requested)

## Directory Structure
```
ralph_local_manga/
├── app.py                 # Flask server
├── manga/                 # Manga files go here
│   ├── Dragon Ball Z/
│   │   ├── cover.jpg      # Series cover image (for homepage grid)
│   │   ├── Volume 01/
│   │   │   ├── 001.jpg
│   │   │   ├── 002.jpg
│   │   │   └── ...
│   │   └── Volume 02/
│   └── Silver Spoon/
│       ├── cover.jpg
│       └── ...
├── static/
│   ├── css/
│   └── js/
├── templates/
│   ├── index.html         # Homepage (series grid)
│   ├── series.html        # Volume/chapter listing
│   └── reader.html        # Manga reader
└── specs/
```

## Manga File Organization
- Each manga series has its own folder
- Each series folder must contain a `cover.jpg` file (used as thumbnail on homepage)
- Series folders contain subfolders for volumes or chapters
- Each volume/chapter folder contains JPEG images
- Images are named with incrementing numbers (format varies)
- All images are JPG/JPEG format
