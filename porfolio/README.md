# Islamic Theme Personal Portfolio Website

A stunning, dark-themed Islamic personal portfolio website built with vanilla JavaScript, Three.js, and GSAP animations.

## 🌟 Features

### Core Features
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Single Page Application**: Smooth scrolling with no page reloads
- **Dark Islamic Theme**: Deep navy, black, and gold color scheme with Islamic aesthetics
- **Enhanced 3D Background**: Advanced Three.js scene with morphing geometry, orbiting objects, particle systems, and interactive elements
- **Smooth Animations**: GSAP-powered scroll animations and transitions
- **Loader Screen**: Beautiful animated crescent moon and Bismillah loading screen

### Sections
1. **Hero Section**: Full-screen hero with 3D background, title, and scroll prompt
2. **About Section**: Bio, Islamic quote, and statistics
3. **Skills Section**: Grid of service cards with tech tags
4. **Projects Section**: Featured project cards with descriptions
5. **Faith Section**: Islamic reminders with Quran verses (modal-based)
6. **Contact Section**: Contact links and footer with Islamic messaging

### Interactive Elements
- Custom cursor tracking with glow effect
- Navigation with smooth scroll and active state indicators
- Hover effects with GSAP animations
- Faith modal with animated Quran verses
- Sound toggle for background nasheed (optional)
- Keyboard shortcuts for quick navigation
- **Enhanced 3D Interactions**: Mouse-controlled camera movement, click-to-morph geometry, audio-reactive animations

### 3D Features
- **Morphing Geometry**: Main icosahedral shape that morphs between different polyhedra
- **Advanced Particle System**: 2000+ particles in Islamic star patterns with custom shaders
- **Orbiting Objects**: Multiple geometric shapes orbiting the main geometry
- **Dynamic Lighting**: Multiple colored point lights with orbital motion and pulsing effects
- **Particle Trails**: Animated trail effects connecting particle formations
- **Mouse Interaction**: Camera responds to mouse movement for immersive exploration
- **Audio Reactivity**: Visual elements respond to background music levels- **Scroll-Based Animations**: 3D scene transforms based on scroll position with section-specific effects

### Scroll Effects
- **Progressive Camera Movement**: Camera moves closer and adjusts position as you scroll
- **Geometry Morphing**: Main shape morphs based on scroll progress and section triggers
- **Particle Intensity**: Particle effects intensify in different sections
- **Dynamic Lighting**: Lights become more intense in certain sections
- **Section-Specific Effects**: Each portfolio section triggers unique 3D transformations
- **Smooth Transitions**: All scroll effects use smooth interpolation for fluid motion
- **Scroll Progress Bar**: Visual indicator showing current scroll position
- **Parallax Elements**: Background elements move at different speeds for depth
## 📁 File Structure

```
portfolio/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles and animations
├── js/
│   ├── main.js         # Main initialization and utilities
│   ├── three-scene.js  # Three.js 3D setup and animations
│   ├── animations.js   # GSAP scroll triggers and animations
└── README.md           # This file
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser with WebGL support (Chrome, Firefox, Safari, Edge)
- No build tools or dependencies required - everything works from CDN

### Installation
1. Clone or download the portfolio files
2. Open `index.html` in your browser
3. Customize the content (see Configuration section)

### Development Server (Optional)
For local development with live reload:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Using Live Server VSCode Extension
Just open with Live Server in VSCode
```

Then visit `http://localhost:8000`

## ⚙️ Configuration

### Personalize Your Portfolio

1. **Update Your Name & Title** (index.html)
   - Find `<h1 class="hero-title">` and replace the title words
   - Change subtitle: `<p class="hero-subtitle">`

2. **Update About Section** (index.html)
   - Replace `[Your City]` with your location
   - Update experience numbers and bio text
   - Modify the Islamic quote if desired

3. **Add Your Projects** (index.html)
   - Find the `.projects-grid` section
   - Update project cards with your own projects
   - Change project images/backgrounds
   - Update tech tags and links

4. **Update Contact Information** (index.html)
   - Replace email, WhatsApp, LinkedIn, GitHub, Instagram links
   - Update with your actual contact info

5. **Customize Colors** (css/style.css)
   - Primary colors in `:root` CSS variables:
     - `--accent-gold`: Main accent color
     - `--primary-dark`: Background dark color
     - `--text-light`: Text color

