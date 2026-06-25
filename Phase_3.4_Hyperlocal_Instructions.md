# Hyperlocal Landing Pages - Implementation Guide

To dominate local search for surrounding areas, you must create 14 dedicated hyperlocal landing pages using the `hyperlocal-template.html` file.

## The 14 Target Cities (from Sitemap):
1. Dharuhera
2. Bhiwadi
3. Bawal
4. Narnaul
5. Neemrana
6. Manesar
7. Gurugram
8. Pataudi
9. Jhajjar
10. Rohtak
11. Kosli
12. Mahendragarh
13. Alwar
14. Behror

## Step-by-Step Instructions:

1. **Duplicate the Template**: Make a copy of `hyperlocal-template.html`.
2. **Rename the File**: Rename the copied file to `water-park-in-[cityname].html` (e.g., `water-park-in-dharuhera.html`, `water-park-in-bhiwadi.html`).
3. **Find and Replace**: Open the newly named HTML file in your code editor.
4. **Execute Find & Replace**: Search for the exact string `{{CITY_NAME}}` and replace all instances with the correctly capitalized name of the city (e.g., `Dharuhera`).
5. **Verify SEO Tags**: Check the `<title>` and `<meta name="description">` to ensure the city name populated correctly.
6. **Repeat**: Do this for all 14 cities.
7. **Deploy**: Once all 14 files are created, run `firebase deploy` to publish them. They are already linked in your `sitemap.xml`.
