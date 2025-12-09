import React from 'react';
import { Chip, Typography } from '@mui/material';

const interests = ['Running', 'Weightlifting', 'Sprinting', 'Reading', 'Designing'];

const InterestsCard = () => {
  return (
    <div className="bg-white p-8 rounded-3xl border border-white shadow-sm">
      <Typography
        variant="overline"
        sx={{
          color: '#ffac25',
          fontWeight: 700,
          letterSpacing: '0.1em',
          display: 'block',
          marginBottom: 2,
        }}
      >
        Interests
      </Typography>
      <div className="flex flex-wrap gap-2">
        {interests.map((interest, index) => (
          <Chip
            key={index}
            label={interest}
            sx={{
              backgroundColor: '#f6efe5',
              color: '#1f2937',
              fontWeight: 700,
              fontSize: '0.875rem',
              padding: '8px 4px',
              borderRadius: '8px',
              '&:hover': {
                backgroundColor: '#ffac25',
                color: 'white',
              },
              transition: 'all 0.2s ease',
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default InterestsCard;
