'use client';

import React from 'react';
import chevron from '../../../../assets/imgs/Vector.png';
import Logo from '../../../../assets/imgs/Logo.svg';

import LoupeIcon from '../../../../assets/imgs/LoupeIcon.png';

import imgMoon from '../../../../assets/imgs/moon.svg';

import imgAccessibility from '../../../../assets/imgs/accessibility.svg';

import imgNotification from '../../../../assets/imgs/notification.svg';
import imgAvatar from '../../../../assets/imgs/Avatar.png';

// const imgLogo = 'https://www.figma.com/api/mcp/asset/a5f5db74-a9c9-48ea-8d71-173b656205ac';
// const imgSearch = 'https://www.figma.com/api/mcp/asset/789da58b-a912-45eb-9f9c-73a7ccc07ac9';
// const imgMoon = 'https://www.figma.com/api/mcp/asset/00d02f0f-5caa-4b78-ab44-7da670f76a93';
// const imgAccessibility = 'https://www.figma.com/api/mcp/asset/12d50a42-e71a-4aad-a411-a96c0876e6fb';
// const imgNotification = 'https://www.figma.com/api/mcp/asset/dc8ede05-2310-4690-b06f-2e0a3f386cda';
// const imgAvatar = 'https://www.figma.com/api/mcp/asset/d0db6592-a0c4-495e-936e-a49427148d72';

export type HeaderProps = {
  userName?: string;
  avatarSrc?: string;
  onMenuClick?: () => void;
  onSearchClick?: () => void;
};

export default function Header({
  userName = 'Ahmad A.',
  avatarSrc = imgAvatar?.src,
  onMenuClick,
  onSearchClick,
}: HeaderProps) {
  return (
    <header className="backdrop-blur-sm bg-white box-border flex items-center justify-between px-8 py-4 relative shadow-[0_0.25rem_0.25rem_0_rgba(60,60,59,0.25)]">
      {/* Left: Logo */}
      <div className="flex items-center shrink-0">
        <button
          aria-label="Home"
          className="h-12 w-[6.4375rem] p-0 inline-flex items-center justify-start"
          onClick={() => (window.location.href = '/')}
        >
          <img src={Logo?.src} alt="Rachub" className="h-12 w-auto object-contain" />
        </button>
      </div>

      {/* Desktop controls */}
      <nav className="hidden md:flex items-center gap-6">
        {/* Search */}
        <button aria-label="Search" onClick={onSearchClick} className="p-2 rounded-full">
          <img src={LoupeIcon?.src} alt="Search" className="h-6 w-6" />
        </button>

        {/* Language selector */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-[0.4375rem] text-ocean-600 border border-transparent hover:bg-ocean-50">
          <span className="font-readex text-sm font-medium">En</span>
          <img src={chevron?.src} alt="" className="mb-[0.0625rem]" />
        </div>

        <div className="hidden lg:block h-6 w-[0.0625rem] bg-gray-200" />

        {/* Accessibility icons */}
        <button aria-label="Toggle theme" className="p-2 rounded-full">
          <img src={imgMoon?.src} alt="Toggle theme" className="h-6 w-6" />
        </button>

        <button aria-label="Accessibility" className="p-2 rounded-full">
          <img src={imgAccessibility?.src} alt="Accessibility" className="h-6 w-6" />
        </button>

        {/* Notifications */}
        <div className="relative">
          <button aria-label="Notifications" className="p-2 rounded-full">
            <img src={imgNotification?.src} alt="Notifications" className="h-6 w-6" />
          </button>
          <span className="absolute right-[0.75rem] top-[0.75rem] inline-block h-[0.375rem] w-[0.375rem] rounded-full bg-[#F93822] ring-[0.125rem] ring-[#F93822]" />
        </div>

        {/* Profile */}
        <div className="bg-white flex items-center gap-3 h-11 px-4 rounded-md">
          <img src={avatarSrc} alt="avatar" className="h-8 w-8 rounded-full object-cover" />
          <div className="flex flex-col leading-none">
            <span className="font-frutiger text-sm font-bold text-[#424242]">{userName}</span>
          </div>
          <img src={chevron.src} alt="" className="mb-[0.0625rem]" />
        </div>
      </nav>

      {/* Mobile controls */}
      <div className="flex md:hidden items-center gap-4">
        <button aria-label="Search" onClick={onSearchClick} className="p-2 rounded-full">
          <img src={LoupeIcon.src} alt="Search" className="h-6 w-6" />
        </button>
        <button aria-label="Open menu" onClick={onMenuClick} className="p-2 rounded-md">
          <img
            src={'https://www.figma.com/api/mcp/asset/d82f7ebd-9ef2-4c57-9c53-14edc27e6aee'}
            alt="menu"
            className="h-6 w-6"
          />
        </button>
      </div>
    </header>
  );
}
