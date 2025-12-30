---
name: Kyoto 2026 Tour PWA
overview: Build a Progressive Web App that shows tour members their current location and schedule based on real-time date/time, with personalized insider jokes. The app will use fuzzy name matching and work offline as a PWA.
todos:
  - id: setup-data
    content: Create JSON files for members and itinerary data
    status: completed
  - id: install-deps
    content: Install fuse.js and date-fns packages
    status: cancelled
  - id: name-dialog
    content: Build NameDialog component with fuzzy matching
    status: completed
    dependencies:
      - install-deps
      - setup-data
  - id: schedule-logic
    content: Implement getCurrentActivity time-based logic
    status: completed
    dependencies:
      - install-deps
      - setup-data
  - id: main-page
    content: Update page.tsx with dialog, location display, and joke
    status: completed
    dependencies:
      - name-dialog
      - schedule-logic
  - id: pwa-config
    content: Configure PWA manifest, service worker, and icons
    status: completed
  - id: pwa-metadata
    content: Update layout.tsx with PWA metadata
    status: completed
    dependencies:
      - pwa-config
---

# Kyoto 2026 Tour PWA

## Overview

Create a mobile-first PWA that greets users with a dialog asking for their name, then displays their current location/activity based on the tour schedule (Dec 30 - Jan 4) and shows a personalized insider joke.

## Architecture

```mermaid
flowchart TD
    User[User visits site] --> Dialog[Name input dialog]
    Dialog --> FuzzyMatch[Fuzzy name matching]
    FuzzyMatch --> TimeCheck[Check current date/time]
    TimeCheck --> ShowLocation[Display current activity]
    ShowLocation --> ShowJoke[Display insider joke]
    
    subgraph data [Data Layer]
        ItineraryJSON[itinerary.json]
        MembersJSON[members.json]
    end
    
    FuzzyMatch -.reads.-> MembersJSON
    TimeCheck -.reads.-> ItineraryJSON
```



## Implementation Plan

### 1. Data Structure Setup

Create two JSON files in `/data` directory:**`/data/members.json`** - Store member names and jokes:

```json
{
  "members": [
    {
      "id": "deepak",
      "name": "Deepak",
      "aliases": ["deepak", "deep"],
      "joke": "Bro was smiling when I said I met a cute Filipina..."
    }
  ]
}
```

**`/data/itinerary.json`** - Store schedule with timestamps:

```json
{
  "schedule": [
    {
      "date": "2024-12-30",
      "activities": [
        {
          "time": "19:30",
          "endTime": "23:00",
          "location": "Bus from Shinkai to Yonago Station",
          "description": "Take bus..."
        }
      ]
    }
  ]
}
```



### 2. Core Functionality

**Name Dialog Component** (`/components/NameDialog.tsx`):

- Modal dialog that appears on first visit
- Text input for name entry
- Uses fuzzy matching library (fuse.js) to match input to member list
- Stores matched member in localStorage

**Current Location Logic** (`/lib/getCurrentActivity.ts`):

- Function that takes current date/time
- Iterates through itinerary to find matching activity
- Returns current location/activity or "Free time" if between activities

**Main Page** ([`/app/page.tsx`](/app/page.tsx)):

- Show name dialog on mount if no stored member
- Display current activity prominently
- Show personalized insider joke below
- Mobile-first responsive design with Tailwind

### 3. PWA Configuration

**Manifest** (`/public/manifest.json`):

- App name: "Kyoto 2026 Tour"
- Icons (generate 192x192 and 512x512)
- Display: standalone
- Theme colors

**Service Worker** (`/public/sw.js`):

- Cache static assets
- Cache JSON data files
- Offline fallback support

**Metadata Updates** ([`/app/layout.tsx`](/app/layout.tsx)):

- Add viewport meta for mobile
- Link to manifest.json
- Update title and description
- Add theme-color meta

### 4. Dependencies to Install

```bash
npm install fuse.js date-fns
npm install -D @types/fuse.js
```



- `fuse.js`: Fuzzy string matching for names
- `date-fns`: Date/time manipulation for schedule matching

### 5. Styling & UX

- Mobile-first design (dialog fills screen on mobile)
- Large, readable text for current location
- Playful typography for insider jokes
- Dark mode support (already configured)
- Smooth animations for dialog appearance

## File Changes

**New Files:**

- `/data/members.json` - Member data with jokes
- `/data/itinerary.json` - Tour schedule
- `/components/NameDialog.tsx` - Name input modal
- `/lib/getCurrentActivity.ts` - Schedule matching logic
- `/lib/fuzzyMatch.ts` - Name matching utility
- `/public/manifest.json` - PWA manifest
- `/public/sw.js` - Service worker
- `/public/icon-192.png` - PWA icon (small)
- `/public/icon-512.png` - PWA icon (large)

**Modified Files:**

- [`/app/page.tsx`](/app/page.tsx) - Main app interface
- [`/app/layout.tsx`](/app/layout.tsx) - PWA metadata
- [`/package.json`](/package.json) - Add dependencies

## Current Itinerary Data

The initial schedule covers:

- **Dec 30**: Bus journey (Shinkai → Yonago → OCAT)
- **Dec 31**: Arrival at OCAT (4:30am), train to Kyoto, brunch at Thilaga (11am), Teams Lab (2pm), New Year party (7pm+)
- **Jan 1-4**: To be added later (structure ready)

## Notes

- User can add remaining itinerary days by editing `/data/itinerary.json`