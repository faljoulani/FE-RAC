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
      <section
        className="
    flex flex-col gap-6 mb-6  items-stretch
    lg:flex-row lg:flex-wrap lg:items-stretch
    overflow-x-hidden
  "
      >
        {/* Greeting */}
        <div className="w-full flex-none lg:flex-[1.8]">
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
        <div className="w-full flex-wrap lg:flex-[1.8] min-w-[260px]">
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

        {/* Weather */}
        <div
          className="w-full flex-none lg:flex-[1.2] min-w-[220px]
               h-[13.625rem]
               rounded shadow-sm overflow-hidden
               order-2 lg:order-3
             "
          style={{
            background:
              "linear-gradient(0deg, rgba(20, 3, 58, 0.75) 0%, rgba(20, 3, 58, 0.75) 100%), url('/path-to-image') lightgray 50% / cover no-repeat, #FFF",
          }}
        >
          Weather
        </div>
      </section>
      <section className="flex flex-col gap-6 mb-6 lg:flex-row">
        <div className="w-full lg:basis-7/12 lg:w-7/12">
          <MyTask />
          <FlightToolsRow />
        </div>
        <div className="w-full lg:basis-5/12 lg:w-5/12">
          <InternalAnnouncements />
        </div>
      </section>
      <section className="flex flex-col gap-6 mb-6 lg:flex-row">
        <div className="w-full lg:basis-1/2 lg:w-1/2 overflow-hidden">
          {/* <EmployeeSpotlight /> */}
          <NewsSection />
        </div>
        <div className="w-full lg:basis-1/2 lg:w-1/2">
          <NewsSection />
        </div>
      </section>
    </div>
  );
}
