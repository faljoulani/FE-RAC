'use client';

import React from 'react';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import InternalAnnouncements from './InternalAnnouncements';
import EmployeeSpotlight from './EmployeeSpotlight';
import QuickActions from './QuickActions/QuickActions';
import GreetingComponent from '../../Molecules/GreetingComponent';
import MyTask from './MyTasks';
import NewsSection from '../NewsSection';

export default function DashBoard() {
  return (
    <div>
      DashBoard
      <Grid container spacing={1} rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
        <Grid container size={12}>
          <Grid size="grow">
            <GreetingComponent />
          </Grid>
          <Grid size="grow">
            <QuickActions />
          </Grid>
          <Grid size={3}>Weather</Grid>
        </Grid>
        <Grid size={7}>
          <Stack spacing={2}>
            <MyTask />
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
