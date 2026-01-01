# Newton School Logo & Brand Style Guide

## Logo Overview

The Newton School logo features a futuristic 3D apple design with glasses, representing the blend of classic educational imagery (the apple) with modern, tech-forward thinking (glasses and neon styling).

## Primary Logo

**File**: `public/images/logo.png`

### Design Elements

1. **3D Apple Icon**
   - Cyan/teal metallic finish
   - Gradient from light cyan (#00f0ff) to deeper teal (#0099cc)
   - Subtle glow effect around edges
   - Represents knowledge and education

2. **Glasses**
   - Smart, scholarly appearance
   - Same cyan coloring as apple
   - Symbolizes intelligence and academic focus

3. **Text: "NEWTON SCHOOL"**
   - Clean, modern typography (Orbitron font)
   - White color for maximum contrast
   - Positioned below the icon

4. **Background**
   - Deep void (#050508)
   - Creates high contrast for the neon elements

---

## Color Palette

### Primary Colors

| Color Name | Hex Code | RGB | Usage |
|------------|----------|-----|-------|
| Electric Cyan | `#00f0ff` | 0, 240, 255 | Primary brand color, highlights, accents |
| Cyan Bright | `#40ffff` | 64, 255, 255 | Hover states, emphasis |
| Cyan Dim | `#00a8b3` | 0, 168, 179 | Subtle accents |

### Secondary Colors

| Color Name | Hex Code | RGB | Usage |
|------------|----------|-----|-------|
| Ultraviolet Purple | `#9d4edd` | 157, 78, 221 | Secondary accent, gradients |
| Purple Bright | `#b76eff` | 183, 110, 255 | Hover states |
| Purple Dim | `#7030a0` | 112, 48, 160 | Subtle accents |

### Accent Colors

| Color Name | Hex Code | RGB | Usage |
|------------|----------|-----|-------|
| Hot Magenta | `#ff00aa` | 255, 0, 170 | Tertiary accent, call-to-actions |
| Neon Green | `#00ff88` | 0, 255, 136 | Success states |
| Neon Orange | `#ffaa00` | 255, 170, 0 | Warning states |
| Neon Red | `#ff3366` | 255, 51, 102 | Error states |

### Background Colors

| Color Name | Hex Code | Usage |
|------------|----------|-------|
| Void | `#050508` | Page backgrounds, deepest layer |
| Dark | `#0a0a0f` | Card backgrounds |
| Dark Secondary | `#0d0d14` | Elevated surfaces |
| Dark Tertiary | `#12121a` | Subtle elevation |
| Dark Elevated | `#181824` | Highest elevation |

---

## Typography

### Font Families

| Font | Usage | Weight Range |
|------|-------|--------------|
| **Orbitron** | Headings, buttons, display text | 400-900 |
| **Rajdhani** | Body text, paragraphs, labels | 300-700 |
| **JetBrains Mono** | Code, numbers, data | 400-600 |

### Heading Styles

```css
h1 {
  font-family: 'Orbitron', sans-serif;
  font-weight: 700;
  font-size: 3rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

h2 {
  font-family: 'Orbitron', sans-serif;
  font-weight: 600;
  font-size: 2.25rem;
}

h3 {
  font-family: 'Orbitron', sans-serif;
  font-weight: 600;
  font-size: 1.5rem;
}
```

### Body Text

```css
body {
  font-family: 'Rajdhani', sans-serif;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: #c8d0e0;
}
```

---

## Visual Effects

### Glow System

```css
/* Soft Glow */
--glow-cyan-soft: 0 0 20px rgba(0, 240, 255, 0.3);

/* Medium Glow */
--glow-cyan-medium: 0 0 30px rgba(0, 240, 255, 0.4),
                    0 0 60px rgba(0, 240, 255, 0.2);

/* Intense Glow */
--glow-cyan-intense: 0 0 20px rgba(0, 240, 255, 0.6),
                     0 0 40px rgba(0, 240, 255, 0.4),
                     0 0 80px rgba(0, 240, 255, 0.2);

/* Text Glow */
--text-glow-cyan: 0 0 10px rgba(0, 240, 255, 0.8),
                  0 0 20px rgba(0, 240, 255, 0.5),
                  0 0 40px rgba(0, 240, 255, 0.3);
```

### Glass Morphism

```css
.glass-card {
  background: rgba(10, 10, 20, 0.7);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(0, 240, 255, 0.15);
  border-radius: 16px;
}
```

### Gradient Text

```css
.gradient-text {
  background: linear-gradient(135deg, #00f0ff 0%, #9d4edd 50%, #ff00aa 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Animated Version */
.gradient-text-animated {
  background: linear-gradient(90deg, #00f0ff, #9d4edd, #ff00aa, #00f0ff);
  background-size: 300% 100%;
  animation: gradient-flow 4s linear infinite;
}
```

---

## CSS Classes Reference

### Glow Effects
- `.neon-glow` - Medium cyan glow
- `.neon-glow-intense` - Intense cyan glow
- `.neon-glow-purple` - Purple glow
- `.neon-glow-pink` - Pink glow
- `.neon-pulse` - Animated pulsing glow

### Text Effects
- `.neon-text` - Cyan neon text with glow
- `.neon-text-purple` - Purple neon text
- `.neon-text-pink` - Pink neon text
- `.gradient-text` - Multi-color gradient text
- `.gradient-text-animated` - Animated flowing gradient
- `.neon-flicker` - Flickering neon animation
- `.glitch` - Glitch text effect (requires `data-text` attribute)

### Card & Container Effects
- `.glass-card` - Glass morphism card with corner accents
- `.gradient-border` - Animated gradient border
- `.hover-lift` - Lift on hover effect
- `.holographic` - Holographic shimmer sweep

### Background Effects
- `.grid-pattern` - Animated cyberpunk grid
- `.grid-pattern-glow` - Grid with glowing intersections
- `.scanlines` - CRT scanline overlay
- `.noise-overlay` - Subtle noise texture
- `.bg-gradient-animated` - Animated background gradient

### Decorative Elements
- `.cyber-divider` - Horizontal neon gradient line
- `.cyber-divider-vertical` - Vertical neon gradient line
- `.circuit-corner` - Circuit board corner decorations

---

## Interactive Components

### FleeingGraphics Component

The website features an interactive element where floating icons flee from the mouse cursor.

**Icons Used:**
- Apple (education symbol)
- Star (achievement)
- Book (learning)
- Atom (science)
- Lightbulb (ideas)

**Behavior:**
- Icons flee when mouse approaches within 150px
- Spring physics for smooth movement
- Glow effect follows cursor

---

## Favicon

**File**: `public/newton-favicon.svg`

Features:
- Apple with glasses icon
- Cyan gradient fill
- Green leaf accent
- Dark navy background
- Neon glow filter
- Rounded corners (14px)

---

## Usage Guidelines

### Do's
- Use the full logo on dark backgrounds
- Maintain minimum 32px padding around the logo
- Apply glow effects consistently
- Use Orbitron for all headings
- Maintain the cyberpunk aesthetic across all pages

### Don'ts
- Don't place the logo on light backgrounds without modification
- Don't alter the logo colors outside the brand palette
- Don't stretch or distort the logo proportions
- Don't use the logo at sizes smaller than 32px height
- Don't mix different font families for headings

---

## Accessibility

- All text maintains minimum 4.5:1 contrast ratio
- Focus states use visible neon outlines
- Animations respect `prefers-reduced-motion`
- Interactive elements have clear hover states

---

*Last Updated: 2026-01-01*
*Version: 2.0 - Cyberpunk Neon Edition*
