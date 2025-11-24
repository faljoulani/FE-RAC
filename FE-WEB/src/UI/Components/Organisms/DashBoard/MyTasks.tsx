import React from 'react';

interface TaskCard {
  id: string;
  title: string;
  description: string;
  date: string;
}

interface MyTaskProps {
  title?: string;
  count?: number; // for "My Tasks (24)"
  onViewAll?: () => void;
  tasks?: TaskCard[];
}

const defaultTasks: TaskCard[] = [
  {
    id: '1',
    title: 'Submit Timesheet',
    description: 'Requested by Ali Otaibi by the end of the day.',
    date: 'Oct, 18, 2025',
  },
  {
    id: '2',
    title: 'Submit Timesheet',
    description: 'Requested by Ali Otaibi by the end of the day.',
    date: 'Oct, 18, 2025',
  },
  {
    id: '3',
    title: 'Submit Timesheet',
    description: 'Requested by Ali Otaibi by the end of the day.',
    date: 'Oct, 18, 2025',
  },
  {
    id: '4',
    title: 'Submit Timesheet',
    description: 'Requested by Ali Otaibi by the end of the day.',
    date: 'Oct, 18, 2025',
  },
];

export const MyTask: React.FC<MyTaskProps> = ({
  title = 'My Tasks',
  count = 24,
  onViewAll,
  tasks = defaultTasks,
}) => {
  return (
    <div
      className="bg-white overflow-clip relative rounded-[4px] w-full border border-grayScale-200"
      data-node-id="mytask:root"
    >
      {/* Header */}
      <div className="w-full" data-node-id="mytask:header-wrapper">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex gap-4 items-center">
            <div className="flex gap-2 items-center">
              <h2
                className="font-frutiger font-bold text-[20px] leading-[28px] text-[var(--Colors-Ocean-700,#164772)] whitespace-nowrap"
                data-node-id="mytask:title"
              >
                {title} ({count})
              </h2>
            </div>
          </div>

          <button
            onClick={onViewAll}
            className="flex gap-2 items-center justify-center p-0 relative shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
            data-name="Button"
            data-node-id="mytask:view-all"
          >
            <span
              className="font-frutiger font-normal text-[16px] leading-[24px] text-[var(--Colors-Text-Action-Secondary-Default,#1f619b)] whitespace-nowrap"
              data-node-id="mytask:view-all-label"
            >
              View All
            </span>
            <svg
              className="w-6 h-6 text-ocean-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              data-name="vuesax/linear/arrow-right"
              data-node-id="mytask:view-all-icon"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Bottom border under header */}
        <div className="mx-6 border-b border-grayScale-200" data-node-id="mytask:divider" />
      </div>

      {/* Content: 4 cards on large screens */}
      <div className="px-6 py-6" data-node-id="mytask:content-outer">
        <div
          className="flex flex-wrap gap-4 max-w-[44.25rem] justify-between"
          data-node-id="mytask:cards-wrapper"
        >
          {tasks.slice(0, 4).map((task) => (
            <MyTaskCard key={task.id} task={task} />
          ))}
        </div>
      </div>
    </div>
  );
};

interface MyTaskCardProps {
  task: TaskCard;
}

