'use client';

import React, { useEffect, useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export default function InternalAnnouncements() {
  const prevRef = useRef<HTMLDivElement | null>(null);
  const nextRef = useRef<HTMLDivElement | null>(null);
  const paginationRef = useRef<HTMLDivElement | null>(null);

  const slides: string[] = ['Slide 1', 'Slide 2', 'Slide 3', 'Slide 4', 'Slide 5'];

  const [isClient, setIsClient] = useState<boolean>(false);
  useEffect(() => setIsClient(true), []);
  if (!isClient) return null;

  return (
    <div className="internal-announcement-slider">
      <div className="w-full p-[1.5rem] bg-white max-sm:bg-transparent">
        {/* Header */}
        <div className="flex items-center justify-between pb-[1rem] mb-[1.875rem] border-b border-[#e6e7f2] max-sm:mb-0">
          <h2 className="text-[#164772] text-[1.25rem] font-bold leading-[28px]">
            Internal Announcements
          </h2>
          <a className="text-[#1f619b] text-[1rem] font-normal leading-[1.5rem]">View All</a>
        </div>

        {/* Slider */}
        <div className="relative mx-auto">
          {/* Navigation */}
          <div className="absolute bottom-0 right-0 flex items-center justify-center gap-[0.75rem] z-10 max-sm:hidden">
            <div
              ref={prevRef}
              className="h-[3rem] w-[3rem] text-[1.5rem] flex items-center justify-center border border-[#4b8cc7] rounded-[12.5rem] cursor-pointer"
            >
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth={2} fill="none" />
              </svg>
            </div>
            <div
              ref={nextRef}
              className="h-[3rem] w-[3rem] text-[1.5rem] flex items-center justify-center border border-[#4b8cc7] rounded-[12.5rem] cursor-pointer"
            >
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth={2} fill="none" />
              </svg>
            </div>
          </div>

          {/* Swiper */}
          <Swiper
            direction="horizontal"
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            pagination={{
              el: paginationRef.current,
              clickable: true,
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
              swiper.params.pagination.el = paginationRef.current;
            }}
            className="static w-[500px] h-[500px] rounded-none max-sm:!m-0 max-sm:w-[22rem] max-sm:h-auto"
          >
            {slides.map((text: string, index: number) => (
              <SwiperSlide
                key={index}
                className="bg-white h-[18.75rem] flex items-center justify-center text-white text-[1.25rem] font-bold"
              >
                <div className="flex flex-col h-full w-full gap-[16px]">
                  <div
                    className="swiper-slide-img relative flex items-end h-[230px] p-[20px]"
                    style={{ backgroundImage: "url('https://placehold.co/530x230')" }}
                  >
                    <div className="flex flex-col items-start gap-[16px] w-[90%]">
                      <span className="text-white text-[12px] font-normal leading-[16px]">
                        Tue March 18, 2025
                      </span>
                      <h4 className="text-white text-[18px] font-bold leading-[16px]">
                        New Employee App – Trial Version
                      </h4>
                      <button className="bg-[#2574bb] text-[#edf4fb] text-[14px] font-bold leading-[24px] flex min-w-[96px] py-[8px] px-[16px] items-center justify-center gap-[8px]">
                        Download Now
                      </button>
                    </div>
                  </div>
                  <div className="max-sm:hidden">
                    <p
                      className="text-[#404042] text-[16px] font-normal leading-[24px] overflow-hidden"
                      style={{
                        display: '-webkit-box',
                        WebkitLineClamp: 10,
                        WebkitBoxOrient: 'vertical',
                      }}
                    >
                      Dear colleagues,Greetings to all of you. Our booth, we showcased our solutions
                      and engaged with attendees to explore innovative approaches to enhancin
                      customer ndees to exploexperience participatio Our booth, we showcased our
                      solutions and engaged with attendees to explore innovative approaches to
                      enhancin customer ndees to exploexperience ... Read More
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Pagination */}
          <div
            ref={paginationRef}
            className="swiper-pagination !w-auto !left-0 !bottom-0 !top-[unset] !right-[unset] flex items-center justify-between gap-[0.75rem] !transform-none max-sm:hidden"
          ></div>
        </div>
      </div>

      {/* Global pagination styling */}
      <style jsx global>{`
        .internal-announcement-slider .swiper-pagination-bullet {
          background-color: #a6a29f;
          width: 0.375rem;
          height: 0.375rem;
          border-radius: 50%;
          opacity: 1;
          margin: 0 !important;
          transition: 0.3s ease;
        }

        .internal-announcement-slider .swiper-pagination-bullet-active {
          position: relative;
          background-color: #1f619b;
          width: 1rem;
          height: 1rem;
        }

        .internal-announcement-slider .swiper-pagination-bullet-active::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 0.6rem;
          height: 0.6rem;
          border-radius: 50%;
          border: 3px solid #ffffff;
        }

        .internal-announcement-slider .swiper-slide-img::before {
          content: '';
          position: absolute;
          width: 0;
          height: 0;
          right: 0;
          bottom: 0;
          border-top: 50px solid transparent;
          border-right: 50px solid #ffffff;
        }
      `}</style>
    </div>
  );
}
