'use client';

import React from 'react';
import Grid from '@mui/material/Grid';
import InternalAnnouncements from './InternalAnnouncements';
import EmployeeSpotlight from './EmployeeSpotlight';

export default function DashBoard() {
  return (
    <div>
      DashBoard
      <Grid container spacing={1} rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
        <Grid size={6}>
          <EmployeeSpotlight />
        </Grid>
        <Grid size={6}>
          <InternalAnnouncements />
        </Grid>
      </Grid>
    </div>
  );
}
