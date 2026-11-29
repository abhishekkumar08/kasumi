# Spacing

A **4px base on an 8px rhythm** — the grid Airbnb's design language, Material and
Apple's HIG all share. Every spacing value in the suite is a multiple of 4px.

| px  | Tailwind | Use                                                             |
| --- | -------- | --------------------------------------------------------------- |
| 4   | `1`      | icon ↔ label, chip vertical padding                             |
| 8   | `2`      | tight stacks, chip horizontal padding                           |
| 12  | `3`      | control vertical padding, small gaps                            |
| 16  | `4`      | control horizontal padding, default stack, page gutter (mobile) |
| 24  | `6`      | card padding, large stack                                       |
| 32  | `8`      | page gutter (desktop), group separation                         |
| 48  | `12`     | section padding                                                 |
| 64  | `16`     | page-level breathing room                                       |

This matches IBM Carbon's published scale.

**Not used:** half-steps (`1.5`, `2.5`, `3.5`) and `5` (20px). They sit between grid
stops, so spacing drifts. Pick the nearest scale value.
The one exception is `pl-*`/`pr-*` that reserves room for an icon inside an input;
that is sized to the icon, not to the rhythm.

## Semantic tokens

Prefer these in shared components — they state intent, and one edit in
`src/theme/spacing.js` re-spaces every app. They work with any spacing utility
(`p-card`, `gap-stack`, `py-section`, …).

| Token                             | px          | For                                |
| --------------------------------- | ----------- | ---------------------------------- |
| `chip-x` / `chip-y`               | 8 / 4       | badges, tags                       |
| `control-x` / `control-y`         | 16 / 12     | inputs, alerts                     |
| `card-sm` / `card`                | 16 / 24     | card padding                       |
| `stack-sm` / `stack` / `stack-lg` | 8 / 16 / 24 | gap between related blocks         |
| `gutter` / `gutter-lg`            | 16 / 32     | page side padding                  |
| `section`                         | 48          | vertical padding of a page section |

Touch targets stay at least 40–44px: a `py-3` control with 20px text is 44px.

## Layout primitives

`Stack`, `Row` and `Grid` are the spacing scale as components, so an app writes intent instead of
`flex flex-col gap-3`. `gap` takes the scale numbers: 1 (4px), 2 (8), 3 (12), 4 (16), 6 (24), 8 (32).

| Component | Same as | Props |
| --------- | ------- | ----- |
| `<Stack gap={3}>` | `flex flex-col gap-3` | `gap` (default 4), `align`, `as`, `className` |
| `<Row gap={2} justify="between">` | `flex flex-wrap items-center gap-2 justify-between` | `gap` (default 2), `align` (default center), `justify`, `wrap` (default true), `as`, `className` |
| `<Grid gap={4} cols={{ base: 1, sm: 2, lg: 4 }}>` | `grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` | `gap` (default 4), `cols` (a number or per breakpoint, 1 to 6), `as`, `className` |

They render a plain element, take a ref and any HTML attribute, and use no hooks, so a server
component can render them. `Card` and `CardContent` take the same `gap` (`<CardContent gap={4}>`) to stack their children without a wrapper. Full-height panes, sticky bars and one-off structure stay as utilities.

