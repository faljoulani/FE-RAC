import React from 'react';

interface NewsCard {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
}

interface NewsSectionProps {
  cards?: NewsCard[];
  onViewAll?: () => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({
  cards = [
    {
      id: '1',
      title: 'Company All-Hands Meeting',
      description: `Don't miss our upcoming all-hands meeting this Saturday at 10 AM! We'll be discussing key updates, celebrating our achievements, and sharing exciting plans for the next quarter. Your input is valuable, so come ready to engage and contribute!`,
      image: 'https://www.figma.com/api/mcp/asset/3c456188-f673-4d4a-b765-c92f27754935',
      date: 'Oct,18, 2025',
    },
    {
      id: '2',
      title: 'Team Daily- Standup',
      description: `Join our quick daily sync to set priorities, track progress, and clear any hurdles. Let's work together for a successful day, Join our quick daily sync to set priorities, track progress, and clear any hurdles. Let's work together for a successful day!Join our quick daily sync to set priorities, track progress, and clear any hurdles. Let's `,
      image: 'https://www.figma.com/api/mcp/asset/fd0efca1-fc53-4a13-927d-b3932741db57',
      date: 'Oct,18, 2025',
    },
  ],
  onViewAll,
}) => {
  return (
    <div
      className="bg-white overflow-clip relative rounded-[4px] w-full h-full"
      data-node-id="2211:61974"
    >
      {/* Header Section */}
      {/* Header Section */}
      <div className="w-full" data-node-id="2211:61975">
        {/* Header content */}
        <div className="flex items-center justify-between px-6 py-4 ">
          <div className="flex gap-4 items-center">
            <div className="flex gap-2 items-center">
              <h2
                className="font-frutiger font-bold text-[20px] leading-[28px] text-[var(--Colors-Ocean-700,#164772)] whitespace-nowrap"
                data-node-id="2211:61978"
              >
                News
              </h2>
            </div>
          </div>

          <button
            onClick={onViewAll}
            className="flex gap-2 items-center justify-center p-0 relative shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
            data-name="Button"
            data-node-id="3651:2977"
          >
            <span
              className="font-frutiger font-normal text-[16px] leading-[24px] text-[var(--Colors-Text-Action-Secondary-Default,#1f619b)] whitespace-nowrap"
              data-node-id="I3651:2977;897:3220"
            >
              View All
            </span>
            <svg
              className="w-6 h-6 text-ocean-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              data-name="vuesax/linear/arrow-right"
              data-node-id="I3651:2977;897:3221"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Separate border line with horizontal spacing */}
        <div className="mx-6 border-b border-grayScale-200" />
      </div>

      {/* News Cards Container */}
      <div
        className="flex flex-col gap-4 items-start relative w-full px-6 py-6"
        data-node-id="2211:61983"
      >
        <div className="flex flex-col gap-4 w-full" data-node-id="2211:61984">
          <div className="flex gap-4 w-full" data-node-id="2211:61985">
            {cards.map((card) => (
              <NewsCard key={card.id} card={card} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

interface NewsCardProps {
  card: NewsCard;
}

const NewsCard: React.FC<NewsCardProps> = ({ card }) => {
  return (
    <div
      className="bg-[var(--Colors-Greyscale-0,#ffffff)] border border-[var(--Colors-Greyscale-300,#cdc9c5)] border-solid box-border flex flex-col gap-3 rounded-[4px] w-full max-w-[346px] overflow-hidden"
      data-node-id="2211:61986"
    >
      {/* Card Image Section */}
      <div
        className="relative w-full h-[148px] rounded-t-[4px] overflow-hidden"
        data-node-id="2211:61988"
      >
        <img
          alt={card.title}
          className="absolute inset-0 w-full h-full object-cover"
          src={card.image}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(71,52,98,0.27)] via-transparent to-[rgba(13,21,79,0.436)] rounded-t-[4px]" />
      </div>

      {/* Content Section */}
      <div className="flex flex-col gap-3 flex-1 px-3 pt-0" data-node-id="2211:61991">
        <div className="flex flex-col gap-2" data-node-id="2211:61992">
          <h3
            className="font-frutiger font-bold text-[18px] leading-[28px] text-[var(--Colors-Greyscale-900,#303231)] break-words"
            data-node-id="2211:61993"
          >
            {card.title}
          </h3>
          <p
            className="font-frutiger font-normal text-[12px] leading-[16px] text-[var(--Colors-Greyscale-500,#83817f)] break-words line-clamp-4"
            data-node-id="2211:61994"
          >
            {card.description}
          </p>
        </div>
      </div>

      {/* Footer Section */}
      <div className="flex items-center justify-between px-3 py-3" data-node-id="2211:61995">
        <div className="flex gap-3 items-center" data-node-id="2211:61996">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
          >
            <path
              d="M15.3542 3.12114V1.75331C15.3542 1.39382 15.0425 1.0957 14.6667 1.0957C14.2909 1.0957 13.9792 1.39382 13.9792 1.75331V3.06853H8.02088V1.75331C8.02088 1.39382 7.70921 1.0957 7.33338 1.0957C6.95755 1.0957 6.64588 1.39382 6.64588 1.75331V3.12114C4.17088 3.34034 2.97005 4.75201 2.78671 6.84759C2.76838 7.10186 2.98838 7.3123 3.24505 7.3123H18.755C19.0209 7.3123 19.2409 7.09309 19.2134 6.84759C19.03 4.75201 17.8292 3.34034 15.3542 3.12114Z"
              fill="#A6A29F"
            />
            <path
              d="M18.3333 8.62793H3.66667C3.1625 8.62793 2.75 9.02249 2.75 9.50474V14.9059C2.75 17.5363 4.125 19.29 7.33333 19.29H14.6667C17.875 19.29 19.25 17.5363 19.25 14.9059V9.50474C19.25 9.02249 18.8375 8.62793 18.3333 8.62793ZM8.4425 15.9668C8.39667 16.0019 8.35083 16.0458 8.305 16.0721C8.25 16.1071 8.195 16.1334 8.14 16.151C8.085 16.1773 8.03 16.1948 7.975 16.2036C7.91083 16.2123 7.85583 16.2211 7.79167 16.2211C7.6725 16.2211 7.55333 16.1948 7.44333 16.151C7.32417 16.1071 7.2325 16.0458 7.14083 15.9668C6.97583 15.8002 6.875 15.5723 6.875 15.3443C6.875 15.1163 6.97583 14.8884 7.14083 14.7218C7.2325 14.6429 7.32417 14.5815 7.44333 14.5376C7.60833 14.4675 7.79167 14.45 7.975 14.485C8.03 14.4938 8.085 14.5113 8.14 14.5376C8.195 14.5552 8.25 14.5815 8.305 14.6166C8.35083 14.6516 8.39667 14.6867 8.4425 14.7218C8.6075 14.8884 8.70833 15.1163 8.70833 15.3443C8.70833 15.5723 8.6075 15.8002 8.4425 15.9668ZM8.4425 12.898C8.26833 13.0558 8.03 13.1523 7.79167 13.1523C7.55333 13.1523 7.315 13.0558 7.14083 12.898C6.97583 12.7314 6.875 12.5034 6.875 12.2755C6.875 12.0475 6.97583 11.8195 7.14083 11.6529C7.3975 11.4074 7.80083 11.3285 8.14 11.4688C8.25917 11.5126 8.36 11.574 8.4425 11.6529C8.6075 11.8195 8.70833 12.0475 8.70833 12.2755C8.70833 12.5034 8.6075 12.7314 8.4425 12.898ZM11.6508 15.9668C11.4767 16.1247 11.2383 16.2211 11 16.2211C10.7617 16.2211 10.5233 16.1247 10.3492 15.9668C10.1842 15.8002 10.0833 15.5723 10.0833 15.3443C10.0833 15.1163 10.1842 14.8884 10.3492 14.7218C10.6883 14.3974 11.3117 14.3974 11.6508 14.7218C11.8158 14.8884 11.9167 15.1163 11.9167 15.3443C11.9167 15.5723 11.8158 15.8002 11.6508 15.9668ZM11.6508 12.898C11.605 12.9331 11.5592 12.9681 11.5133 13.0032C11.4583 13.0383 11.4033 13.0646 11.3483 13.0821C11.2933 13.1084 11.2383 13.126 11.1833 13.1347C11.1192 13.1435 11.0642 13.1523 11 13.1523C10.7617 13.1523 10.5233 13.0558 10.3492 12.898C10.1842 12.7314 10.0833 12.5034 10.0833 12.2755C10.0833 12.0475 10.1842 11.8195 10.3492 11.6529C10.4317 11.574 10.5325 11.5126 10.6517 11.4688C10.9908 11.3285 11.3942 11.4074 11.6508 11.6529C11.8158 11.8195 11.9167 12.0475 11.9167 12.2755C11.9167 12.5034 11.8158 12.7314 11.6508 12.898ZM14.8592 15.9668C14.685 16.1247 14.4467 16.2211 14.2083 16.2211C13.97 16.2211 13.7317 16.1247 13.5575 15.9668C13.3925 15.8002 13.2917 15.5723 13.2917 15.3443C13.2917 15.1163 13.3925 14.8884 13.5575 14.7218C13.8967 14.3974 14.52 14.3974 14.8592 14.7218C15.0242 14.8884 15.125 15.1163 15.125 15.3443C15.125 15.5723 15.0242 15.8002 14.8592 15.9668ZM14.8592 12.898C14.8133 12.9331 14.7675 12.9681 14.7217 13.0032C14.6667 13.0383 14.6117 13.0646 14.5567 13.0821C14.5017 13.1084 14.4467 13.126 14.3917 13.1347C14.3275 13.1435 14.2633 13.1523 14.2083 13.1523C13.97 13.1523 13.7317 13.0558 13.5575 12.898C13.3925 12.7314 13.2917 12.5034 13.2917 12.2755C13.2917 12.0475 13.3925 11.8195 13.5575 11.6529C13.6492 11.574 13.7408 11.5126 13.86 11.4688C14.025 11.3987 14.2083 11.3811 14.3917 11.4162C14.4467 11.425 14.5017 11.4425 14.5567 11.4688C14.6117 11.4863 14.6667 11.5126 14.7217 11.5477C14.7675 11.5828 14.8133 11.6179 14.8592 11.6529C15.0242 11.8195 15.125 12.0475 15.125 12.2755C15.125 12.5034 15.0242 12.7314 14.8592 12.898Z"
              fill="#A6A29F"
            />
          </svg>
          <span
            className="font-frutiger font-normal text-[12px] leading-[16px] text-[var(--Colors-Text-Primary,#303231)]"
            data-node-id="2211:61998"
          >
            {card.date}
          </span>
        </div>
        <button
          className="flex items-center justify-center w-6 h-6 hover:opacity-80 transition-opacity cursor-pointer"
          aria-label="Expand news item"
          data-node-id="2211:61999"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="6"
            height="10"
            viewBox="0 0 6 10"
            fill="none"
          >
            <path
              d="M0.690531 10C0.515011 10 0.339492 9.93912 0.200924 9.80865C-0.0669746 9.55643 -0.0669746 9.13894 0.200924 8.88671L4.33025 4.99891L0.200924 1.11111C-0.0669746 0.858883 -0.0669746 0.4414 0.200924 0.189172C0.468822 -0.0630572 0.91224 -0.0630572 1.18014 0.189172L5.79908 4.53794C6.06697 4.79017 6.06697 5.20765 5.79908 5.45988L1.18014 9.80865C1.04157 9.93912 0.866051 10 0.690531 10Z"
              fill="#2574BB"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default NewsSection;
