'use client';

import React from 'react';

const ArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M9.62 3.95312L13.6667 7.99979L9.62 12.0465"
      stroke="white"
      stroke-width="1.5"
      stroke-miterlimit="10"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M2.33337 8H13.5534"
      stroke="white"
      stroke-width="1.5"
      stroke-miterlimit="10"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

/** LEFT card icon (new SVG you sent) */
const LeftCardIcon = () => (
  <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M10.7812 1.875C5.86875 1.875 1.875 5.86875 1.875 10.7812C1.875 15.6937 5.86875 19.6875 10.7812 19.6875C15.6937 19.6875 19.6875 15.6937 19.6875 10.7812C19.6875 5.86875 15.6937 1.875 10.7812 1.875ZM10.7812 12.8906H7.96875C7.58438 12.8906 7.26562 12.5719 7.26562 12.1875C7.26562 11.8031 7.58438 11.4844 7.96875 11.4844H10.7812C11.1656 11.4844 11.4844 11.8031 11.4844 12.1875C11.4844 12.5719 11.1656 12.8906 10.7812 12.8906ZM13.5938 10.0781H7.96875C7.58438 10.0781 7.26562 9.75937 7.26562 9.375C7.26562 8.99063 7.58438 8.67188 7.96875 8.67188H13.5938C13.9781 8.67188 14.2969 8.99063 14.2969 9.375C14.2969 9.75937 13.9781 10.0781 13.5938 10.0781Z"
      fill="white"
    />
    <path
      d="M19.9691 20.6234C19.8004 20.6234 19.6316 20.5578 19.5098 20.4359L17.766 18.6922C17.5129 18.4391 17.5129 18.0266 17.766 17.7641C18.0191 17.5109 18.4316 17.5109 18.6941 17.7641L20.4379 19.5078C20.691 19.7609 20.691 20.1734 20.4379 20.4359C20.3066 20.5578 20.1379 20.6234 19.9691 20.6234Z"
      fill="white"
    />
  </svg>
);

/** RIGHT card icon (old one you used before) */
const StartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" viewBox="0 0 23 23" fill="none">
    <path
      d="M20.156 16.875H2.34382C2.08484 16.875 1.87508 17.0848 1.87508 17.3438V18.2813C1.87508 18.5402 2.08484 18.75 2.34382 18.75H20.156C20.415 18.75 20.6247 18.5402 20.6247 18.2813V17.3438C20.6247 17.0848 20.415 16.875 20.156 16.875ZM4.2349 13.7482C4.41888 13.9486 4.67728 14.0623 4.94768 14.062L8.77202 14.0567C9.07383 14.0563 9.3713 13.9848 9.64037 13.8481L18.1644 9.5225C18.9478 9.12495 19.65 8.55748 20.1279 7.81423C20.6643 6.97986 20.7226 6.37606 20.5108 5.94951C20.2995 5.52266 19.786 5.20919 18.8043 5.14532C17.9298 5.08849 17.06 5.31876 16.2766 5.71602L13.3906 7.18054L6.98348 4.77648C6.90645 4.72458 6.81695 4.69421 6.72424 4.68849C6.63153 4.68277 6.53898 4.70192 6.45615 4.74396L4.52992 5.72158C4.21732 5.88008 4.14174 6.29726 4.37845 6.55741L8.95512 9.43139L5.93145 10.9659L3.81186 9.8975C3.73884 9.86068 3.65818 9.84155 3.5764 9.84165C3.49462 9.84175 3.414 9.86108 3.34107 9.89808L2.16541 10.4949C1.85956 10.6501 1.77899 11.055 2.00223 11.3175L4.2349 13.7482Z"
      fill="#EDF4FB"
    />
  </svg>
);

type GradientCardProps = {
  gradientId: string;
  label: string;
  leadingIcon: React.ReactNode;
};

const GradientCard: React.FC<GradientCardProps> = ({ gradientId, label, leadingIcon }) => (
  <div className="relative w-[22.875rem] h-[5.75rem] overflow-hidden">
    {/* Background SVG */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 366 92"
      className="absolute inset-0 w-full h-full pointer-events-none"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0"
          y1="0"
          x2="158.627"
          y2="220.397"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#2574BB" />
          <stop offset="0.550086" stopColor="#164772" />
          <stop offset="1" stopColor="#654593" />
        </linearGradient>
      </defs>
      <path d="M0 0H366V70.0698L349.194 92H0V0Z" fill={`url(#${gradientId})`} />
    </svg>

    {/* Content */}
    <div className="relative h-full px-6 flex items-center justify-between">
      {/* Left side: icon + label */}
      <div className="flex items-center gap-3">
        {/* Icon wrapper: 1.40625rem, flex-shrink: 0 */}
        <span className="flex w-[1.40625rem] h-[1.40625rem] flex-shrink-0 items-center justify-center">
          {leadingIcon}
        </span>

        {/* Text */}
        <span className="text-white text-[1.125rem] leading-[1.75rem] font-normal">{label}</span>
      </div>

      {/* Arrow wrapper: 1rem x 1rem */}
      <div className="flex w-4 h-4 items-center justify-center">
        <ArrowIcon />
      </div>
    </div>
  </div>
);

export const FlightToolsRow: React.FC = () => {
  return (
    <div className="w-full h-[5.75rem] flex items-start gap-6 self-stretch">
      {/* LEFT card: new search icon */}
      <GradientCard
        gradientId="flightTrackerGradient"
        label="Flight Tracker"
        leadingIcon={<LeftCardIcon />}
      />

      {/* RIGHT card: old icon */}
      <GradientCard
        gradientId="kkiaStatusGradient"
        label="KKIA Flights Status"
        leadingIcon={<StartIcon />}
      />
    </div>
  );
};

export default FlightToolsRow;
