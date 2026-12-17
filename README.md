# KJ. — Personal Developer Portfolio

Personal developer portfolio for **Kshitiz Jain**, built with semantic HTML5, CSS3, and vanilla JavaScript. Designed with a matte-black, off-white, and Persian blue Minecraft-inspired editorial aesthetic, a looping background wallpaper video, and zero external dependencies.

## Project Structure

```text
KJ-PORTFOLIO/
├── index.html
├── README.md
├── .gitignore
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── icons/
    │   └── favicon.svg
    ├── images/
    │   ├── og-preview.png
    │   ├── profile.jpg
    │   ├── profile-placeholder.svg
    │   ├── project-preview-placeholder.svg
    │   └── wallpaper-poster.png
    └── videos/
        └── wallpaper.mp4
```

## Local Testing

### Option 1: Open directly in your browser
Double-click `index.html` or open it via `File -> Open File` in any modern browser. All assets are local and relative, so it works over `file://` with no build step.

### Option 2: Run a local static server
```powershell
cd C:\Users\LENOVO\Downloads\KJ-PORTFOLIO
python -m http.server 8080
```
Then visit `http://localhost:8080`.

## Optional Compression for Background Video

`assets/videos/wallpaper.mp4` is currently ~27 MB. If you install `ffmpeg` later and want faster mobile/GitHub Pages loading, you can re-encode it to 1080p:

```powershell
ffmpeg -i assets/videos/wallpaper.mp4 -vf scale=1920:-2 -c:v libx264 -crf 24 -preset slow -an -movflags +faststart assets/videos/wallpaper-1080p.mp4
```

## Remaining Editable Placeholders

Search `index.html` for `TODO:` before publishing:

1. **Skills (`#skills`)**: Replace placeholder items inside `Programming`, `Frontend Development`, `Tools`, and `Operating Systems` with confirmed skills only.
2. **Learning Journey (`#journey`)**: Update dates and milestone descriptions with accurate history.
3. **Optional Project Screenshots (`#projects`)**: Add screenshots in `assets/images/` and uncomment `<figure class="project-preview">` inside each project card.

## Privacy & Security Checklist (Before GitHub Pages)

- Ensure no API keys, tokens, passwords, or private files are inside the folder.
- Keep private addresses, school details, phone numbers, and personal schedules out of public files.
- This site uses zero analytics, tracking scripts, or third-party CDNs.
