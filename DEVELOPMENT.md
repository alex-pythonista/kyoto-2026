# Development Guide

## Quick Start

```bash
npm run dev
```

Visit `http://localhost:3000` on your mobile device or use browser dev tools to simulate mobile.

## Testing the App

### Test Name Matching

Try entering these names (case doesn't matter):
- `deepak` ✓
- `ALEENA` ✓
- `Parvathy` ✓
- `anna` ✓
- `ASHWIN` ✓
- `alex` ✓
- `random` ✗ (should show error)

### Test Schedule Display

The app shows activities based on current date/time. To test:

1. **During scheduled activity**: The app shows the current location with a green "Active" indicator
2. **Between activities**: Shows "Free time" message
3. **Outside tour dates**: Shows "No scheduled activity"

### Reset Your Identity

Click "Not you? Change name" to clear localStorage and re-enter your name.

## Adding New Tour Days

Edit `/data/itinerary.json`:

```json
{
  "date": "2025-01-02",
  "activities": [
    {
      "time": "09:00",
      "endTime": "12:00",
      "location": "Fushimi Inari Shrine",
      "description": "Explore the famous torii gates"
    },
    {
      "time": "13:00",
      "endTime": "15:00",
      "location": "Lunch in Gion",
      "description": "Traditional Japanese lunch"
    }
  ]
}
```

**Important**: 
- Dates must be in `YYYY-MM-DD` format
- Times must be in `HH:mm` 24-hour format
- Activities should not overlap

## Testing PWA Features

### Service Worker

1. Build the app: `npm run build`
2. Start production server: `npm start`
3. Open DevTools → Application → Service Workers
4. Verify service worker is registered

### Offline Mode

1. Visit the app while online
2. Open DevTools → Network tab
3. Check "Offline" checkbox
4. Reload the page
5. App should still work (using cached data)

### Install Prompt

On mobile devices:
- iOS: Safari → Share → Add to Home Screen
- Android: Chrome → Menu → Add to Home screen

## File Structure

### Core Files

- `app/page.tsx` - Main app logic and UI
- `components/NameDialog.tsx` - Name input modal
- `lib/matchMember.ts` - Name matching
- `lib/getCurrentActivity.ts` - Schedule logic

### Data Files

- `data/members.json` - Member profiles and jokes
- `data/itinerary.json` - Tour schedule

### PWA Files

- `public/manifest.json` - PWA configuration
- `public/sw.js` - Service worker for offline support
- `app/layout.tsx` - PWA metadata and service worker registration

## Common Issues

### JSON Import Errors

If you see TypeScript errors about JSON imports, verify:
- `tsconfig.json` has `"resolveJsonModule": true`
- JSON files are in the correct location
- JSON is valid (use a JSON validator)

### Service Worker Not Updating

In development, service workers can cache aggressively:
1. Open DevTools → Application → Service Workers
2. Check "Update on reload"
3. Or click "Unregister" to remove the service worker

### localStorage Not Persisting

- Check browser privacy settings
- In private/incognito mode, localStorage may not work
- Clear site data in DevTools → Application → Storage

## Styling

The app uses Tailwind CSS with dark mode support. Key classes:

- `dark:` prefix for dark mode styles
- Mobile-first responsive design
- Uses Geist font family

## Date/Time Testing

To test different times without waiting:

1. Modify `getCurrentActivity()` call in `page.tsx`
2. Pass a custom date: `getCurrentActivity(new Date('2024-12-31T11:30:00'))`
3. Remember to change it back!

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms

Build the app and deploy the `.next` folder:

```bash
npm run build
npm start
```

## Environment Variables

Currently, the app doesn't use environment variables. If you need to add API keys or secrets:

1. Create `.env.local`
2. Add variables: `NEXT_PUBLIC_API_KEY=xxx`
3. Access in code: `process.env.NEXT_PUBLIC_API_KEY`

## Tips

- Use browser DevTools device emulation to test mobile view
- Test on actual mobile devices for best results
- The app auto-updates activity every 60 seconds
- localStorage persists across sessions
- Service worker caches are versioned (see `CACHE_NAME` in `sw.js`)

## Future Enhancements

Ideas for improvements:
- Add photos for each location
- Push notifications for upcoming activities
- Map integration showing current location
- Group chat or comments feature
- Photo sharing gallery
- Weather information
- Translation support (English/Japanese)

