# ✅ Pre-Deployment Checklist

## Before the Tour Starts

### 1. Complete the Itinerary
- [ ] Add activities for January 1, 2025
- [ ] Add activities for January 2, 2025
- [ ] Add activities for January 3, 2025
- [ ] Add activities for January 4, 2025
- [ ] Verify all times are in 24-hour format (HH:mm)
- [ ] Verify all dates are in YYYY-MM-DD format
- [ ] Check for time overlaps or gaps

**Edit**: `/data/itinerary.json`

### 2. Replace PWA Icons
- [ ] Create or generate 192x192 PNG icon
- [ ] Create or generate 512x512 PNG icon
- [ ] Replace `/public/icon-192.png`
- [ ] Replace `/public/icon-512.png`

**Tools**: 
- [RealFaviconGenerator](https://realfavicongenerator.net/)
- [Favicon.io](https://favicon.io/)
- Or design your own!

### 3. Test the App
- [ ] Test on iPhone Safari
- [ ] Test on Android Chrome
- [ ] Test name input for all 6 members
- [ ] Test "Change name" functionality
- [ ] Verify jokes display correctly
- [ ] Test PWA installation on mobile
- [ ] Test offline mode (after installing)
- [ ] Verify dark mode works

### 4. Deploy
- [ ] Choose hosting platform (Vercel recommended)
- [ ] Deploy the app
- [ ] Test deployed version on mobile
- [ ] Share URL with tour members
- [ ] Verify PWA installation works on deployed version

## Optional Enhancements

### Before Tour
- [ ] Add photos for each location
- [ ] Create custom app icon with tour theme
- [ ] Add weather information
- [ ] Set up push notifications
- [ ] Add map integration

### During Tour
- [ ] Update itinerary if plans change
- [ ] Add photos to locations as you visit
- [ ] Collect feedback from members

### After Tour
- [ ] Create photo gallery
- [ ] Archive tour memories
- [ ] Share final version with everyone

## Quick Fixes

### If Someone's Name Isn't Working
1. Check spelling in `/data/members.json`
2. Ensure "name" field matches exactly
3. Remember: case doesn't matter for input

### If Schedule Isn't Showing
1. Check device date/time is correct
2. Verify date format in `/data/itinerary.json`
3. Ensure times don't overlap
4. Check time is in 24-hour format

### If PWA Won't Install
1. Must be served over HTTPS (localhost is OK for testing)
2. Must have valid manifest.json
3. Must have service worker registered
4. Try clearing browser cache

### If Offline Mode Doesn't Work
1. Visit site while online first
2. Wait for service worker to register
3. Check DevTools → Application → Service Workers
4. Try refreshing page

## Deployment Options

### Option 1: Vercel (Recommended)
```bash
npm i -g vercel
vercel
```
- Free tier available
- Automatic HTTPS
- Easy domain setup
- Perfect for Next.js

### Option 2: Netlify
```bash
npm run build
# Upload .next folder to Netlify
```
- Free tier available
- Drag-and-drop deployment
- Custom domains

### Option 3: Self-Hosted
```bash
npm run build
npm start
```
- Requires server with Node.js
- Need to set up HTTPS
- More control over hosting

## Share With Tour Members

Once deployed, share:
1. **App URL**: `https://your-app-url.com`
2. **Installation instructions**: 
   - iOS: Safari → Share → Add to Home Screen
   - Android: Chrome → Menu → Add to Home screen
3. **How to use**: Enter your name to see your schedule

## Emergency Contacts

If something breaks during the tour:
- **Fix typos**: Edit `/data/itinerary.json` or `/data/members.json`
- **Redeploy**: `vercel` or push to git (if using auto-deploy)
- **Clear cache**: Tell users to clear browser cache or reinstall PWA

## Final Check

- [ ] All 6 members can log in
- [ ] All dates (Dec 30 - Jan 4) have activities
- [ ] App works on mobile
- [ ] PWA installs correctly
- [ ] Offline mode works
- [ ] Icons look good
- [ ] Jokes are appropriate and fun
- [ ] Schedule is accurate
- [ ] App is deployed and accessible
- [ ] URL shared with all members

---

**Ready for Kyoto 2026!** 🗾🎉

Have an amazing trip!

