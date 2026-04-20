# Design System Strategy: The Vitality Editorial

## 1. Overview & Creative North Star
**Creative North Star: "The Kinetic Editorial"**

This design system moves beyond the utility of a standard tracker to create a premium, high-end editorial experience. We are not building a spreadsheet; we are crafting a digital health journal. The "Kinetic Editorial" approach pairs the high-energy pulse of Magenta with the breathing room of an art gallery. 

We break the "template" look through **intentional asymmetry**—such as oversized display typography for progress metrics that bleed slightly off-center—and **tonal depth**. By layering surfaces rather than boxing them in, we create a fluid environment that feels as active and evolving as the user's fitness journey.

---

## 2. Colors & Surface Logic

### The Palette
The core of this system is the tension between the energetic `primary_container` (#E6007E) and the sophisticated, warm-neutral `surface` (#FFF8F8). 

*   **Primary Energy:** Use `primary` (#B90064) for high-importance actions and `primary_container` (#E6007E) for celebratory UI moments.
*   **The Tertiary Pivot:** The `tertiary` (#006E11) serves as a functional counterpoint to Magenta, used specifically for "Positive Growth" metrics (e.g., weight lost, water intake goals met).

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning content. Boundaries must be defined solely through background color shifts.
*   Use `surface_container_low` for large section backgrounds sitting on a `surface` base.
*   Use `surface_container_high` to pull focus to interactive modules.
*   Transitions should feel like different weights of fine paper stacked together, not lines drawn on a page.

### Glass & Gradient Rule
To achieve a custom, signature feel, flat colors are rarely used in isolation for hero elements:
*   **Signature Gradients:** Main CTAs and Progress Rings should utilize a subtle linear gradient from `primary` (#B90064) to `primary_container` (#E6007E) at a 135-degree angle. This adds "soul" and dimension.
*   **Glassmorphism:** Floating navigation bars or modal overlays must use semi-transparent `surface_container_lowest` with a `backdrop-blur` (20px-30px). This allows the magenta energy to bleed through the UI, softening the edges of the experience.

---

## 3. Typography
The system utilizes two distinct sans-serifs to balance authority with approachability.

*   **Display & Headlines (Lexend):** Chosen for its geometric clarity and modern efficiency. Use `display-lg` (3.5rem) for daily calorie totals or weight milestones. The wide character tracking of Lexend gives the app an "expensive" editorial feel.
*   **Body & Labels (Manrope):** A highly readable, contemporary sans-serif. Use `body-lg` for diary entries and `label-md` for nutritional micro-data.

**Hierarchy Strategy:** 
Maintain a high-contrast scale. If a headline is `headline-lg`, the supporting text should jump down to `body-md`. Avoid "middle-ground" sizing to ensure the layout feels intentional and high-end.

---

## 4. Elevation & Depth

### The Layering Principle
Depth is achieved through **Tonal Layering** rather than traditional structural lines. 
*   **Nesting:** A `surface_container_highest` element (like a "Meal Card") should sit inside a `surface_container_low` section. This creates a natural, soft lift.
*   **Ambient Shadows:** For floating elements (e.g., a "Quick Add" FAB), use a shadow tinted with `on_surface` (#27171C) at 6% opacity with a 32px blur and 16px Y-offset. This mimics natural light.

### The "Ghost Border" Fallback
If accessibility requirements demand a container boundary (e.g., in high-glare outdoor settings), use a **Ghost Border**: `outline_variant` at 15% opacity. Never use 100% opaque borders.

---

## 5. Components

### Buttons
*   **Primary:** Pill-shaped (`rounded-full`), using the Signature Gradient. Text is `on_primary` (#FFFFFF) using `title-sm` (Manrope).
*   **Secondary:** No background. Use a Ghost Border and `primary` colored text.
*   **States:** On hover/tap, the gradient should shift slightly in saturation; never use a simple "grey overlay" for states.

### Cards & Lists
*   **The Food Log Card:** Utilize `surface_container_lowest`. Forbid the use of divider lines between items. Use `24px` of vertical white space to separate breakfast, lunch, and dinner.
*   **Data Visualization:** Use `tertiary_container` for progress bars. The container should have a `rounded-lg` (1rem) corner to feel soft and approachable.

### Input Fields
*   Avoid the "box" look. Use a `surface_variant` background with a `rounded-md` (0.75rem) corner. The label (Manrope `label-md`) should sit 8px above the field, never inside it, to maintain an editorial layout.

### Contextual Components: The "Moment" Chip
*   For a diet app, use chips for "Mood" or "Energy Level." These should use `secondary_container` (#FF74A8) with `on_secondary_container` (#75003D) text to provide a soft, energetic highlight that distinguishes them from primary actions.

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace Asymmetry:** Align progress charts to the right while headlines sit on the left.
*   **Use Whitespace as a Tool:** If a screen feels cluttered, increase the padding to `32px` or `40px`. Luxury is defined by the space you *don't* use.
*   **Celebrate Data:** Make the user's "Wins" (e.g., 5 days logged) feel massive using `display-md` typography.

### Don't:
*   **Don't use "True Black":** Use `on_surface` (#27171C) for text to maintain the soft, premium feel.
*   **Don't use standard Dividers:** If you feel the need for a line, try a background color shift first.
*   **Don't use default "Success Green":** Only use the specified `tertiary` (#006E11) which has been curated to harmonize with the Magenta palette.