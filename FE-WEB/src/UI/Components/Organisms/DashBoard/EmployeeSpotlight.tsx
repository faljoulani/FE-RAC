'use client';

import React, { useEffect, useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export default function EmployeeSpotlight() {
  const prevRef = useRef<HTMLDivElement | null>(null);
  const nextRef = useRef<HTMLDivElement | null>(null);
  const paginationRef = useRef<HTMLDivElement | null>(null);

  const slides: string[] = ['Slide 1', 'Slide 2', 'Slide 3', 'Slide 4', 'Slide 5'];

  const [isClient, setIsClient] = useState<boolean>(false);
  useEffect(() => setIsClient(true), []);
  if (!isClient) return null;

  return (
    <div className="employee-spotlight-slider w-full p-4 pb-[2.375rem] bg-white border">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 mb-[1.875rem] border-b border-[#e6e7f2]">
        <h2 className="text-[#164772] text-[1.25rem] font-bold leading-[28px]">
          Employee Spotlight
        </h2>
        <a className="text-[#1f619b] text-[1rem] font-normal leading-[1.5rem]">View All</a>
      </div>

      {/* Slider Wrapper */}
      <div className="relative overflow-hidden">
        {/* Navigation */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-between flex-row gap-3 w-full z-[1000]">
          <div
            ref={prevRef}
            className="h-12 w-12 text-[1.5rem] flex items-center justify-center border border-[#4b8cc7] rounded-[12.5rem] cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </div>
          <div
            ref={nextRef}
            className="h-12 w-12 text-[1.5rem] flex items-center justify-center border border-[#4b8cc7] rounded-[12.5rem] cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </div>
        </div>

        {/* Swiper */}
        <Swiper
          slidesPerView={3}
          centeredSlides={true}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          modules={[Navigation, Pagination]}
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
          className="static w-full h-[350px] rounded-none"
        >
          {slides.map((text: string, index: number) => (
            <SwiperSlide
              key={index}
              className="!h-[18.75rem] rounded-[4px] bg-white shadow-[0_4px_64px_rgba(0,0,0,0.13)]"
            >
              <div className="w-full h-full p-4 flex flex-col items-center justify-between">
                <img
                  src={'https://placehold.co/150x150'}
                  className="w-[150px] h-[150px] rounded-full"
                  alt="image"
                />
                <h3 className="text-[#303231] text-center text-[16px] font-bold leading-[24px]">
                  Abdullah Ahmad
                </h3>
                <h4 className="text-[#A6A29F] text-center text-[16px] font-normal leading-[24px]">
                  Successfully achieved UX Design Profession...
                </h4>
                <span className="text-[#1F619B] text-[12px] font-normal leading-[16px]">
                  CX Team
                </span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Pagination */}
        <div
          ref={paginationRef}
          className="swiper-pagination absolute bottom-0 !left-1/2 !w-auto -translate-x-1/2 !translate-y-[-50%] flex items-center justify-between gap-3"
        ></div>
      </div>

      {/* Swiper Slide Scaling + Pagination (GLOBAL OVERRIDES) */}
      <style jsx global>{`
        .employee-spotlight-slider .swiper-slide {
          transition: transform 0.4s ease;
          transform: scale(0.7);
        }
        .employee-spotlight-slider .swiper-slide-active {
          transform: scale(1);
        }
        .employee-spotlight-slider .swiper-slide-next,
        .employee-spotlight-slider .swiper-slide-prev {
          transform: scale(0.85);
        }
        .employee-spotlight-slider .swiper-pagination-bullet {
          background-color: #b0a0c8;
          width: 0.625rem;
          height: 0.625rem;
          border-radius: 200px;
          opacity: 1;
          margin: 0 !important;
          transition: 0.3s ease;
        }
        .employee-spotlight-slider .swiper-pagination-bullet-active {
          background-color: #502c84;
          width: 4.375rem;
          height: 0.625rem;
        }
      `}</style>
    </div>
  );
}
