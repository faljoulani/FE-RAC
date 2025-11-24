'use client';

import React, { useEffect, useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import InternalAnnouncementSlider from './InternalAnnouncements.styles';

export default function InternalAnnouncements() {
  const prevRef = useRef<HTMLDivElement | null>(null);
  const nextRef = useRef<HTMLDivElement | null>(null);
  const paginationRef = useRef<HTMLDivElement | null>(null);

  const slides = ['Slide 1', 'Slide 2', 'Slide 3', 'Slide 4', 'Slide 5'];

  const [isClient, setIsClient] = useState(false);
  useEffect(() => setIsClient(true), []);
  if (!isClient) return null;

  return (
    <InternalAnnouncementSlider>
      <div className="internal-announcement-slider">
        <div className="slider-header">
          <h2 className="slider-title">Internal Announcements</h2>
          <a className="slider-view-all">View All</a>
        </div>
        <div className="slider-wrapper">
          {/* Navigation */}
          <div className="swiper-navigation">
            <div ref={prevRef} className="arrow">
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
            </div>
            <div ref={nextRef} className="arrow">
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
            </div>
          </div>

          {/* Swiper */}
          <Swiper
            direction="vertical"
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
          >
            {slides.map((text, index) => (
              <SwiperSlide key={index}>
                <div>{text}</div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Pagination */}
          <div ref={paginationRef} className="swiper-pagination"></div>
        </div>
      </div>
    </InternalAnnouncementSlider>
  );
}
