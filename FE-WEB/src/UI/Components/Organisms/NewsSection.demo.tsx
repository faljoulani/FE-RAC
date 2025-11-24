import React from 'react';
import { NewsSection } from './NewsSection';

/**
 * NewsSection Component Demo
 *
 * This component displays a news section with multiple news cards.
 * Each card includes:
 * - A header image with gradient overlay
 * - Title and description
 * - Date with calendar icon
 * - Expandable action button
 *
 * Colors and styles are based on Figma design token system:
 * - Ocean/700: #164772 (heading text)
 * - Text/Action-Secondary-Default: #1f619b (View All button)
 * - Greyscale/0: #ffffff (card background)
 * - Greyscale/300: #cdc9c5 (card border)
 * - Greyscale/900: #303231 (card title)
 * - Greyscale/500: #83817f (card description)
 */

export const NewsSectionDemo: React.FC = () => {
  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <NewsSection onViewAll={() => alert('View All clicked')} />
    </div>
  );
};

export default NewsSectionDemo;
