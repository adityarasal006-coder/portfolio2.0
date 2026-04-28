# 🔥⚡ Cyber-Shinobi Noir Portfolio 2.0

> A fusion of **Neo-Brutalist Anime UI** and **Mathematical Tech Mysticism**
> Built with the soul of Itachi Uchiha—quiet, sharp, emotionally distant.

## ✨ Features

### 🎨 **Visual Design**
- **Cyber-Shinobi Noir Aesthetic**: Deep crimson, void black, stark white with electric blue
- **Neo-Brutalist Layout**: Asymmetrical framing, boxed layouts, layered panels
- **Cinematic Typography**: Bold serif display fonts paired with clean sans-serif body text
- **Mathematical Tech Mysticism**: Hidden logic beneath chaos

### 🌟 **Interactive Elements**
- **Custom Cursor Magic**: Glowing cursor with particle trails and magnetic effects
- **Spinal Cord Animation**: Glittery SVG vertebrae with rotating certificates
- **Certificate Rotation**: Staircase-arranged cards that rotate on scroll
- **Glitch Effects**: RGB color shifts and chromatic aberration
- **Parallax Scrolling**: Depth and motion effects
- **Hover Interactions**: 3D perspective transforms and glow intensification

### 🎮 **Easter Eggs**
- **Konami Code**: ↑↑↓↓←→←→BA triggers Matrix rain effect
- **Random Glitch**: Section titles glitch on hover
- **Ripple Effects**: Click anywhere for blue ripple animations

### 📱 **Responsive Design**
- Desktop: Full animations and grid layouts
- Tablet: Adjusted columns
- Mobile: Simplified effects, touch-friendly

## 🚀 Quick Start

### 1. **Clone or Download**
```bash
git clone https://github.com/adityarasal006-coder/portfolio2.0.git
cd portfolio2.0
```

### 2. **Add Your Assets**
Create an `assets/` folder and add:
```
assets/
├── profile.jpg      # Your profile photo
├── project1.jpg     # Project images
├── project2.jpg
└── project3.jpg
```

### 3. **Update Your Info**
Edit `index.html` and replace:
- Personal information
- Email, GitHub, LinkedIn links
- Certificate names & years
- Project descriptions

### 4. **Deploy**

#### **GitHub Pages** (Free & Easy)
```bash
git add .
git commit -m "Deploy portfolio"
git push origin main
```
Then:
1. Go to repository Settings → Pages
2. Select "Deploy from branch"
3. Choose "main" branch
4. Your portfolio is live at: `https://adityarasal006-coder.github.io/portfolio2.0/`

#### **Netlify**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

#### **Vercel**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

## 🎨 Customization

### **Colors**
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-red: #CC1414;
    --electric-blue: #1E90FF;
    --void-black: #0A0E27;
    --stark-white: #F0F0F0;
}
```

### **Spinal Cord Colors**
In `index.html`, modify the `<linearGradient>`:
```xml
<stop offset="20%" style="stop-color:#FF1493;stop-opacity:1" />
```

### **Animation Speed**
In `animations.css`, adjust `animation-duration`:
```css
@keyframes certificateRotate {
    /* Change 0.8s to your preferred speed */
    animation-duration: 1.2s;
}
```

## 📋 File Structure

```
portfolio2.0/
├── index.html          # Main HTML structure
├── styles.css          # All styling & layout
├── animations.css      # 20+ keyframe animations
├── script.js           # Interactive behaviors
├── cursor-magic.js     # Advanced cursor effects
├── README.md           # This file
├── .gitignore          # Git ignore rules
└── assets/             # Your images & media
    ├── profile.jpg
    ├── project1.jpg
    └── ...
```

## 🎪 Special Features

### **Konami Code Easter Egg**
Press: **↑ ↑ ↓ ↓ ← → ← → B A**

Result: Matrix rain effect with falling Japanese characters

### **Cursor Effects**
- **Normal**: Crimson glowing circle with blue particle trail
- **On Buttons**: Changes to electric blue and scales up
- **On Click**: Creates ripple effect with multiple rings

### **Section Animations**
- **Hero**: Fade in with glitch effect
- **About**: Slide in from left/right
- **Certificates**: Cascade with rotation and scale
- **Projects**: Staggered fade-in with hover transform
- **Hobbies**: Scale and glow on hover

## 🛠️ Browser Support

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Mobile Browsers (iOS/Android)

## 📚 Technologies Used

- **HTML5**: Semantic structure
- **CSS3**: Grid, Flexbox, Animations, Gradients
- **JavaScript**: DOM manipulation, scroll events, interactions
- **SVG**: Spinal cord visualization
- **Fonts**: Playfair Display, Inter, JetBrains Mono

## 💡 Pro Tips

1. **Performance**: Animations are optimized with `will-change` and `transform`
2. **Accessibility**: Fallbacks for older browsers included
3. **SEO**: Semantic HTML and proper meta tags
4. **Mobile**: Touch events and responsive breakpoints handled
5. **Loading**: CSS and JS are minifiable for production

## 🎯 Next Steps (Optional Enhancements)

- [ ] Add backend contact form (Formspree, EmailJS)
- [ ] Create blog section
- [ ] Add PDF download for resume
- [ ] Implement dark/light mode toggle
- [ ] Add GitHub contributions graph
- [ ] Create skills radar chart
- [ ] Add video background
- [ ] Implement smooth page transitions

## 📞 Support

Having issues? Check:

1. **Images not loading**: Ensure `assets/` folder is in the right place
2. **Animations not working**: Check browser compatibility
3. **Deployment issues**: Verify GitHub Pages/Netlify settings
4. **Cursor effects not showing**: Disable any cursor extension in browser

## 📄 License

This portfolio template is free to use and modify. Feel free to make it your own!

## 🙏 Credits

- **Design Inspiration**: Ghost of Tsushima, Black Myth: Wukong, Anime UI trends
- **Typography**: Google Fonts
- **Animations**: CSS3 Keyframes & JavaScript

---

**Built with logic, magic, and espresso. ☕⚡**

*Last Updated: April 28, 2026*