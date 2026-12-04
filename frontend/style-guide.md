# **Khao Khilao Dhaba — Developer Style Guide**



## **1. Color palette**


| Design token         | Exact hex | Usage                                                   |
| -------------------- | --------- | ------------------------------------------------------- |
| Primary brand        | `#c84616` | Primary buttons, active navigation, selected categories |
| Primary hover        | `#ac3810` | Primary button hover                                    |
| Brand accent         | `#e85d26` | Logo icon background                                    |
| Secondary accent     | `#d9511e` | Hero highlighted heading                                |
| Accent orange        | `#bd461b` | Links and highlights                                    |
| Pure Veg background  | `#edf5e9` | Vegetarian badges                                       |
| Pure Veg text        | `#34623a` | Vegetarian badge text                                   |
| Page background      | `#fffdf8` | Light page section                                      |
| Card background      | `#ffffff` | Cards, forms and surfaces                               |
| Hero background      | `#fff7ea` | Main hero section                                       |
| Secondary section    | `#fbf3e8` | Customer favourites section                             |
| Heading text         | `#30251f` | Brand and primary dark text                             |
| Body muted text      | `#76695e` | Descriptions and supporting text                        |
| Secondary muted text | `#776a60` | Card descriptions                                       |
| Border               | `#e9ded2` | Cards and component borders                             |
| Input border         | `#e5d9cc` | Form fields                                             |
| Divider              | `#eee5da` | Table and content dividers                              |

Additional brand colors:

- Bestseller badge: `#f5b841`
- Bestseller text: `#30251f`
- Secondary button background: `#fff7ef`
- Secondary button border: `#dfd1c1`
- Secondary button hover: `#fff7ef` → `#fff7ef` base, `orange-50` hover
- Pure Veg filter background: `#f3f8ed`
- Pure Veg filter text: `#356637`

## **2. Typography**


| Purpose   | Font family | CSS variable     |
| --------- | ----------- | ---------------- |
| Headings  | Poppins     | `--font-heading` |
| Body text | Inter       | `--font-sans`    |

**Font weights identified:**

| Weight | Usage                                                                            |
| ------ | -------------------------------------------------------------------------------- |
| 400    | Normal body text                                                                 |
| 500    | Medium labels and navigation                                                     |
| 600    | Buttons, card headings and emphasis                                              |
| 700    | Main headings, bold buttons and branding                                         |
| 800    | Imported and available, but no clear use established in the inspected components |

Font imports are:

```
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap');
```

## **3. Component styles**

### **A. Primary button**


**Tailwind classes:**

```
inline-flex min-h-11 items-center justify-center gap-2
rounded-lg px-5 py-3 text-sm font-semibold
transition-colors
disabled:cursor-not-allowed disabled:opacity-50
bg-[#c84616] text-white hover:bg-[#ac3810]
```

| Property         | Value         |
| ---------------- | ------------- |
| Background       | `#c84616`     |
| Hover background | `#ac3810`     |
| Text             | `#ffffff`     |
| Font size        | `14px`        |
| Font weight      | `600`         |
| Padding          | `12px 20px`   |
| Minimum height   | `44px`        |
| Border radius    | `8px`         |
| Display          | `inline-flex` |

### **B. Secondary / outline button**

```
inline-flex min-h-11 items-center justify-center gap-2
rounded-lg border border-[#dfd1c1]
bg-white px-5 py-3 text-sm font-semibold
transition-colors hover:bg-orange-50
```

| Property         | Value                |
| ---------------- | -------------------- |
| Background       | `#ffffff`            |
| Hover background | Tailwind `orange-50` |
| Border           | `#dfd1c1`            |
| Text             | Inherited text color |
| Padding          | `12px 20px`          |
| Border radius    | `8px`                |
| Font weight      | `600`                |

### **C. Food item card**


**Card wrapper:**

```
overflow-hidden rounded-xl
border border-[#e9ded2]
bg-white
transition-shadow hover:shadow-md
```

**Card content:**

```
p-4
```

**Food image:**

```
aspect-[1.5] w-full
object-cover
```

**Food name:**

```
font-heading text-base font-semibold
```

**Food description:**

```
mt-1 min-h-10 text-sm
leading-relaxed text-[#776a60]
```

**Price:**

```
font-heading text-lg font-semibold
```

| Property           | Value               |
| ------------------ | ------------------- |
| Background         | `#ffffff`           |
| Border             | `1px solid #e9ded2` |
| Border radius      | `12px`              |
| Content padding    | `16px`              |
| Image aspect ratio | `1.5:1`             |
| Hover shadow       | `shadow-md`         |
| Image hover        | `scale(1.05)`       |
| Image transition   | `500ms`             |

