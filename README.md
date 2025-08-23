# Instagram‑like Heart Button (HTML + CSS)

A tiny, dependency‑free **Instagram‑style Like (♥) button** built with just HTML & CSS.  
It supports a smooth tap/untap animation, a subtle burst effect, and a keyboard‑accessible toggle state.

---

## ✨ Features
- Pure **HTML + CSS** (no JS required)
- Toggleable **liked / unliked** states
- Smooth **scale & burst** animation on like
- **Accessible**: works with keyboard and screen readers
- Lightweight and easy to drop into any page

---

## 📸 Demo
Add this markup to an empty HTML file and open it in a browser.

```html
<link rel="stylesheet" href="like.css" />

<label class="like">
  <input type="checkbox" class="like__input" aria-label="Like" />
  <span class="like__heart" aria-hidden="true"></span>
  <span class="like__count" aria-live="polite">0</span>
</label>
```

> Tip: If you already have your own HTML, replace the snippet above with your classes and keep the CSS section below.

---

## 🎨 CSS (starter styles)

Create `like.css` with this starter CSS. Tweak variables to match your theme.

```css
:root{
  --like-size: 36px;
  --like-color: #ed4956; /* Instagram red */
  --like-off: #aaa;
  --burst-size: 18px;
  --easing: cubic-bezier(.2,.8,.2,1);
  --duration: .28s;
  --count-color: #444;
  --gap: .6rem;
  --focus-ring: 0 0 0 3px rgba(237,73,86,.35);
}

.like{ 
  display:inline-flex; 
  align-items:center; 
  gap: var(--gap); 
  cursor:pointer; 
  user-select:none; 
}

.like__input{ 
  position:absolute; 
  opacity:0; 
  pointer-events:none; 
}

.like__heart{
  width: var(--like-size);
  height: var(--like-size);
  display:inline-grid;
  place-items:center;
  border-radius:999px;
  transition: transform var(--duration) var(--easing);
  outline: none;
  position: relative;
}

/* Heart shape using background */
.like__heart::before{
  content:"";
  width: 60%;
  height: 60%;
  mask: radial-gradient(circle at 30% 35%, #000 38%, transparent 39%) top left,
        radial-gradient(circle at 70% 35%, #000 38%, transparent 39%) top right,
        linear-gradient(to bottom right, #000 0 50%, transparent 51%) bottom left;
  -webkit-mask: radial-gradient(circle at 30% 35%, #000 38%, transparent 39%) top left,
                 radial-gradient(circle at 70% 35%, #000 38%, transparent 39%) top right,
                 linear-gradient(to bottom right, #000 0 50%, transparent 51%) bottom left;
  -webkit-mask-composite: source-over, source-over, source-over;
  mask-composite: add;
  background: var(--like-off);
  display:block;
  background-clip: content-box;
  clip-path: polygon(20% 35%, 50% 70%, 80% 35%, 65% 20%, 50% 30%, 35% 20%);
  /* the clip-path keeps the before from overflowing the container during scale */
}

/* Burst dots */
.like__heart::after{
  content:"";
  position:absolute;
  inset: 0;
  transform: scale(0);
  opacity: 0;
  border-radius: 999px;
  box-shadow:
    0 calc(-1 * var(--burst-size)) 0 0 var(--like-color),
    var(--burst-size) 0 0 0 var(--like-color),
    0 var(--burst-size) 0 0 var(--like-color),
    calc(-1 * var(--burst-size)) 0 0 0 var(--like-color);
  transition: transform var(--duration) var(--easing), opacity var(--duration) var(--easing);
}

.like__count{
  font: 500 14px/1.1 system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  color: var(--count-color);
}

/* Focus ring on keyboard nav */
.like:has(.like__input:focus-visible) .like__heart{
  box-shadow: var(--focus-ring);
}

/* Liked state */
.like__input:checked + .like__heart{
  transform: scale(1.1);
}
.like__input:checked + .like__heart::before{
  background: var(--like-color);
}
.like__input:checked + .like__heart::after{
  transform: scale(1);
  opacity: 1;
}

/* Press feedback */
.like__heart:active{
  transform: scale(.9);
}
```

> If your project targets older browsers that don’t support `:has()`, move the focus styles to the input: `.like__input:focus-visible + .like__heart { box-shadow: var(--focus-ring); }`

---

## ♿ Accessibility
- The interactive element is the hidden checkbox. It is naturally keyboard‑focusable and toggles with **Space**.
- Use `aria-label="Like"` on the input so screen readers announce the action.
- Wrap the control in a `<label>` so clicking anywhere toggles the state.
- If you show a like count, use `aria-live="polite"` so updates are announced.

---

## 🔧 Customization
Update the CSS variables to theme the control:
- `--like-size` – pixel size of the heart button
- `--like-color` – color when liked
- `--like-off` – color when unliked
- `--burst-size` – size of the burst “sparkles”
- `--duration`, `--easing` – feel of the animation

---

## 📦 Project Structure (suggested)
```
your-project/
├─ index.html
├─ like.css
└─ assets/ (optional demo images)
```

---

## 🚀 Quick Start
1. Copy the HTML snippet into your page.
2. Save the CSS as `like.css` and link it.
3. Open `index.html` in your browser.
4. Toggle with mouse or keyboard.

---

## 🧩 Optional: Update a Counter
If you want a visual count bump on each like with **minimal JS**, add this after the label and include the tiny script:

```html
<script>
  const like = document.querySelector('.like');
  const input = like.querySelector('.like__input');
  const count = like.querySelector('.like__count');
  let n = 0;
  like.addEventListener('click', () => {
    n += input.checked ? 1 : -1;
    count.textContent = Math.max(0, n);
  });
</script>
```

> Keep the CSS‑only version if you don’t need counts or server sync.

---

## ✅ Browser Support
Modern evergreen browsers (Chromium, Firefox, Safari). For legacy support, replace `:has()` as noted above.

---

## 📝 License
MIT — free to use in personal and commercial projects. Consider a star ⭐ if you publish it!
