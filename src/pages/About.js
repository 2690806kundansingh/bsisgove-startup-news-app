import { 
  Typography, 
  Container, 
  Box, 
  Paper,
  Grid,
  Divider,
  Button,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { KeyboardArrowDown } from '@mui/icons-material';
import { useState, useRef } from 'react';

const SectionPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(6),
  margin: `${theme.spacing(4)} 0`,
  minHeight: '80vh',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(4),
    minHeight: 'auto',
    margin: `${theme.spacing(3)} 0`,
  },
}));

const About = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [visibleSection, setVisibleSection] = useState(0);
  const sectionRefs = [
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null)
  ];

  const scrollToSection = (index) => {
    setVisibleSection(index);
    sectionRefs[index].current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };

  const sections = [
    {
      title: "Our Mission",
      content: (
        <>
          <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
            Empowering the Startup Ecosystem
          </Typography>
          <Typography variant="h5" paragraph>
            BSISGOV is dedicated to being the most comprehensive platform for startup news, 
            funding announcements, and innovation trends.
          </Typography>
          <Typography paragraph>
            We bridge the gap between entrepreneurs, investors, and tech enthusiasts by providing 
            accurate, timely, and actionable information. Our platform serves as the central hub 
            for startup intelligence, helping stakeholders make informed decisions.
          </Typography>
          <Grid container spacing={4} sx={{ mt: 2 }}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" color="primary" gutterBottom>
                For Entrepreneurs
              </Typography>
              <Typography>
                Access funding opportunities, market trends, and success stories to grow your startup.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" color="primary" gutterBottom>
                For Investors
              </Typography>
              <Typography>
                Discover promising startups, track industry movements, and identify emerging markets.
              </Typography>
            </Grid>
          </Grid>
        </>
      )
    },
    {
      title: "Our Story",
      content: (
        <>
          <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
            From Newsletter to Global Platform
          </Typography>
          <Typography paragraph>
            Founded in 2023 by a team of serial entrepreneurs and tech journalists, BSISGOV began 
            as a small newsletter distributed to 500 subscribers.
          </Typography>
          <Typography paragraph>
            Today, we serve over 1 million monthly readers across 50+ countries, with content 
            available in 5 languages. Our growth reflects the increasing importance of reliable 
            startup intelligence in today's fast-moving digital economy.
          </Typography>
          <Box sx={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: 4, 
            mt: 4,
            justifyContent: 'center'
          }}>
            <TimelineItem year="2023" event="Founded as newsletter" />
            <TimelineItem year="2024" event="Launched web platform" />
            <TimelineItem year="2025" event="Reached 1M users" />
            <TimelineItem year="2026" event="Expanded to 5 languages" />
          </Box>
        </>
      )
    },
    {
      title: "Our Team",
      content: (
        <>
          <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
            The People Behind BSISGOV
          </Typography>
          <Typography paragraph>
            Our team combines decades of experience in journalism, venture capital, and 
            technology entrepreneurship.
          </Typography>
          <Grid container spacing={4} sx={{ mt: 2 }}>
            <TeamMember 
              name="Alex Johnson" 
              role="Founder & CEO" 
              bio="Former tech journalist with 10+ years covering Silicon Valley"
            />
            <TeamMember 
              name="Maria Chen" 
              role="CTO" 
              bio="Ex-Google engineer specializing in data visualization"
            />
            <TeamMember 
              name="James Wilson" 
              role="Editor-in-Chief" 
              bio="Previously led content at TechCrunch and VentureBeat"
            />
            <TeamMember 
              name="Sarah Kim" 
              role="Head of Research" 
              bio="PhD in Economics with focus on startup ecosystems"
            />
          </Grid>
        </>
      )
    },
    {
      title: "Our Impact",
      content: (
        <>
          <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
            Making a Difference
          </Typography>
          <Typography paragraph>
            BSISGOV has become an essential resource for the global startup community:
          </Typography>
          <Grid container spacing={4} sx={{ mt: 2 }}>
            <Grid item xs={12} md={6}>
              <ImpactMetric value="1M+" label="Monthly Readers" />
              <ImpactMetric value="500+" label="Daily Articles" />
            </Grid>
            <Grid item xs={12} md={6}>
              <ImpactMetric value="50+" label="Countries Covered" />
              <ImpactMetric value="20+" label="Industry Verticals" />
            </Grid>
          </Grid>
          <Typography paragraph sx={{ mt: 4 }}>
            Our reporting has been cited in major publications including The Wall Street Journal, 
            Bloomberg, and TechCrunch. We've helped connect thousands of startups with investors 
            and facilitated numerous successful funding rounds.
          </Typography>
        </>
      )
    },
    {
      title: "Join Us",
      content: (
        <>
          <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
            Be Part of Our Journey
          </Typography>
          <Typography paragraph>
            Whether you're looking to contribute content, partner with us, or join our team, 
            we're always excited to connect with passionate individuals.
          </Typography>
          <Grid container spacing={4} sx={{ mt: 4 }}>
            <Grid item xs={12} md={6}>
              <Typography variant="h5" gutterBottom>
                Career Opportunities
              </Typography>
              <Typography paragraph>
                We're hiring across engineering, editorial, and business development roles.
              </Typography>
              <Button variant="contained" size="large">
                View Open Positions
              </Button>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h5" gutterBottom>
                Partnership Inquiries
              </Typography>
              <Typography paragraph>
                Interested in collaborating? Reach out to our partnerships team.
              </Typography>
              <Button variant="outlined" size="large">
                Contact Us
              </Button>
            </Grid>
          </Grid>
        </>
      )
    }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Navigation Dots */}
      {!isMobile && (
        <Box sx={{ 
          position: 'fixed', 
          right: theme.spacing(4),
          top: '50%', 
          transform: 'translateY(-50%)',
          zIndex: 1000
        }}>
          {sections.map((_, index) => (
            <Box 
              key={index}
              onClick={() => scrollToSection(index)}
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                bgcolor: visibleSection === index ? 'primary.main' : 'grey.400',
                mb: 2,
                cursor: 'pointer',
                transition: 'background-color 0.3s',
                '&:hover': {
                  bgcolor: 'primary.light'
                }
              }}
            />
          ))}
        </Box>
      )}

      {/* Sections */}
      {sections.map((section, index) => (
        <SectionPaper 
          key={index}
          ref={sectionRefs[index]}
          elevation={3}
          sx={{
            backgroundColor: index % 2 === 0 ? 'background.paper' : 'grey.50'
          }}
        >
          {section.content}
          
          {index < sections.length - 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Button 
                endIcon={<KeyboardArrowDown />}
                onClick={() => scrollToSection(index + 1)}
                sx={{ mt: 4 }}
              >
                Continue Reading
              </Button>
            </Box>
          )}
        </SectionPaper>
      ))}
    </Container>
  );
};

// Helper Components
const TimelineItem = ({ year, event }) => (
  <Box sx={{ textAlign: 'center', minWidth: 150 }}>
    <Typography variant="h4" color="primary" gutterBottom>
      {year}
    </Typography>
    <Typography variant="body1">{event}</Typography>
  </Box>
);

const TeamMember = ({ name, role, bio }) => (
  <Grid item xs={12} sm={6} md={3}>
    <Box sx={{ p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
      <Typography variant="h6" gutterBottom>{name}</Typography>
      <Typography color="primary" gutterBottom>{role}</Typography>
      <Typography variant="body2">{bio}</Typography>
    </Box>
  </Grid>
);

const ImpactMetric = ({ value, label }) => (
  <Box sx={{ mb: 3 }}>
    <Typography variant="h2" color="primary" gutterBottom>
      {value}
    </Typography>
    <Typography variant="h6">{label}</Typography>
  </Box>
);

export default About;