# Roadmap

## Done
- Banner photo shows the instructor car with its roof sign on top and an L plate on the bonnet; the accompanying-driver car is now white, so white and red cars both appear.
- Fold the top bar menu into a hamburger button on phones and small tablets; wide screens keep every item in the bar.
- Restore the non-sticky, scroll-only slogan highlight.
- Enlarge only the car logo on hover, keeping its circle and wordmark still; update the strapline to Better connections, better driving.
- Slow the homepage slogan sequence: more scroll per phrase and gentler 900ms fades.
- Move the FREE label out of the slogan pill and into the "Get the DriverConnect app" heading as a red badge.
- Add "Pass the test." as the slogan's closing phrase, so the scroll sequence runs over four phrases.
- Highlight and gently magnify the three homepage slogan phrases in sequence on scroll, with a reduced-motion fallback.
- Swap the scroll-car road shape between the homepage and the instructors page; page content unchanged.
- Give each page its own road shape for the scroll car, chosen from the address.
- Add a faint scroll-driven car that drives along a curved road behind every page.
- Start the car road under the header logo and tilt-zoom photos on mouse hover.
- Add a decorative homepage hero banner, scroll-linked photo and component motion, and animated buttons and links with reduced-motion support.
- Confirm contact form submissions are saved in Lovable Cloud, not emailed; VPS delivery remains unverified.
- Add worldwide cookie consent, persistent privacy settings, and connect the existing free Lovable visit analytics.
- Correct site branding to DriverConnect and review spelling using Irish English.
- Stack equal-sized homepage download buttons in one column and two rows on mobile only.
- Learner, Instructor and Accompanying driver now have large photo-led homepage cards with benefits and clear actions.
- App download buttons lead the homepage, with new driving photography on the homepage and all three role pages.
- Big App Store and Google Play buttons moved out of the top bar and into the main page content, plus the footer.
- Top bar lists every menu item directly: Learners, Instructors, Accompanying drivers, How it works, Safety. No menu button, no extra step.

## Open
- Connect free Google Analytics for the Hostinger VPS later, when Nasser supplies a measurement ID; leave tracking unchanged until then.
- Replace the placeholder store links with the real App Store and Google Play URLs when Nasser sends them.
  Edit `APP_STORE_URL` and `GOOGLE_PLAY_URL` at the top of `src/components/site.tsx`.
  Until then both buttons scroll to the "Get the app" section at the bottom of the page.
- Place learner signage correctly: driving school roof sign on top of the car for instructors; L plate on the top right corner of a front or rear window. Never on seats, doors, bumpers or bodywork.
