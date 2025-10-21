Opportunity Board 3583

Small mobile-first page (plain HTML/CSS/JS) for listing opportunities and marking them saved.

How to open

1. Open index.html in your browser (no build required).
2. Add an opportunity using the input and category select, then click Add.
3. Save/Remove items with the button on each card. Use the radio filters (All / Internships / Scholarships) to filter.

Local storage

Data is saved to localStorage under the key `opportunities_3583` (SID4 = last 4 digits of student ID).

Notes

- Accessible HTML landmarks (header, nav, main, sections) and keyboard-focus visible styles.
- Mobile-first layout; switches to two columns at >=481px.
- Event delegation used for Save/Remove to keep listeners stable as list changes.

If you want me to push these changes, I will try to commit and push next. If that fails I will show the exact commands to run locally in PowerShell.