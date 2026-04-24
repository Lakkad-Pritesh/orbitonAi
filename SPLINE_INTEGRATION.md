# Spline 3D Integration Guide

This project uses **Spline.design** for interactive 3D scenes. This document covers setup, usage, and best practices.

---

## What is Spline?

Spline is a browser-based 3D design tool where designers create interactive 3D scenes. These scenes are exported as URLs and embedded in web projects.

- **Scene URL format:** `https://prod.spline.design/YOUR_ID/scene.splinecode`
- **Supported browsers:** All modern browsers with WebGL support
- **Runtime size:** ~500KB (lazy-loaded)

---

## Project Integration

### SplineScene Component

The `src/components/SplineScene.tsx` component is a production-ready wrapper:

```tsx
import { SplineScene } from '@/components/SplineScene';

export default function Home() {
  return (
    <SplineScene
      scene="https://prod.spline.design/i6pfmBLRjf6GrIGD/scene.splinecode"
      className="w-full h-full"
      onLoad={(app) => {
        // Scene is loaded - interact with it programmatically
        console.log('Spline scene ready!', app);
      }}
    />
  );
}
```

### Features

✅ **Lazy-loaded runtime** — The ~500KB Spline library loads only when needed
✅ **Beautiful loading spinner** — Custom branded loading UI while scene initializes
✅ **Error handling** — Graceful fallback to static content if WebGL unavailable
✅ **Next.js compatible** — Includes `'use client'` directive for app router
✅ **Scene interactions** — Programmatic control via `onLoad` callback

---

## Using the Scene URL

### Getting Your Scene URL

1. Open your scene in **Spline Editor**
2. Click **Export** (top-right)
3. Select **Code**
4. Copy the scene URL:
   ```
   https://prod.spline.design/SCENE_ID/scene.splinecode
   ```

> **Note:** Each re-export generates a new URL. Update your code with the latest one.

### Current Scene

This project uses:
```
https://prod.spline.design/i6pfmBLRjf6GrIGD/scene.splinecode
```

---

## Programmatic Control

The `onLoad` callback gives you access to the Spline Application API:

### Finding Objects

```tsx
<SplineScene
  scene="..."
  onLoad={(app) => {
    const cube = app.findObjectByName('Cube');
    const sphere = app.findObjectById('object-uuid');
    const allObjects = app.getAllObjects();
  }}
/>
```

### Triggering Events

Events defined in Spline editor can be triggered:

```tsx
<SplineScene
  scene="..."
  onLoad={(app) => {
    // Trigger a mouseDown event on an object
    app.emitEvent('mouseDown', 'ButtonName');
  }}
/>
```

**Supported events:** `mouseDown`, `mouseUp`, `mouseHover`, `keyDown`, `keyUp`, `start`, `lookAt`, `follow`

### Listening to Events

```tsx
<SplineScene
  scene="..."
  onLoad={(app) => {
    app.addEventListener('mouseDown', (e) => {
      console.log('Clicked object:', e.target.name);
    });
  }}
/>
```

### Controlling Variables

Sync React state with Spline animations:

```tsx
import { useState, useEffect, useRef } from 'react';
import { SplineScene } from '@/components/SplineScene';

export default function DataDrivenScene() {
  const splineRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (splineRef.current) {
      // Update a variable in Spline (must be created in editor)
      splineRef.current.setVariable('progress', progress);
    }
  }, [progress]);

  return (
    <>
      <input
        type="range"
        min={0}
        max={100}
        value={progress}
        onChange={(e) => setProgress(Number(e.target.value))}
      />
      <SplineScene
        scene="..."
        onLoad={(app) => {
          splineRef.current = app;
        }}
      />
    </>
  );
}
```

---

## Performance Tips

### 1. Lazy Load Component

The SplineScene is already lazy-loaded at the framework level. It won't block your initial page render.

### 2. Container Sizing

The parent container **must** have explicit width and height:

```tsx
// ✅ Good
<div className="w-full h-screen">
  <SplineScene scene="..." />
</div>

// ❌ Bad (no height = scene invisible)
<SplineScene scene="..." />
```

### 3. Scene Optimization in Spline Editor

- **Reduce polygon count** for complex models
- **Use LOD (Level of Detail)** for distant objects
- **Optimize textures** — compress images before uploading
- **Limit physics simulations** to necessary objects

### 4. Monitor Bundle Size

The `@splinetool/react-spline` package is ~500KB gzipped. It only loads when the `<Spline>` component mounts.

---

## Troubleshooting

### Scene Not Visible

**Check:**
1. Parent container has explicit `width` and `height`
2. Scene URL is correct and accessible
3. WebGL is supported by the browser

### WebGL Not Available

In sandboxed environments (some dev tools, sandboxes), WebGL may be disabled. The ErrorBoundary handles this gracefully:

- ✅ Falls back to `fallback` prop if provided
- ✅ No console spam from expected errors
- ✅ Application continues working

### Scene Loads Slowly

- Check your internet connection
- Scene file size in Spline editor (reduce texture sizes)
- Consider preloading: `<link rel="prefetch" href="https://prod.spline.design/..." />`

---

## Packages

```json
{
  "@splinetool/react-spline": "^4.1.0",
  "@splinetool/runtime": "^1.12.87"
}
```

Both packages are installed and work together. `react-spline` provides the React component, while `runtime` provides the programmatic API.

---

## Resources

- **Spline Editor:** https://spline.design
- **React Integration Docs:** https://spline.design/docs/react/getting-started
- **Runtime API Docs:** https://spline.design/docs/runtime/core

---

## Further Customization

### Custom Error Fallback

```tsx
<SplineScene
  scene="..."
  fallback={
    <div className="flex items-center justify-center h-full bg-gradient-to-br from-black to-gray-900">
      <div className="text-center">
        <p className="text-white text-lg mb-2">3D Scene Unavailable</p>
        <p className="text-gray-400 text-sm">Please try again or use a different browser</p>
      </div>
    </div>
  }
/>
```

### CSS Styling

The SplineScene component respects the `className` prop:

```tsx
<SplineScene
  scene="..."
  className="rounded-lg shadow-2xl"
/>
```

---

**Last Updated:** April 2026  
**Spline Package Version:** v4.1.0
