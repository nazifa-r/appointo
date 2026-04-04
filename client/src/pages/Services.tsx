import React, { useEffect, useRef } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  Rating,
  alpha,
  Avatar,
  AppBar,
  Toolbar,
  IconButton,
} from '@mui/material';
import {
  AccessTime as AccessTimeIcon,
  Menu as MenuIcon,
} from '@mui/icons-material';
import { motion, Variants } from 'framer-motion';
import HoverGlow, { colors, radius } from '../components/HoverGlow';

// ========== PREMIUM CURSOR GLOW ==========
const CursorGlow = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <Box
      ref={glowRef}
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: 200,
        height: 200,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${alpha(colors.primary, 0.08)} 0%, transparent 70%)`,
        filter: 'blur(40px)',
        pointerEvents: 'none',
        zIndex: 9999,
        mixBlendMode: 'screen',
        transform: 'translate(-50%, -50%)',
        transition: 'transform 0.02s',
      }}
    />
  );
};

// ========== MOTION VARIANTS ==========
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

// ========== SERVICES DATA (30+ services) ==========
const services = [
  // Existing 6 (kept)
  {
    id: 1,
    title: 'Medical Consultation',
    category: 'Health',
    description: 'Professional medical consultation with certified doctors.',
    rating: 4.8,
    duration: '30 min',
    icon: '🏥',
  },
  {
    id: 2,
    title: 'Design Services',
    category: 'Creative',
    description: 'Graphic design and branding consultation.',
    rating: 4.9,
    duration: '60 min',
    icon: '🎨',
  },
  {
    id: 3,
    title: 'Fitness Training',
    category: 'Fitness',
    description: 'Personal training and fitness consultation.',
    rating: 4.7,
    duration: '45 min',
    icon: '💪',
  },
  {
    id: 4,
    title: 'Tutoring',
    category: 'Education',
    description: 'Academic tutoring and subject consultation.',
    rating: 4.6,
    duration: '60 min',
    icon: '📚',
  },
  {
    id: 5,
    title: 'IT Support',
    category: 'Technology',
    description: 'Technical consultation and IT troubleshooting.',
    rating: 4.5,
    duration: '45 min',
    icon: '💻',
  },
  {
    id: 6,
    title: 'Spa & Wellness',
    category: 'Wellness',
    description: 'Wellness consultation and spa treatments.',
    rating: 4.9,
    duration: '90 min',
    icon: '🧖',
  },

  // Additional 24+ services (total 30)
  {
    id: 7,
    title: 'Legal Consultation',
    category: 'Legal',
    description: 'Expert legal advice and consultation for personal or business matters.',
    rating: 4.8,
    duration: '60 min',
    icon: '⚖️',
  },
  {
    id: 8,
    title: 'Financial Planning',
    category: 'Finance',
    description: 'Comprehensive financial planning and investment advice.',
    rating: 4.7,
    duration: '90 min',
    icon: '💰',
  },
  {
    id: 9,
    title: 'Home Renovation',
    category: 'Home Services',
    description: 'Professional home renovation and remodeling consultation.',
    rating: 4.6,
    duration: '120 min',
    icon: '🏠',
  },
  {
    id: 10,
    title: 'Auto Repair',
    category: 'Automotive',
    description: 'Car maintenance and repair consultation.',
    rating: 4.5,
    duration: '60 min',
    icon: '🚗',
  },
  {
    id: 11,
    title: 'Beauty & Makeup',
    category: 'Beauty',
    description: 'Professional makeup and beauty consultation.',
    rating: 4.9,
    duration: '45 min',
    icon: '💄',
  },
  {
    id: 12,
    title: 'Photography',
    category: 'Creative',
    description: 'Professional photography and editing consultation.',
    rating: 4.8,
    duration: '90 min',
    icon: '📸',
  },
  {
    id: 13,
    title: 'Event Planning',
    category: 'Events',
    description: 'Full-service event planning and coordination.',
    rating: 4.7,
    duration: '120 min',
    icon: '🎉',
  },
  {
    id: 14,
    title: 'Real Estate',
    category: 'Real Estate',
    description: 'Property buying, selling, and rental consultation.',
    rating: 4.6,
    duration: '60 min',
    icon: '🏘️',
  },
  {
    id: 15,
    title: 'Digital Marketing',
    category: 'Marketing',
    description: 'SEO, social media, and online marketing strategy.',
    rating: 4.8,
    duration: '60 min',
    icon: '📈',
  },
  {
    id: 16,
    title: 'Content Writing',
    category: 'Writing',
    description: 'Professional content writing and editing services.',
    rating: 4.7,
    duration: '45 min',
    icon: '✍️',
  },
  {
    id: 17,
    title: 'Translation Services',
    category: 'Language',
    description: 'Document translation and interpretation.',
    rating: 4.5,
    duration: '60 min',
    icon: '🌐',
  },
  {
    id: 18,
    title: 'Music Lessons',
    category: 'Education',
    description: 'One-on-one music lessons (piano, guitar, vocals).',
    rating: 4.9,
    duration: '60 min',
    icon: '🎵',
  },
  {
    id: 19,
    title: 'Life Coaching',
    category: 'Coaching',
    description: 'Personal development and life coaching sessions.',
    rating: 4.8,
    duration: '60 min',
    icon: '🌟',
  },
  {
    id: 20,
    title: 'Career Counseling',
    category: 'Education',
    description: 'Career guidance and job search strategy.',
    rating: 4.6,
    duration: '45 min',
    icon: '💼',
  },
  {
    id: 21,
    title: 'Pet Grooming',
    category: 'Pets',
    description: 'Professional pet grooming and care consultation.',
    rating: 4.7,
    duration: '60 min',
    icon: '🐕',
  },
  {
    id: 22,
    title: 'Interior Design',
    category: 'Creative',
    description: 'Interior design and space planning consultation.',
    rating: 4.8,
    duration: '90 min',
    icon: '🛋️',
  },
  {
    id: 23,
    title: 'Catering Services',
    category: 'Food',
    description: 'Event catering and menu planning consultation.',
    rating: 4.6,
    duration: '60 min',
    icon: '🍽️',
  },
  {
    id: 24,
    title: 'Web Development',
    category: 'Technology',
    description: 'Custom website development and coding consultation.',
    rating: 4.7,
    duration: '90 min',
    icon: '🌐',
  },
  {
    id: 25,
    title: 'Mobile App Development',
    category: 'Technology',
    description: 'iOS and Android app development consultation.',
    rating: 4.8,
    duration: '90 min',
    icon: '📱',
  },
  {
    id: 26,
    title: 'Cybersecurity',
    category: 'Technology',
    description: 'Security assessment and risk management.',
    rating: 4.9,
    duration: '60 min',
    icon: '🔒',
  },
  {
    id: 27,
    title: 'Virtual Assistant',
    category: 'Business',
    description: 'Administrative support and virtual assistance.',
    rating: 4.5,
    duration: '60 min',
    icon: '🤖',
  },
  {
    id: 28,
    title: 'Tax Preparation',
    category: 'Finance',
    description: 'Tax filing and accounting consultation.',
    rating: 4.6,
    duration: '90 min',
    icon: '📊',
  },
  {
    id: 29,
    title: 'Public Speaking',
    category: 'Education',
    description: 'Speech coaching and presentation skills training.',
    rating: 4.7,
    duration: '60 min',
    icon: '🎤',
  },
  {
    id: 30,
    title: 'Meditation & Mindfulness',
    category: 'Wellness',
    description: 'Guided meditation and mindfulness sessions.',
    rating: 4.9,
    duration: '45 min',
    icon: '🧘',
  },
];

const Services: React.FC = () => {
  const textureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let x = 0,
      y = 0,
      frame: number;
    const animate = () => {
      x += 0.05;
      y += 0.03;
      if (textureRef.current) {
        textureRef.current.style.backgroundPosition = `${x}px ${y}px`;
      }
      frame = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <Box sx={{ position: 'relative', minHeight: '100vh', overflow: 'hidden', bgcolor: '#ffffff' }}>
      <CursorGlow />

      {/* Background layers */}
      <Box sx={{ position: 'absolute', inset: 0, zIndex: -10 }}>
        <Box sx={{ position: 'absolute', inset: 0, bgcolor: '#ffffff' }} />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: `
              radial-gradient(circle at 20% 30%, ${alpha(colors.primary, 0.03)} 0%, transparent 40%),
              radial-gradient(circle at 80% 70%, ${alpha(colors.accent, 0.02)} 0%, transparent 50%),
              radial-gradient(circle at 40% 80%, ${alpha(colors.primaryLight, 0.04)} 0%, transparent 60%)
            `,
            backgroundSize: '200% 200%',
            animation: 'gradientMesh 30s ease infinite',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: '10%',
            left: '5%',
            width: '40vw',
            height: '40vw',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${alpha(colors.primary, 0.1)} 0%, transparent 70%)`,
            filter: 'blur(120px)',
            animation: 'floatBlob 25s ease-in-out infinite',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '10%',
            right: '5%',
            width: '50vw',
            height: '50vw',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${alpha(colors.accent, 0.08)} 0%, transparent 70%)`,
            filter: 'blur(150px)',
            animation: 'floatBlob 30s ease-in-out infinite reverse',
          }}
        />
        <Box
          ref={textureRef}
          sx={{
            position: 'absolute',
            inset: 0,
            opacity: 0.02,
            backgroundImage: 'url("https://www.transparenttextures.com/patterns/noise.png")',
            backgroundRepeat: 'repeat',
            backgroundSize: '200px 200px',
            pointerEvents: 'none',
          }}
        />
      </Box>

      {/* Header */}
      <AppBar
        position="absolute"
        elevation={0}
        sx={{
          bgcolor: 'transparent',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          zIndex: 10,
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
            <Typography
              variant="h6"
              component={RouterLink}
              to="/"
              sx={{
                fontWeight: 700,
                color: colors.textPrimary,
                textDecoration: 'none',
                letterSpacing: '-0.5px',
              }}
            >
              Appointo
            </Typography>
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3 }}>
              <Button
                component={RouterLink}
                to="/services"
                sx={{ color: colors.textPrimary, fontWeight: 500 }}
              >
                Services
              </Button>
              <Button
                component={RouterLink}
                to="/dashboard"
                sx={{ color: colors.textPrimary, fontWeight: 500 }}
              >
                Dashboard
              </Button>
              <Button
                variant="outlined"
                component={RouterLink}
                to="/login"
                sx={{ borderColor: colors.primary, color: colors.primary }}
              >
                Sign In
              </Button>
            </Box>
            <IconButton sx={{ display: { xs: 'flex', md: 'none' }, color: colors.textPrimary }}>
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ pt: { xs: 16, md: 20 }, pb: 8 }}>
        {/* Heading */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 700,
              fontSize: { xs: '2.5rem', md: '3rem' },
              color: colors.textPrimary,
              mb: 2,
            }}
          >
            Available Services
          </Typography>
          <Typography variant="h6" color={colors.textSecondary} sx={{ fontWeight: 400 }}>
            Browse and book from our wide range of professional services
          </Typography>
        </Box>

        {/* Services Grid */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <Grid container spacing={4}>
            {services.map((service) => (
              <Grid item xs={12} sm={6} md={4} key={service.id}>
                <motion.div variants={fadeUp}>
                  <HoverGlow borderRadius={radius.card} color={colors.primary} lift>
                    <Card
                      sx={{
                        borderRadius: radius.card,
                        bgcolor: 'rgba(255,255,255,0.6)',
                        backdropFilter: 'blur(12px)',
                        border: '1px solid rgba(255,255,255,0.5)',
                        boxShadow: `0 8px 20px ${alpha(colors.primary, 0.08)}`,
                        transition: 'all 0.3s ease',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      <CardContent sx={{ flexGrow: 1 }}>
                        {/* Icon */}
                        <Avatar
                          sx={{
                            width: 56,
                            height: 56,
                            bgcolor: alpha(colors.primary, 0.1),
                            color: colors.primary,
                            fontSize: '2rem',
                            mb: 2,
                          }}
                        >
                          {service.icon}
                        </Avatar>

                        {/* Title & Category */}
                        <Typography variant="h5" sx={{ fontWeight: 600, color: colors.textPrimary, mb: 0.5 }}>
                          {service.title}
                        </Typography>
                        <Chip
                          label={service.category}
                          size="small"
                          sx={{
                            bgcolor: alpha(colors.primary, 0.1),
                            color: colors.primary,
                            fontWeight: 600,
                            mb: 2,
                          }}
                        />

                        {/* Description */}
                        <Typography variant="body2" color={colors.textSecondary} sx={{ mb: 2 }}>
                          {service.description}
                        </Typography>

                        {/* Rating */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                          <Rating value={service.rating} precision={0.1} readOnly size="small" />
                          <Typography variant="body2" color={colors.textSecondary}>
                            {service.rating}
                          </Typography>
                        </Box>

                        {/* Duration */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                          <AccessTimeIcon sx={{ fontSize: 18, color: colors.primary }} />
                          <Typography variant="body2" color={colors.textPrimary}>
                            Duration: {service.duration}
                          </Typography>
                        </Box>

                        {/* Book Now Button */}
                        <Button
                          variant="contained"
                          fullWidth
                          component={RouterLink}
                          to={`/book-appointment?service=${service.id}`}
                          sx={{
                            bgcolor: colors.primary,
                            borderRadius: radius.button,
                            py: 1,
                            fontWeight: 600,
                            boxShadow: `0 8px 20px ${alpha(colors.primary, 0.3)}`,
                            '&:hover': {
                              bgcolor: colors.primaryDark,
                              boxShadow: `0 12px 28px ${alpha(colors.primary, 0.4)}`,
                              transform: 'translateY(-2px)',
                            },
                          }}
                        >
                          Book Now
                        </Button>
                      </CardContent>
                    </Card>
                  </HoverGlow>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>

      {/* Animation keyframes */}
      <style>{`
        @keyframes gradientMesh {
          0% { background-position: 0% 0%; transform: scale(1); }
          50% { background-position: 100% 100%; transform: scale(1.02); }
          100% { background-position: 0% 0%; transform: scale(1); }
        }
        @keyframes floatBlob {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, -20px); }
        }
      `}</style>
    </Box>
  );
};

export default Services;