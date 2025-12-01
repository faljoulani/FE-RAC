'use client';

import React from 'react';
import InternalAnnouncements from './InternalAnnouncements';
import EmployeeSpotlight from './EmployeeSpotlight';
import QuickActions from './QuickActions/QuickActions';
import { QuickActionItem } from './QuickActions/QuickActionItem';
import MyTask from './MyTasks';
import FlightToolsRow from './Flights';
import NewsSection from '../NewsSection';
import avatar from '../../../../assets/imgs/Avatar.png';
import icon from '../../../../assets/imgs/clipboard-tick.svg';
import GreetingComponent from './GreetingComponent';

export default function DashBoard() {
  return (
    <div>
      <section className="flex flex-col gap-6 mb-6 lg:flex-row">
        {/* Greeting */}
        <div className="w-full lg:flex-[1.4]">
          <GreetingComponent
            avatarSrc={avatar.src}
            title={<>Good morning Ahmad 👋</>}
            subtitle={
              <>
                Welcome Back, You have <span className="font-bold">24 tasks</span> waiting for you
                today
              </>
            }
          />
        </div>

        {/* Quick Actions */}
        <div className="w-full order-3 lg:order-2 lg:flex-[1.8]">
          <QuickActions headerLeft="Quick actions" headerActionLabel="View all">
            <QuickActionItem
              label="New request"
              icon={<img src={icon?.src} alt="" className="w-full h-full" />}
            />
            <QuickActionItem
              label="Upload file"
              icon={<img src={icon?.src} alt="" className="w-full h-full" />}
            />
            <QuickActionItem
              label="Create task"
              icon={<img src={icon?.src} alt="" className="w-full h-full" />}
            />
            <QuickActionItem
              label="View reports"
              icon={<img src={icon?.src} alt="" className="w-full h-full" />}
            />
          </QuickActions>
        </div>

        {/* Weather – keeps its own reserved space on desktop */}
        <div
          className="
            w-full order-2
            lg:order-3
            lg:flex-none lg:w-[18rem] lg:shrink-0
          "
        >
          {/* Replace with your real Weather component */}
          Weather
        </div>
      </section>
      <section className="flex flex-col gap-6 mb-6 lg:flex-row">
        <div className="w-full flex-none md:basis-7/12 md:w-7/12">
          <MyTask />
          <FlightToolsRow />
        </div>
        <div className="w-full flex-none md:basis-5/12 md:w-5/12">
          <InternalAnnouncements />
        </div>
      </section>
      <section className="flex flex-col gap-6 mb-6 lg:flex-row">
        <div className="w-full flex-none md:basis-1/2 md:w-1/2">
          {/* <EmployeeSpotlight /> */}
          {/* <NewsSection /> */}
        </div>
        <div className="w-full flex-none md:basis-1/2 md:w-1/2">
          <NewsSection />
        </div>
      </section>
    </div>
  );
}