const MyTaskCard: React.FC<MyTaskCardProps> = ({ task }) => {
  return (
    <div
      className="flex flex-col items-start w-[21.625rem] h-[10.4375rem] p-4 flex-shrink-0 rounded-[4px] border border-[var(--Colors-Greyscale-200,#E4E2DF)] bg-white"
      data-node-id="mytask:card"
    >
      {/* NEW INNER WRAPPER: top + divider + bottom */}
      <div
        className="flex flex-col items-start gap-4 self-stretch w-full"
        data-node-id="mytask:card-inner"
      >
        {/* TOP PART: icon + text + 3 dots */}
        <div
          className="flex w-full items-start justify-between"
          data-node-id="mytask:card-top-row-wrapper"
        >
          {/* Left: icon + text */}
          <div
            className="flex items-start gap-6 w-[18.125rem] h-[4.125rem]"
            data-node-id="mytask:card-top-row"
          >
            <div
              className="flex w-[3.25rem] h-[3.25rem] p-[0.70313rem] justify-center items-center flex-shrink-0 rounded-[2px] opacity-90 aspect-[1/1] bg-[linear-gradient(134deg,#502C84_10%,#B0A0C8_113.35%)]"
              data-node-id="mytask:icon-box"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <rect x="3" y="5" width="14" height="12" rx="2" fill="white" />
                <path
                  d="M7 3V6M13 3V6M4 8H16"
                  stroke="#502C84"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="flex flex-col gap-1 items-start">
              <span
                className="font-frutiger text-[1rem] leading-[1.5rem] font-[400] text-[#303231]"
                data-node-id="mytask:card-title"
              >
                {task.title}
              </span>
              <span
                className="font-frutiger text-[0.875rem] leading-[1.5rem] font-[400] text-[#83817F]"
                data-node-id="mytask:card-subtitle"
              >
                {task.description}
              </span>
            </div>
          </div>

          {/* 3-dots icon */}
          <button
            type="button"
            className="flex items-center justify-center w-6 h-6 hover:opacity-80 transition-opacity"
            aria-label="Task actions"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M12 16.25C12.9665 16.25 13.75 17.0335 13.75 18C13.75 18.9665 12.9665 19.75 12 19.75C11.0335 19.75 10.25 18.9665 10.25 18C10.25 17.0335 11.0335 16.25 12 16.25ZM12 10.25C12.9665 10.25 13.75 11.0335 13.75 12C13.75 12.9665 12.9665 13.75 12 13.75C11.0335 13.75 10.25 12.9665 10.25 12C10.25 11.0335 11.0335 10.25 12 10.25ZM13.75 6C13.75 5.0335 12.9665 4.25 12 4.25C11.0335 4.25 10.25 5.0335 10.25 6C10.25 6.9665 11.0335 7.75 12 7.75C12.9665 7.75 13.75 6.9665 13.75 6Z"
                fill="#A6A29F"
              />
            </svg>
          </button>
        </div>

        {/* DIVIDER LINE */}
        <div
          className="flex h-[0.0625rem] w-full justify-between items-center self-stretch bg-[#E4E2DF]"
          data-node-id="mytask:card-divider"
        />

        {/* BOTTOM PART: blue line + calendar icon + date */}
        <div
          className="flex h-8 items-center gap-3 self-stretch w-full"
          data-node-id="mytask:card-bottom-row"
        >
          {/* Left colored line */}
          <div className="w-[2px] h-8 rounded-full bg-status-info" />

          {/* Calendar icon + date */}
          <div className="flex items-center gap-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="23"
              viewBox="0 0 24 23"
              className="w-6 h-[1.43481rem] flex-shrink-0"
            >
              {/* your full calendar path data */}
              <path
                d="M16.75 3.40488V1.9127C16.75 1.52053 16.41 1.19531 16 1.19531C15.59 1.19531 15.25 1.52053 15.25 1.9127V3.34749H8.74999V1.9127C8.74999 1.52053 8.40999 1.19531 7.99999 1.19531C7.58999 1.19531 7.24999 1.52053 7.24999 1.9127V3.40488C4.54999 3.64401 3.23999 5.18401 3.03999 7.4701C3.01999 7.74749 3.25999 7.97705 3.53999 7.97705H20.46C20.75 7.97705 20.99 7.73792 20.96 7.4701C20.76 5.18401 19.45 3.64401 16.75 3.40488Z"
                fill="#A6A29F"
              />
              <path
                d="M20 9.41211H4C3.45 9.41211 3 9.84254 3 10.3686V16.2608C3 19.1304 4.5 21.0434 8 21.0434H16C19.5 21.0434 21 19.1304 21 16.2608V10.3686C21 9.84254 20.55 9.41211 20 9.41211Z"
                fill="#A6A29F"
              />
              {/* (You can keep the rest of the paths here as you had them) */}
            </svg>

            <span
              className="font-frutiger text-[0.75rem] leading-[1rem] font-[400] text-[#303231]"
              data-node-id="mytask:card-date"
            >
              {task.date}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyTask;
