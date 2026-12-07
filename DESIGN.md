---
name: Stallfront
description: Seller dashboard for independent businesses in Nigeria. Dark, warm surroundings with one marigold light on what matters.
colors:
  market-marigold: "#FACB0F"
  marigold-wash: "#FFE3A5"
  marigold-cream: "#FFFAEC"
  amber-glow: "#FFAD32"
  night-market-ink: "#020617"
  pure-black: "#000000"
  slate-text: "#475569"
  paper: "#FFFFFF"
  mist: "#F6F6F6"
  cool-mist: "#F5F7F9"
  hairline: "#E2E2E2"
  field-border: "#E4E4E7"
  alert-orange: "#FF5722"
typography:
  display:
    fontFamily: "Outfit, sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 4.75rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Outfit, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.11
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Outfit, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title-sm:
    fontFamily: "Outfit, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.025em"
  body-lg:
    fontFamily: "Outfit, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Outfit, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Outfit, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
  caption:
    fontFamily: "Outfit, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
rounded:
  sm: "8px"
  lg: "12px"
spacing:
  gutter: "24px"
  gutter-wide: "40px"
  form-column: "420px"
  content-max: "1280px"
  section: "96px"
  section-wide: "128px"
components:
  button-primary:
    backgroundColor: "{colors.market-marigold}"
    textColor: "{colors.pure-black}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "48px"
  button-ink:
    backgroundColor: "{colors.pure-black}"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "48px"
  button-outline-on-dark:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "48px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.pure-black}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "48px"
  text-link:
    textColor: "{colors.slate-text}"
    typography: "{typography.label}"
---

# Design System: Stallfront

## Overview

**Creative North Star: "The Lit Stall"**

A trader's stall at dusk: the surroundings are dark and warm, and a single marigold light falls on the thing that matters. Stallfront's working screens are calm ink on white, almost entirely monochrome, so that the one marigold element on a screen (the action to take, the number to notice) reads instantly. Where the brand speaks loudly (the landing hero, the auth photo panel) it does so through real photography of Nigerian traders and goods, darkened toward night-market ink, with white type set large and tight.

Density is moderate and unhurried. Sellers are often one person working on a phone between other jobs, so screens keep one clear column of intent, generous spacing and plain language. Motion is rare and authored: content settles into place once, quickly, and never decorates repeated actions.

Working screens (the dashboard) follow the same system in Operate mode: an ink sidebar as the dusk, white pages with hairline lists, and marigold only on the one action that moves the seller forward.

**Key Characteristics:**
- Monochrome ink-on-white working surfaces; marigold is the only accent.
- Real photography, darkened toward ink, carries the brand on persuasive surfaces.
- One typeface (Outfit) at every size, tightened as it grows.
- Flat: depth comes from tone and hairlines, not shadows.
- Firm, plain controls with 8px corners and a quick press response.

## Colors

A night-market palette: near-black ink and clean white, with marigold used sparingly as the one light.