### **D. Additional reusable component styles**

| Component             | Styling                                                                    |
| --------------------- | -------------------------------------------------------------------------- |
| Input                 | `min-h-12 w-full rounded-lg border border-[#e5d9cc] bg-white px-3`         |
| Vegetarian badge      | `rounded-full bg-[#edf5e9] px-3 py-1 text-xs font-semibold text-[#34623a]` |
| Category filter       | `rounded-full border px-5`                                                 |
| Card radius           | `rounded-xl`                                                               |
| Large image radius    | `rounded-2xl`                                                              |
| Standard input radius | `rounded-lg`                                                               |
| Standard card padding | `p-4`                                                                      |
| Large card padding    | `p-6`                                                                      |

## **4. Logo & brand assets**

### **A. Navbar logo**

Logo is not an imported image or standalone SVG file.

It is generated using React components:

- Brand icon: custom plate SVG.
- Icon background: `#e85d26`.
- Icon dimensions: `44 × 44px`.
- Icon size: `30 × 30px`.
- Icon background shape: circular.
- Brand name: Poppins, 20px, bold.
- DHABA subtitle: 10px with `0.36em` letter spacing.

**Raw inline SVG for the existing plate icon:**

```
<svg
  width="30"
  height="30"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.7"
  stroke-linecap="round"
  stroke-linejoin="round"
  xmlns="http://www.w3.org/2000/svg"
>
  <path d="M3 16h18M5 15a7 7 0 0 1 14 0M2 20h20M12 6V4"/>
</svg>
```

**Logo colors:**

| Element           | Color        |
| ----------------- | ------------ |
| Icon circle       | `#e85d26`    |
| Icon              | `#ffffff`    |
| Brand name        | `#30251f`    |
| DHABA subtitle    | `#b4441d`    |
| Footer brand name | `#ffffff`    |
| Footer subtitle   | `orange-200` |

### **B. Image assets currently used**


**Local asset:**

```
/images/punjabi-thali.png
```

Used in:

- Homepage hero.
- Punjabi Special Thali menu card.
- Login/register background.
- Default food image fallback.
- Category image fallback.

**Food menu image URLs:**

The following are the exact image IDs and URL format from your implementation.

| Food item             | Image URL                                                                                      |
| --------------------- | ---------------------------------------------------------------------------------------------- |
| Punjabi Special Thali | `/images/punjabi-thali.png`                                                                    |
| Paneer Butter Masala  | `https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=85` |
| Dal Makhani           | `https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=85`    |
| Butter Naan           | `https://images.unsplash.com/photo-1633436375795-12b3b339712f?auto=format&fit=crop&w=800&q=85` |
| Chole Bhature         | `https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=800&q=85` |
| Sweet Lassi           | `https://images.unsplash.com/photo-1571006682886-3b5d84f7ce5c?auto=format&fit=crop&w=800&q=85` |
| Rajma Chawal          | `https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=85`    |
| Jeera Rice            | `https://images.unsplash.com/photo-1596560548464-f010549b84d7?auto=format&fit=crop&w=800&q=85` |
| Crispy Samosa         | `https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=85` |
| Masala Dosa           | `https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=85` |

**Other homepage image:**

Restaurant interior:

```
https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=85
```

Used in the homepage Our Story section and About page.

## **5. Ready-to-use&#x20;**`index.css`

The following is a consolidated CSS foundation using your existing design values. It does not change your design.

```

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap');

@import 'tailwindcss';

@theme {
  --font-heading: 'Poppins', sans-serif;
  --font-sans: 'Inter', sans-serif;

  --color-brand: #c84616;
  --color-brand-hover: #ac3810;
  --color-brand-accent: #e85d26;
  --color-accent: #d9511e;

  --color-veg-bg: #edf5e9;
  --color-veg-text: #34623a;

  --color-page: #fffaf3;
  --color-surface: #ffffff;
  --color-heading: #30251f;
  --color-muted: #76695e;

  --color-border: #e9ded2;
  --color-input-border: #e5d9cc;

  --radius-card: 12px;
  --radius-button: 8px;
}

@layer base {
  body {
    font-family: 'Inter', sans-serif;
    background-color: #fffaf3;
    color: #30251f;
  }

  button,
  a,
  select,
  input[type='checkbox'],
  input[type='radio'] {
    -webkit-tap-highlight-color: transparent;
  }

  button:not(:disabled),
  select {
    cursor: pointer;
  }

  input[type='checkbox'],
  input[type='radio'] {
    accent-color: #bd461a;
    width: 16px;
    height: 16px;
  }

  :where(a, button, input, select, textarea, summary, [role='button'], [role='tab']):focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
    }
  }
}
```