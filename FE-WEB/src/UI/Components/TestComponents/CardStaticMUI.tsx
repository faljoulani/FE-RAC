import * as React from 'react';
import { Card, CardMedia, CardContent, CardActions, Typography, Button, Box } from '@mui/material';

export function CardStaticMUI() {
  return (
    <Box
      component="section"
      aria-label="Promotional card section"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: (t) => (t.palette.mode === 'dark' ? '#0a0a0a' : '#f8fafc'),
        p: 3,
      }}
    >
      <Card
        aria-label="Promotional card"
        elevation={1}
        sx={{
          width: 360,
          borderRadius: 3,
          border: (t) => `1px solid ${t.palette.divider}`,
          overflow: 'hidden',
          transition: 'box-shadow .2s ease',
          ':hover': { boxShadow: 6 },
        }}
      >
        {/* Image (16:9) */}
        <CardMedia
          component="img"
          image="https://images.unsplash.com/photo-1549880338-65ddcdfd017b?q=80&w=1400&auto=format&fit=crop"
          alt="A calm, minimal workspace with a plant and a laptop"
          sx={{ aspectRatio: '16 / 9', objectFit: 'cover' }}
          loading="lazy"
        />

        {/* Body */}
        <CardContent sx={{ pb: 1.5 }}>
          <Typography variant="h6" component="h1" gutterBottom>
            Effortless Productivity
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Organize your day with a clean, distraction‑free setup. Get started in seconds and stay
            focused.
          </Typography>
        </CardContent>

        {/* Actions */}
        <CardActions sx={{ p: 2, pt: 1.5 }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 1.5,
              width: '100%',
            }}
          >
            <Button fullWidth variant="contained" size="medium" className="!rounded-xl">
              Get started
            </Button>

            <Button fullWidth variant="outlined" size="medium" className="!rounded-xl">
              Learn more
            </Button>
          </Box>
        </CardActions>
      </Card>
    </Box>
  );
}
