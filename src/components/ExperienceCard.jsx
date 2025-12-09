import React from 'react';
import { Card, CardContent, Typography, Chip, Box } from '@mui/material';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';

const experiences = [
  {
    title: 'Freelance Graphic Designer',
    company: 'Self-Employed',
    period: '2023 - Present',
    description: 'Logo design, branding, and visual identity creation for various clients.',
    skills: ['Branding', 'Logo Design', 'Visual Identity'],
  },
  {
    title: 'Video Editor',
    company: 'Freelance',
    period: '2022 - Present',
    description: 'Content creation and post-production for social media and promotional videos.',
    skills: ['Video Editing', 'Motion Graphics', 'Color Grading'],
  },
  {
    title: 'Web Designer',
    company: 'Freelance',
    period: '2023 - Present',
    description: 'UI/UX design and responsive web layouts for modern web applications.',
    skills: ['UI/UX', 'Web Design', 'Figma'],
  },
];

const ExperienceCard = () => {
  return (
    <div className="col-span-1 md:col-span-12 mt-4">
      <Card
        sx={{
          backgroundColor: '#111111',
          borderRadius: '24px',
          padding: { xs: 3, md: 4 },
          color: 'white',
        }}
      >
        <CardContent>
          <Box display="flex" alignItems="center" gap={1} mb={3}>
            <WorkOutlineIcon sx={{ color: '#ffac25' }} />
            <Typography
              variant="overline"
              sx={{
                color: '#ffac25',
                fontWeight: 700,
                letterSpacing: '0.1em',
              }}
            >
              Experience
            </Typography>
          </Box>

          <Box display="flex" flexDirection="column" gap={3}>
            {experiences.map((exp, index) => (
              <Box
                key={index}
                sx={{
                  borderLeft: '2px solid #ffac25',
                  paddingLeft: 3,
                  '&:hover': {
                    borderLeftWidth: '4px',
                    transition: 'all 0.3s ease',
                  },
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    mb: 0.5,
                  }}
                >
                  {exp.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: 'rgba(255,255,255,0.6)', mb: 1 }}
                >
                  {exp.company} • {exp.period}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: 'rgba(255,255,255,0.8)', mb: 2 }}
                >
                  {exp.description}
                </Typography>
                <Box display="flex" flexWrap="wrap" gap={1}>
                  {exp.skills.map((skill, skillIndex) => (
                    <Chip
                      key={skillIndex}
                      label={skill}
                      size="small"
                      sx={{
                        backgroundColor: 'rgba(255,172,37,0.15)',
                        color: '#ffac25',
                        fontWeight: 600,
                        fontSize: '0.75rem',
                        '&:hover': {
                          backgroundColor: 'rgba(255,172,37,0.25)',
                        },
                      }}
                    />
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>
    </div>
  );
};

export default ExperienceCard;
