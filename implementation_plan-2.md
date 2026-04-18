# Fix 3D Preview Realism and Enable Design Editing

The goal is to fix the issues with stones not being attached to jewellery in the 3D preview, improve the realism of the bracelet designs (chain and tennis), and enable the ability to edit existing saved designs and view ordered designs.

## Proposed Changes

### 1. Routing and Component Updates (Editing & Viewing Designs)
- **`e:\jewel\frontend\src\app\app.routes.ts`**:
  - Add a new route `path: 'customize/:id'` pointing to the `CustomizeComponent` to allow loading a specific design ID.

- **`e:\jewel\frontend\src\app\pages\customize\customize.component.ts`**:
  - Inject `ActivatedRoute` to check for an `id` parameter.
  - If an `id` is present, call `ApiService.getDesign(id)` after loading the catalog data (jewellery types, materials, stones).
  - Populate the wizard state (`selectedType`, `selectedMaterial`, `selectedShape`, `selectedStone`, `engravingText`, etc.) by finding the matching items in the catalog arrays.
  - Set the `currentStep` to the last step so the user sees their fully loaded design immediately.

- **`e:\jewel\frontend\src\app\pages\dashboard\dashboard.component.ts`**:
  - Update the "Edit" button for saved designs from `<a routerLink="/customize">` to `<a [routerLink]="['/customize', d.id]">`.
  - Add a "View/Edit Design" link to the order items so users can click an ordered item and see it in the customize page.

### 2. 3D Preview Realism & Stone Attachment
- **`e:\jewel\frontend\src\app\components\jewellery-3d-preview\jewellery-3d-preview.component.ts`**:
  - **Ring Fix**: Currently, the ring is rotated flat on the ground (`rotation.x = Math.PI / 2`), but the stone is placed at `(0, 1.08, 0)`, causing it to hover in the air above the ring's hole.
    - *Solution*: Remove the X-axis rotation so the ring stands vertically. Place the stone at `y = 1 + tubeRadius` so it sits perfectly on the top crest of the ring. Add small prongs to hold the stone.
  - **Bracelet Fix (Realism)**:
    - *Chain Style*: Create a realistic interlocking chain by connecting torus links where each link is rotated 90 degrees relative to the previous one and spaced correctly.
    - *Tennis Style*: Create a repeating pattern of metal "baskets" (boxes with 4 small cylindrical prongs) and place a gemstone inside each basket, wrapping perfectly in a circle.
  - **Pendant Fix**: Adjust the stone placement on the Z-axis so it sits exactly on the surface of the pendant geometries (heart, teardrop, cross).
  - **Earring Fix**: Adjust the hook and drop geometries so they connect without gaps, and ensure the stone is attached to the body.

## Verification Plan

### Automated Tests
- No automated tests required for these UI/3D rendering changes.

### Manual Verification
- **Editing**: Navigate to the dashboard, click "Edit" on a saved design, and verify the wizard loads with all previous selections intact.
- **Ordered Designs**: Verify that ordered items in the dashboard have a link to view the design in 3D.
- **3D Rings**: Verify that the ring stands upright and stones sit flush on the metal band.
- **3D Bracelets**: Verify the "chain" style looks like interlocking metal links and the "tennis" style features stones set in metal baskets.
- **3D Pendants & Earrings**: Verify stones are attached directly to the metal bodies instead of floating.