6. **Add Your Photos** (Future Enhancement)
   - Create an `assets/images/` folder
   - Add profile and project images
   - Update project cards with image URLs

## 🎨 Design System

### Color Palette
- **Primary Dark**: `#0a0e27` - Main background
- **Secondary Dark**: `#16213e` - Secondary background
- **Accent Gold**: `#C9A84C` - Primary accent
- **Accent Green**: `#1DB954` - Secondary accent
- **Text Light**: `#f5f5f5` - Light text

### Typography
- **Headers**: 'Amiri' (serif) - Arabic aesthetic
- **Body**: 'Inter' (sans-serif) - Modern readability

### Spacing
- Large pad sections: 120px top/bottom
- Container max-width: 1400px
- Gap between grid items: 30px

## 🎬 Animation Configuration

### GSAP Animations
All scroll animations are controlled in `js/animations.js`. To customize:

```javascript
// Change animation timing
duration: 0.8  // Duration in seconds
delay: 0.1     // Delay in seconds
stagger: 0.15  // Stagger between items
```

### Three.js Scene
3D scene configuration in `js/three-scene.js`:

```javascript
camera.position.z = 30           // Camera distance
particleCount = 1500             // Number of particles
geometryMesh.rotation.x += 0.0005 // Rotation speed
```

## 📱 Responsive Breakpoints

- **Desktop**: 1400px+
- **Tablet**: 768px - 1400px
- **Mobile**: < 768px

Mobile optimizations are fully implemented in CSS.

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators
- Color contrast compliance
- Screen reader friendly

## ⌨️ Keyboard Shortcuts

- `ESC` - Close modals
- `CTRL/CMD + 1-6` - Quick navigate to sections
- `Tab` - Enable keyboard navigation mode

## 🔧 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📊 Performance

- Optimized CSS animations using transforms
- Efficient GSAP ScrollTrigger implementation
- Three.js with reasonable particle count for smooth 60fps
- Lazy loading ready for future images
- No external font downloads on first load (Google Fonts CDN)

## 🎵 Adding Audio/Nasheed

To add background Islamic audio:

1. Get audio file (nasheed or Quran recitation)
2. Add to `assets/audio/` folder
3. Modify `setupSoundToggle()` in `js/animations.js`:

```javascript
function playNasheed() {
    const audio = new Audio('assets/audio/nasheed.mp3');
    audio.loop = true;
    audio.volume = 0.3;
    audio.play();
}
```

## 🚀 Deployment

### Deploy to GitHub Pages
1. Push to a GitHub repository
2. Go to Settings → Pages
3. Select branch to deploy
4. Site will be live at `username.github.io/porfolio`

### Deploy to Vercel/Netlify
1. Connect your GitHub repository
2. Select the root folder
3. Deploy automatically

### Deploy to Own Server
1. Upload all files to your server
2. Access via your domain

## 📚 Resources Used

- **Three.js**: WebGL 3D library (https://threejs.org)
- **GSAP**: Animation library (https://greensock.com/gsap/)
- **Google Fonts**: Amiri & Inter fonts
- **Vanilla JavaScript**: No frameworks required

## 🎯 Future Enhancements

- [ ] Add project filtering
- [ ] Blog section
- [ ] Dark/Light theme toggle
- [ ] Multi-language support
- [ ] CMS integration for easy content updates
- [ ] Analytics integration
- [ ] Newsletter signup
- [ ] Advanced contact form

## 💡 Tips for Best Results

1. **Keep Content Updated**: Regular updates maintain relevance
2. **Optimize Images**: Compress images before uploading
3. **Test on Mobile**: Always review on actual mobile devices
4. **Monitor Analytics**: Use Google Analytics or similar
5. **Backup Content**: Keep backups of important files
6. **Security**: Use HTTPS when deploying to production

## 📄 License

This portfolio template is open source and free to use. Feel free to modify and customize for your needs.

## 🤝 Contributing

Found a bug or want to improve something? Feel free to enhance the code!

---

**Built with ♥️ and دين (faith)**

جَزَاكَ اللَّهُ خَيْرًا - May Allah reward you abundantly

Assalamu Alaikum wa Rahmatullahi wa Barakatuhu
