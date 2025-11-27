'use client';

import React from 'react';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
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
      DashBoard
      <Grid container spacing={1} rowSpacing={3} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
        <Grid container size={12}>
          <Grid size="grow">
            <GreetingComponent
              avatarSrc={avatar.src} // example avatar
              title={<>Good morning Ahmad 👋</>}
              subtitle={
                <>
                  Welcome Back, You have <span className="font-bold">24 tasks</span> waiting for you
                  today
                </>
              }
            />
          </Grid>
          <Grid size="grow">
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
          </Grid>
          <Grid size={3}>Weather</Grid>
        </Grid>
        <Grid size={7}>
          <Stack spacing={3}>
            <MyTask />
            <FlightToolsRow />
          </Stack>
        </Grid>
        <Grid size={5}>
          <InternalAnnouncements />
        </Grid>
        <Grid size={6}>
          <EmployeeSpotlight />
        </Grid>
        <Grid size={6}>
          <NewsSection />
        </Grid>
      </Grid>
    </div>
  );
}
