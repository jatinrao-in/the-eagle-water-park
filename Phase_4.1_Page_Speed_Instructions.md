# Phase 4.1: Page Speed Optimization Instructions

To achieve a 90+ Google PageSpeed score for The Eagle Water World, execute the following technical optimizations:

## 1. Image Optimization (Critical)
- **Convert to WebP**: Run all `.png` and `.jpg` images through a WebP converter (e.g., Squoosh.app or CloudConvert). Replace the files and update the HTML `<img src="...png">` to `<img src="...webp">`.
- **Compress Videos**: The `mp4` background videos in `images/` are heavily impacting load times. Compress them using Handbrake, setting the resolution to 720p maximum and reducing the bitrate.
- **Implement Lazy Loading**: Ensure `loading="lazy"` is present on all images below the fold (already implemented in Phase 1 & 2).

## 2. Code Minification
- **CSS**: Minify `css/style.css`.
- **JavaScript**: Minify `js/script.js`.
- Tools: You can use online tools like CSSMinifier and JSMinifier, or set up a build step in your deployment pipeline.

## 3. Caching & Firebase Config
Ensure your `firebase.json` is configured to set long cache headers for static assets:
```json
{
  "hosting": {
    "public": ".",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "headers": [
      {
        "source": "**/*.@(jpg|jpeg|gif|png|webp|svg|mp4|css|js)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000"
          }
        ]
      }
    ]
  }
}
```

## 4. Preload Critical Assets
The `hero-waterpark-bg.png` (or webp) and the main logo should be preloaded in the `<head>` of your HTML:
```html
<link rel="preload" href="images/hero-waterpark-bg.png" as="image" fetchpriority="high">
<link rel="preload" href="logo.png" as="image" fetchpriority="high">
```
