# 🗾 Kyoto 2026 Tour PWA

A Progressive Web App for the Kyoto 2026 tour group. Shows personalized schedules and insider jokes for each tour member.

## Features

- **Name Recognition**: Enter your name and the app matches you to your profile (case-insensitive)
- **Real-time Schedule**: Automatically shows your current activity based on date and time
- **Insider Jokes**: Personalized jokes for each member
- **PWA Support**: Install on your phone, works offline
- **Mobile-first Design**: Optimized for mobile viewing

## Tour Members

- Deepak
- Aleena
- Parvathy
- Anna
- Ashwin
- Alex

## Tour Dates

**December 30, 2024 - January 4, 2025**

## Getting Started

### Development

```bash
# Install dependencies (if not already installed)
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Updating the Itinerary

Edit `/data/itinerary.json` to add or modify activities:

```json
{
  "date": "2025-01-01",
  "activities": [
    {
      "time": "09:00",
      "endTime": "12:00",
      "location": "Temple Visit",
      "description": "Visit Kinkaku-ji (Golden Pavilion)"
    }
  ]
}
```

### Time Format

- Use 24-hour format: `"14:00"` for 2:00 PM
- The app automatically converts to 12-hour format for display

## Updating Member Jokes

Edit `/data/members.json` to modify jokes:

```json
{
  "id": "alex",
  "name": "Alex",
  "joke": "Your insider joke here..."
}
```

## PWA Installation

### On iOS (Safari)

1. Open the site in Safari
2. Tap the Share button
3. Scroll down and tap "Add to Home Screen"
4. Tap "Add"

### On Android (Chrome)

1. Open the site in Chrome
2. Tap the menu (three dots)
3. Tap "Add to Home screen"
4. Tap "Add"

### PWA Icons

The app currently uses placeholder icons. To add proper icons:

1. Create 192x192 and 512x512 PNG icons
2. Replace `/public/icon-192.png` and `/public/icon-512.png`
3. Or use a tool like [RealFaviconGenerator](https://realfavicongenerator.net/)

## Project Structure

```
kyoto-2026/
├── app/
│   ├── page.tsx          # Main app page
│   ├── layout.tsx        # PWA metadata & service worker
│   └── globals.css       # Global styles
├── components/
│   └── NameDialog.tsx    # Name input dialog
├── lib/
│   ├── matchMember.ts    # Name matching logic
│   └── getCurrentActivity.ts  # Schedule matching logic
├── data/
│   ├── members.json      # Member data & jokes
│   └── itinerary.json    # Tour schedule
└── public/
    ├── manifest.json     # PWA manifest
    ├── sw.js            # Service worker
    └── icon.svg         # App icon
```

## Technologies

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **date-fns** - Date manipulation
- **Service Workers** - Offline support

## Notes

- Names are matched case-insensitively (e.g., "alex", "ALEX", "Alex" all work)
- The app checks your current activity every minute
- Member selection is stored in localStorage
- Click "Not you? Change name" to switch members
- The app works offline after the first visit

## Current Schedule

### December 30, 2024
- 7:30 PM - Bus from Shinkai to Yonago Station
- 11:00 PM - Bus from Yonago Station to OCAT

### December 31, 2024
- 4:30 AM - Arrive at OCAT, train to Kyoto
- 11:00 AM - Brunch at Thilaga
- 2:00 PM - Teams Lab
- 7:00 PM+ - New Year Party

### January 1-4, 2025
- To be added (edit `/data/itinerary.json`)

---

Built with ❤️ for the Kyoto 2026 crew