### Primary
- **Market Marigold** (#FACB0F): the main call to action ("Open your store"), on dark and light grounds. At most one marigold control per view; its rarity is what makes it findable.
- **Marigold Wash** (#FFE3A5): text selection highlight and soft marigold tints behind highlighted information.
- **Marigold Cream** (#FFFAEC): the palest marigold surface, for gentle informational backgrounds.
- **Amber Glow** (#FFAD32): deeper warm accent for status emphasis where marigold would lack contrast.

### Neutral
- **Night Market Ink** (#020617): dark bands (closing call to action), the photo-panel ground, the text caret and focus outlines. The "dusk" of the system.
- **Pure Black** (#000000): headings, primary text, and the solid form-submit button.
- **Slate Text** (#475569): secondary text: subtitles, descriptions, helper copy, footer links at rest.
- **Paper** (#FFFFFF): the default working surface and text on dark grounds.
- **Mist** (#F6F6F6) and **Cool Mist** (#F5F7F9): recessed surfaces that group content without a border.
- **Hairline** (#E2E2E2): dividers and the rules above list items.
- **Field Border** (#E4E4E7): resting border of input fields.

### Status
- **Alert Orange** (#FF5722): errors and urgent states only, such as the dot beside new orders waiting to be accepted.

Status chips pair a 6px dot with a word on a pale tint, so state never relies on colour alone:
- **Attention** (Marigold Cream ground, #6B4300 text, Amber Glow dot): waiting on the seller, such as a pending order.
- **Neutral** (Cool Mist ground, ink text and dot): in progress, such as processing or a draft.
- **Info** (#EEF3FF ground, #1E3A8A text, #2563EB dot): on its way or scheduled.
- **Success** (#ECF7EF ground, #14532D text, #16A34A dot): done, such as delivered, active or paid.
- **Muted** (Mist ground, Slate Text): finished with, such as cancelled, archived or ended.
- **Alert** (#FFF1EC ground, #9A2C0B text, Alert Orange dot): gone wrong, such as returned.

Stock levels and destructive actions use the darker text tones: #8A5300 for low stock and #B42F0A for out of stock, Delete and Cancel order.

### Named Rules
**The One Light Rule.** Market Marigold appears on one element per view, the main action. If two things are marigold, one of them is wrong.

**The Dusk, Not Grey Rule.** Text on dark grounds is Paper at reduced opacity (80% for body, 60% for fine print), never a separate grey. Overlays on photography are Night Market Ink, never black.

## Typography

**Display Font:** Outfit (with sans-serif fallback)
**Body Font:** Outfit

**Character:** one geometric sans carries everything. It is friendly at body size and assertive when large and tightly tracked, so hierarchy comes from size, weight and tracking, never from a second face.

### Hierarchy
- **Display** (600, clamp(2.75rem, 6vw, 4.75rem), 1.02, -0.03em): landing hero headline only. Balanced wrapping, about 640px max width.
- **Headline** (600, 2.25rem, 1.11, -0.025em): section headings on persuasive pages. 1.875rem on small screens.
- **Title** (600, 1.875rem, 1.2, -0.025em): the single heading of a task screen (each auth step).
- **Title Small** (600, 1.25rem, 1.4, -0.025em): item headings inside a section (steps, list groups).
- **Body Large** (400, 1.125rem, 1.55): hero supporting copy. Max width about 28rem.
- **Body** (400, 1rem, 1.5): default text, field values, descriptions. Keep lines to 65–75ch.
- **Label** (500, 0.875rem, 1.43): step labels, secondary links, small headings inside a form. Tabular numerals for counts and money. (Field labels themselves use Body.)
- **Caption** (400, 0.75rem, 1.33): footers and legal lines.

### Named Rules
**The Tighten-As-It-Grows Rule.** Anything 1.25rem and up gets negative tracking (-0.025em; -0.03em for display). Body text keeps normal tracking.

**The Plain Label Rule.** No eyebrow labels or kickers above headings, and no all-caps micro labels. The heading speaks for itself.

## Layout

- **Containers:** persuasive pages use a 1280px content width with 24px gutters on phones and 40px from 640px up. Full-bleed photography runs edge to edge behind contained text.
- **Task screens:** a single centred form column, 420px max, vertically centred between a slim header (logo, help link) and a quiet footer. On large screens (1024px+) a photo panel takes the right half and stays fixed while the form scrolls.
- **Rhythm:** sections are separated by 96px (128px on wide screens). Inside a section, headings sit 48px above their content; items in a list are separated by hairlines with 20px padding rather than by gaps alone.
- **Responsive:** multi-column groups (steps, feature lists) collapse to one column below 768px. Hero copy moves from bottom-left over a left-to-right ink gradient on desktop to bottom-full-width over a bottom-to-top gradient on phones.

## Elevation & Depth

Stallfront is flat. Surfaces carry no shadows at rest; separation comes from tone (Paper against Mist, light against Night Market Ink bands) and from hairline rules. Photography supplies the only real depth, darkened with ink gradients so type sits on it cleanly.

### Named Rules
**The Flat-By-Default Rule.** No shadows on cards, panels or buttons. Shadows are reserved for things that genuinely float above the page: menus, popovers, dialogs and toasts.

## Shapes

Gently rounded and consistent: 8px on every control (buttons, inputs, chips) and 12px on larger framed media. Lists and step groups use full-width hairline rules (top or between items) instead of boxes. No pills, no circles except avatars, no one-sided accent bars.

## Components

### Buttons
Firm and plain: solid fills, 8px corners, semibold labels that name the action.
- **Shape:** gently rounded (8px).
- **Primary (Market Marigold):** marigold fill, black label, 48px tall with 24px side padding (40px in the dashboard). The main action on any view: "Add product", "Accept order", "New coupon". Hide a page header's copy of it when an empty state already offers it.
- **Ink:** black fill, white label, same size. The submit button of task forms ("Sign in", "Save changes").
- **Outline:** Paper with a 1px border at 15% black; secondary actions ("Archive", "Edit"). A danger variant uses #B42F0A text and border for "Delete" and "Cancel order", and anything irreversible asks first in a small dialog.
- **Outline on dark:** transparent with a 1px Paper border at 35% opacity and a white label; hover adds a 10% Paper tint. The secondary action over photography or ink bands ("Explore the live demo").
- **Press:** a quick scale-down on press (HeroUI's press feedback); loading states replace the trailing icon with a spinner and keep the label.
- **Small header variant:** 32px tall, 12px padding, used only in page headers.

### Inputs / Fields
- **Style:** white field, 2px Field Border, 8px corners, 48px tall, label above the field (outside placement) in Body at regular weight. Custom fields (uploads, radio groups, phone) use the same label style.
- **Focus:** the border darkens to ink; links and custom controls get a 2px Night Market Ink outline with 3px offset.
- **Error:** Alert Orange border and message under the field, written as what went wrong and how to fix it.
- **Trailing controls:** password visibility toggles sit inside the field on the right, in muted grey.
- **Helper text and counters:** 12px in #64748B (HeroUI's foreground-400, overridden from its default zinc, which fails contrast). Never lighter: small grey text must still meet 4.5:1 on Paper.

### Selected controls
Radios, checkboxes and switches use Night Market Ink when selected (HeroUI's primary colour is set to ink). Marigold is never a control state.

### Dashboard shell (signature)
- **Sidebar (1024px+):** a 15.5rem Night Market Ink column, sticky at full height: logo, the store (avatar, name, and "Under review", "Open for orders" or "Demo store, sample data"), six links, and the seller with a log-out button at the foot. The active link is Paper on a 10% Paper tint; the others are Paper at 65%. Links that need an approved store show a small lock until approval.
- **Below 1024px:** a slim Paper top bar (store avatar and name, menu button) opens the same ink panel as a drawer from the left.
- **Below 768px:** a bottom tab bar adds Home, Orders, Products and Payouts within thumb reach; an Alert Orange dot on Orders means new orders are waiting.
- **Skip link:** the first Tab on any dashboard page shows "Skip to content", a Paper pill with an ink ring at the top left, which moves focus to the page area.
- **Errors:** a page that crashes, can't be found or fails to download shows its message in the page area with Reload and Back to your dashboard; the sidebar stays. Outside the dashboard the same message gets a full page with the logo header. Neither uses an eyebrow or a big "404".
- **Pages:** max 72rem wide, 40px gutters on desktop. Each opens with a page header: Title, one line of Slate Text saying what the page is for, and the page's main action on the right.

### Lists and tables
Rows are separated by hairlines, never boxed. From 768px lists are real tables (fixed column widths, Label-size Slate Text headers, tabular numerals, right-aligned money); on phones the same rows stack into two-line items. Filters sit in one row above: status filters as a row of plain text buttons, with the selected one solid ink, then search and selects. Filters live in the URL. Loading shows grey placeholder rows in the shape of the list; empty states say what will appear and offer the next step.

### Navigation
- **Header:** logo mark (28px) with the "Stallfront" wordmark (1.125rem, 600, tight tracking) on the left; on the right, a text link and at most one small marigold button.
- **Text links:** Slate Text at rest, darkening to black with an underline (4px offset) on hover.
- **Footer:** caption-size copyright on the left, Support / Privacy / Terms on the right.

### Photo Panel (signature)
The auth screens' right half: one still photograph covering the panel on an ink ground, with a single headline (2.25rem, 600, balanced) and one supporting line in Paper at 75%, centred in the photo's empty middle. Never a carousel; one image, one message.

### Step List (signature)
Numbered sequences ("Step 1", "Step 2", …) only where the order is real. Each item: hairline rule on top, label-size step number in Slate Text, Title Small heading, body description. Three columns on desktop, stacked on phones.

## Do's and Don'ts

### Do:
- **Do** keep Market Marigold to one element per view (The One Light Rule).
- **Do** set every large heading with negative tracking and balanced wrapping.
- **Do** use real photography of Nigerian traders and goods for persuasive surfaces, darkened toward Night Market Ink.
- **Do** separate list items with hairlines and surfaces with tone; keep cards flat.
- **Do** animate entrances once, with the ease-out curve (cubic-bezier(0.23, 1, 0.32, 1)): 280ms for a task step, about 640ms with a 70ms stagger for a hero. Under reduced motion, fade only.
- **Do** theme browser details: Marigold Wash selection, ink caret, ink focus outlines.

### Don't:
- **Don't** use carousels or rotating slides for brand moments.
- **Don't** add shadows to cards, panels or buttons at rest.
- **Don't** use eyebrow labels, all-caps micro labels or decorative section numbers.
- **Don't** put a coloured bar down one side of a box; use a full border, a tint or a leading icon.
- **Don't** introduce a second typeface or gradient text.
- **Don't** animate repeated actions (navigation, toggles, typing); motion is for arrival only.
