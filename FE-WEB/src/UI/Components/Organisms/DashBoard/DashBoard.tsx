'use client';

import React from 'react';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import InternalAnnouncements from './InternalAnnouncements';
import EmployeeSpotlight from './EmployeeSpotlight';

export default function DashBoard() {
  return (
    <div>
      DashBoard
      <Grid container spacing={1} rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
        <Grid container size={12}>
          <Grid size="grow">Good morning Ahmad 👋</Grid>
          <Grid size="grow">Quick Actions</Grid>
          <Grid size={3}>Weather</Grid>
        </Grid>
        <Grid size={7}>
          <Stack spacing={2}>
            <div>My Tasks (24)</div>
            <div>Small Cards</div>
          </Stack>
        </Grid>
        <Grid size={5}>
          <InternalAnnouncements />
        </Grid>
        <Grid size={6}>
          <EmployeeSpotlight />
        </Grid>
        <Grid size={6}>News</Grid>
      </Grid>
    </div>
  );
}
