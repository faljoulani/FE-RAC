# NewsSection Component

A reusable React component that displays news items in a card layout, matching the RAC Web design system.

## Features

- **Header**: Title "News" with "View All" action button
- **News Cards**: Multiple cards displaying:
  - Featured image with gradient overlay
  - Title (18px, bold, Frutiger)
  - Description (12px, regular, Frutiger)
  - Date with calendar icon
  - Expandable action button
- **Responsive Design**: Cards adapt to container width
- **Design-Aligned**: Uses project color tokens and typography system

## Usage

### Basic Usage

```tsx
import { NewsSection } from './UI/Components/Organisms';

export default function Page() {
  const handleViewAll = () => {
    // Navigate to full news page
  };

  return <NewsSection onViewAll={handleViewAll} />;
}
```

### Custom Cards

```tsx
import { NewsSection } from './UI/Components/Organisms';

const customCards = [
  {
    id: '1',
    title: 'Product Launch',
    description: 'We are excited to announce our new product launch...',
    image: 'https://example.com/image.jpg',
    date: 'Nov,25, 2025',
  },
  {
    id: '2',
    title: 'Team Update',
    description: 'Weekly team update meeting scheduled...',
    image: 'https://example.com/image2.jpg',
    date: 'Nov,25, 2025',
  },
];

export default function Page() {
  return (
    <NewsSection
      cards={customCards}
      onViewAll={() => console.log('View All clicked')}
    />
  );
}
```

## Props

### NewsSection

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `cards` | `NewsCard[]` | Default cards | Array of news card objects |
| `onViewAll` | `() => void` | `undefined` | Callback when "View All" button is clicked |

### NewsCard

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `id` | `string` | Yes | Unique identifier for the card |
| `title` | `string` | Yes | News title (max 50 characters recommended) |
| `description` | `string` | Yes | News description (text is clamped to 4 lines) |
| `image` | `string` | Yes | Image URL for card header |
| `date` | `string` | Yes | Date string (format: "Mon,DD, YYYY") |

## Design Tokens Used

### Colors
- **Ocean/700** (`#164772`): Header "News" title
- **Text/Action-Secondary-Default** (`#1f619b`): "View All" button text and icon
- **Greyscale/0** (`#ffffff`): Card background
- **Greyscale/300** (`#cdc9c5`): Card border
- **Greyscale/900** (`#303231`): Card title text
- **Greyscale/500** (`#83817f`): Card description text
- **Text/Primary** (`#303231`): Date text
- **Surface/Action-Primary-Default** (`#2574bb`): Expand button icon

### Typography
All text uses the Frutiger font family with these styles:

- **Heading**: 20px, Bold (Body/Large/Bold)
- **View All Button**: 16px, Regular (Body/Normal/Regular)
- **Card Title**: 18px, Bold (Body/Medium/Bold)
- **Card Description**: 12px, Regular (Body/XSmall/Regular)
- **Date Text**: 12px, Regular (Body/XSmall/Regular)

### Spacing
- Card gap: 16px
- Padding: Consistent with project spacing system
- Border radius: 4px

## Figma Design Reference

- **File**: RAC-Web-1.0
- **Node ID**: 2211:61974
- **Components**: News header, News cards with content

## Styling Details

The component uses Tailwind CSS with CSS variables for design token integration:

```css
/* Color variables */
--Colors-Greyscale-200: #e4e2df
--Colors-Greyscale-0: #ffffff
--Colors-Greyscale-300: #cdc9c5
--Colors-Greyscale-900: #303231
--Colors-Greyscale-500: #83817f
--Colors-Ocean-700: #164772
--Colors-Text-Action-Secondary-Default: #1f619b
--Colors-Text-Primary: #303231
--Colors-Surface-Action-Primary-Default: #2574bb
```

## Customization

### Adjust Card Width
The cards default to `max-w-[346px]`. Modify the `NewsCard` component's className to change:

```tsx
className="... w-full max-w-[400px] ..." // Change max-width
```

### Modify Gradient Overlay
The gradient overlay colors can be adjusted in the Card Image Section:

```tsx
<div className="... bg-gradient-to-b from-[rgba(71,52,98,0.27)] ... to-[rgba(13,21,79,0.436)] ..." />
```

### Line Clamping
Description text is clamped to 4 lines using `line-clamp-4`. Change this value:

```tsx
className="... line-clamp-6 ..." // Show up to 6 lines
```

## Accessibility

- Calendar icon is purely decorative with `aria-hidden` on parent
- Expand button has `aria-label` for screen readers
- Semantic HTML (h2 for title, button elements)
- Proper contrast ratios for text

## File Location

- Main component: `src/UI/Components/Organisms/NewsSection.tsx`
- Demo/Example: `src/UI/Components/Organisms/NewsSection.demo.tsx`
- Exports: `src/UI/Components/Organisms/index.ts`

## Browser Support

Works with all modern browsers that support:
- CSS Grid/Flexbox
- CSS Custom Properties (variables)
- Gradient backgrounds
- SVG rendering
