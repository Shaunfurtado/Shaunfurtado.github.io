# Developer portfolio design review

final result: passed

## Visual comparison

[Desktop comparison](docs/review/developer-vs-approved.jpg) shows the approved homepage on the left and the Astro implementation on the right. Both are in dark mode. The source was 1487 × 1058 pixels. The browser viewport measured 1487 × 1058 CSS pixels with a reported pixel ratio of 1.1. The 1473 × 1048 capture included surplus background outside the scaled browser image. I trimmed it to the 1339 × 953 rendered area and normalized both views to 700 pixels wide.

I checked the profile, project cards and article rows at full size before comparing the overall page. The profile uses Shaun’s original GitHub photo. The project marks are transparent raster assets. Inter and JetBrains Mono are served locally. The charcoal background, rose accents, thin borders, cover crops, card spacing and section order follow the reference. Particle positions vary with the pointer. The Myuki card reflects the actual Python, Agents SDK and SSE implementation.

## Corrections and checks

- The first pass had tighter letter spacing and a later line break in the bio. Adjusting font size and tracking brought the headline width and paragraph wrapping closer to the reference.
- The article outline touched the opening paragraph on small screens. Restoring block layout on the disclosure separated these elements. Selecting an outline link navigates to the corresponding heading and closes the outline.
- The icon on the market feeds card sat too close to its title at 320 pixels. Constraining the icon to the available track restored the gap in the [compact projects view](docs/review/developer-projects-mini.jpg).
- Checked [light](docs/review/dev-phone-light.jpg) and [dark](docs/review/dev-phone-dark.jpg) phone layouts, the two-column tablet breakpoint and desktop. Navigation stayed visible and tested routes had no horizontal page overflow.
- Tested theme persistence, search, topic filtering, empty results, article anchors, project navigation and simulated disconnection and replay. No browser console errors appeared during the final checks.
- Submitted a test message through the contact page and verified the stored fields in the private inbox. Automated tests cover rejection, write failure and redirect behavior.
- The build produced 26 pages. All 381 checked internal links and asset references resolved.

The mobile checks used browser viewport emulation. No physical-device or assistive-technology testing was performed.
