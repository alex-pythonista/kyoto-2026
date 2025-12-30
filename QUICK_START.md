# 🚀 Quick Start Guide

## Start the App (3 steps)

```bash
# 1. Navigate to project
cd /Users/alexpy/Desktop/kyoto-2026

# 2. Start development server
npm run dev

# 3. Open in browser
# Visit: http://localhost:3000
```

## First Time Using the App

1. **Open on mobile** (or use browser DevTools mobile view)
2. **Dialog appears**: "Who are you?"
3. **Enter your name**: deepak, aleena, parvathy, anna, ashwin, or alex
4. **See your schedule**: Current activity + insider joke

## Test Different Members

Try these names (case doesn't matter):
- `Deepak` or `deepak` or `DEEPAK`
- `Aleena` or `aleena` or `ALEENA`
- `Parvathy` or `parvathy` or `PARVATHY`
- `Anna` or `anna` or `ANNA`
- `Ashwin` or `ashwin` or `ASHWIN`
- `Alex` or `alex` or `ALEX`

## Reset Your Name

Click "Not you? Change name" at the top to try a different member.

## Current Schedule (Already Loaded)

### December 30, 2024
- **7:30 PM - 11:00 PM**: Bus from Shinkai to Yonago Station
- **11:00 PM - 11:59 PM**: Bus from Yonago Station to OCAT

### December 31, 2024
- **12:00 AM - 4:30 AM**: Bus to OCAT
- **4:30 AM - 11:00 AM**: OCAT to Kyoto (train to Ashwin's place)
- **11:00 AM - 2:00 PM**: Brunch at Thilaga
- **2:00 PM - 7:00 PM**: Teams Lab
- **7:00 PM - 11:59 PM**: New Year Party

### January 1-4, 2025
Ready for you to add activities! Edit `/data/itinerary.json`

## Add More Activities

Edit `/data/itinerary.json`:

```json
{
  "date": "2025-01-01",
  "activities": [
    {
      "time": "10:00",
      "endTime": "13:00",
      "location": "Fushimi Inari Shrine",
      "description": "Visit the famous thousand torii gates"
    }
  ]
}
```

## Install as PWA

### On iPhone
1. Open in Safari
2. Tap Share button (square with arrow)
3. Scroll and tap "Add to Home Screen"
4. Tap "Add"

### On Android
1. Open in Chrome
2. Tap menu (⋮)
3. Tap "Add to Home screen"
4. Tap "Add"

## What You'll See

### Active Activity (Green Indicator)
```
📍 Right Now
● Active
Bus from Shinkai to Yonago Station
Take bus from Shinkai to Yonago Station
🕐 7:30 PM - 11:00 PM
```

### Free Time (Gray Indicator)
```
📍 Right Now
● Free Time
No scheduled activity
Enjoy your free time! Check back later for updates.
```

### Insider Joke (Always Visible)
```
😏 Just Between Us
[Your personalized joke appears here]
```

## Troubleshooting

### "Name not recognized" error?
- Make sure you spelled the name correctly
- Names: Deepak, Aleena, Parvathy, Anna, Ashwin, Alex
- Case doesn't matter: "alex" = "ALEX" = "Alex"

### Not showing current activity?
- Check your device date/time is correct
- Activity only shows during scheduled times
- Between activities shows "Free Time"

### Want to test a specific time?
- The app uses your device's current time
- To test different times, temporarily change your device time
- Or wait until the actual tour dates!

## Production Deployment

```bash
# Build for production
npm run build

# Start production server
npm start

# Or deploy to Vercel
vercel
```

## Need Help?

- See `README.md` for full documentation
- See `DEVELOPMENT.md` for developer guide
- See `IMPLEMENTATION_SUMMARY.md` for technical details

---

**Ready to go!** 🎉 The app is fully functional and ready for your Kyoto tour!

