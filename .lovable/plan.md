# Home page refresh plan

## Scope
- Keep the slider and announcements as the opening row; limit announcements to four and make their panel match the slider height with an internal scroller.
- Add three image-led “Coming up” cards directly after the opening row, with a tag, date, title, two-line summary, and “Know more” link.
- Keep “The Power of Our Alumni Community” as the third section.
- Follow with a 66/33 split: “Benefits to UVCEGA Members” and a compact upcoming-events scroller. Use the three exact benefit titles supplied by the user.
- Make Notable Alumni a carousel showing four cards on desktop, moving one card per step, and capped at ten.
- Rename the playlist and magazine areas to “UVCE Chronicles” and “Sampada”.
- Turn initiatives into six image-led cards in two rows of three, with four-line descriptions and links.
- Add the requested four impact counters: 7 years, 2500+ members, 1.5 Crores+ worth initiatives, and 2000+ students supported.

## Technical approach
- Keep the work in the existing React home-page sections, adding focused section components and local content data only where needed.
- Use the existing button, card, and carousel patterns; keep carousel movement and announcements scrolling usable on touch screens and keyboard.
- Create and store any new imagery as project assets rather than linking to outside images.
- Preserve the existing community section and keep unrelated pages unchanged.

## Verification
- Check the home page at desktop and mobile widths, including carousel step size and clipped/scrolling content.
- Check the preview build diagnostics and run the project lint command if practical.
