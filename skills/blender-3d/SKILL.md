---
name: blender-3d
description: >-
  AI-driven 3D modeling, scene creation, and manipulation in Blender via the MCP for Blender
  server. Create objects, set up lighting, apply materials, render scenes, and animate — all
  through natural language. Use when someone wants to create or manipulate 3D content in Blender
  using AI assistance.
---

# Blender 3D via MCP

> Source: mcp-for-blender (formerly blender-mcp) by Siddharth Ahuja — integrated into AI Super Serum
> Source code: `https://github.com/ahujasid/mcp-for-blender`

Prompt-assisted 3D modeling, scene creation, and manipulation — driven by AI through the
Model Context Protocol.

---

## Setup

### Step 1 — Install Blender Addon

**Windows (PowerShell)**
```powershell
irm https://www.mcp-for-blender.com/install.ps1 | iex
```

This installs:
1. The MCP server (`mcp-for-blender`)
2. The Blender addon

### Step 2 — Enable Addon in Blender
1. Open Blender
2. Edit → Preferences → Add-ons
3. Search "MCP for Blender" → Enable it
4. In the N-panel (press N in viewport), find the MCP tab
5. Click "Start MCP Server"

### Step 3 — Or install manually via pip
```powershell
pip install mcp-for-blender
# Then run:
uvx mcp-for-blender
```

### Step 4 — Add to Antigravity MCP config

Add to `~/.gemini/config/mcp_config.json`:
```json
{
  "mcpServers": {
    "blender": {
      "command": "uvx",
      "args": ["mcp-for-blender"]
    }
  }
}
```

---

## What You Can Do

Once connected, guide Blender through natural language:

### Object Creation
```
"Create a low-poly mountain range with 5 peaks"
"Add a sci-fi spaceship hull with panel details"
"Make a procedural rock with displacement modifier"
```

### Materials & Shading
```
"Apply a wet concrete material with normal maps"
"Create a glowing neon material for the sign"
"Set up a glass shader with IOR 1.45"
```

### Lighting & Rendering
```
"Set up a three-point lighting rig for product photography"
"Add an HDRI environment with golden hour lighting"
"Configure Cycles with 256 samples and denoising"
```

### Animation
```
"Animate the camera orbiting the object over 120 frames"
"Create a bouncing ball with squash and stretch"
"Set up a walk cycle armature for the character"
```

---

## MCP Tools Available (after connection)

| Tool | Description |
|---|---|
| `create_object` | Add mesh, curve, light, camera to scene |
| `modify_object` | Transform, scale, rotate objects |
| `apply_material` | Set material properties and nodes |
| `set_render_settings` | Configure Cycles/EEVEE, resolution, samples |
| `add_modifier` | Subdivision, displacement, boolean, etc. |
| `animate_object` | Set keyframes and drivers |
| `render_image` | Render current frame to file |
| `export_scene` | Export as OBJ, FBX, GLTF |

---

## Best Practices

1. **Start simple** — rough blockout first, then details
2. **Name everything** — objects, materials, collections
3. **Use collections** — group related objects
4. **Save frequently** — `bpy.ops.wm.save_mainfile()`
5. **Low poly first** — add subdivision last

---

## Combining with Three.js

Export from Blender as GLTF, then use in react-postprocessing scenes:
```bash
# In Blender: File → Export → glTF 2.0
```
```js
import { useGLTF } from '@react-three/drei'
const { scene } = useGLTF('/my-model.glb')
```
