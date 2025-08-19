// import { useState } from 'react';
// import { 
//   Card, 
//   CardMedia, 
//   CardContent, 
//   Typography, 
//   Button,
//   Chip,
//   Box,
//   Stack,
//   Skeleton
// } from '@mui/material';
// import {
//   Visibility as ViewsIcon,
//   AttachMoney as FundingIcon,
//   CalendarToday as DateIcon,
//   Comment as CommentsIcon,
//   Label as TagsIcon
// } from '@mui/icons-material';
// import { Link } from 'react-router-dom';
// import { format } from 'date-fns';

// const ArticleCard = ({ article }) => {
//   const [imageLoaded, setImageLoaded] = useState(false);
//   const [imgSrc, setImgSrc] = useState(article.image || '');

//   // Safe date formatting with fallback
//   const formatDate = (date) => {
//     try {
//       const parsedDate = new Date(date);
//       return isNaN(parsedDate.getTime()) ? 'Date not available' : format(parsedDate, 'MMM d, yyyy');
//     } catch (error) {
//       console.error('Error formatting date:', error);
//       return 'Date not available';
//     }
//   };

//   // Handle image loading errors
//   const handleImageError = () => {
//     if (article.fallbackImage) {
//       setImgSrc(article.fallbackImage);
//     } else {
//       // Default fallback with first tag as text
//       const tagText = article.tags?.[0] || 'News';
//       setImgSrc(`https://via.placeholder.com/600x600/cccccc/969696?text=${tagText}`);
//     }
//   };

//   return (
//     <Card sx={{
//       width: '380px',
//       height: '480px',
//       display: 'flex',
//       flexDirection: 'column',
//       borderRadius: '12px',
//       overflow: 'hidden',
//       boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
//       transition: 'transform 0.3s',
//       '&:hover': {
//         transform: 'translateY(-8px)',
//         boxShadow: '0 8px 24px rgba(0,0,0,0.18)'
//       }
//     }}>
//       {/* Image Section with Loading State */}
//       <Box sx={{ 
//         height: '40%', 
//         backgroundColor: '#f5f5f5',
//         overflow: 'hidden',
//         position: 'relative'
//       }}>
//         {!imageLoaded && (
//           <Skeleton 
//             variant="rectangular" 
//             width="100%" 
//             height="100%"
//             animation="wave"
//           />
//         )}
//         <CardMedia
//           component="img"
//           image={imgSrc}
//           alt={article.title}
//           sx={{ 
//             width: '100%',
//             height: '100%',
//             objectFit: 'cover',
//             background: '#e0e0e0',
//             display: imageLoaded ? 'block' : 'none'
//           }}
//           onLoad={() => setImageLoaded(true)}
//           onError={handleImageError}
//           loading="lazy" // Enable native lazy loading
//         />
//       </Box>

//       {/* Content Section */}
//       <CardContent sx={{ 
//         flex: 1,
//         p: 3,
//         display: 'flex',
//         flexDirection: 'column'
//       }}>
//         {/* Status & Date */}
//         <Box sx={{ 
//           display: 'flex',
//           justifyContent: 'space-between',
//           alignItems: 'center',
//           mb: 2
//         }}>
//           <Chip 
//             label={article.status} 
//             size="medium"
//             color={
//               article.status === 'published' ? 'success' : 
//               article.status === 'draft' ? 'warning' : 'default'
//             }
//           />
//           <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center' }}>
//             <DateIcon fontSize="small" sx={{ mr: 1 }} />
//             {formatDate(article.date)}
//           </Typography>
//         </Box>

//         {/* Title */}
//         <Typography variant="h5" sx={{ 
//           fontWeight: 700,
//           mb: 2,
//           display: '-webkit-box',
//           WebkitLineClamp: 2,
//           WebkitBoxOrient: 'vertical',
//           overflow: 'hidden',
//           lineHeight: 1.3
//         }}>
//           {article.title}
//         </Typography>

//         {/* Funding */}
//         {article.funding && (
//           <Box sx={{ 
//             display: 'flex',
//             alignItems: 'center',
//             mb: 2,
//             backgroundColor: 'primary.light',
//             color: 'primary.contrastText',
//             px: 2,
//             py: 1,
//             borderRadius: '6px'
//           }}>
//             <FundingIcon fontSize="medium" sx={{ mr: 1 }} />
//             <Typography variant="body1" sx={{ fontWeight: 600 }}>
//               {article.funding.stage} • ${(article.funding.amount / 1000000).toFixed(1)}M
//             </Typography>
//           </Box>
//         )}

//         {/* Excerpt */}
//         <Typography variant="body1" color="text.secondary" sx={{ 
//           mb: 2,
//           display: '-webkit-box',
//           WebkitLineClamp: 3,
//           WebkitBoxOrient: 'vertical',
//           overflow: 'hidden',
//           lineHeight: 1.5
//         }}>
//           {article.excerpt}
//         </Typography>

//         {/* Tags */}
//         <Box sx={{ display: 'flex', alignItems: 'center', mt: 'auto' }}>
//           <TagsIcon fontSize="medium" sx={{ mr: 1, color: 'action.active' }} />
//           <Stack direction="row" spacing={1}>
//             {article.tags?.map(tag => (
//               <Chip 
//                 key={tag} 
//                 label={tag} 
//                 size="medium"
//                 variant="outlined"
//               />
//             ))}
//           </Stack>
//         </Box>
//       </CardContent>

//       {/* Footer */}
//       <Box sx={{ 
//         p: 2,
//         borderTop: '1px solid',
//         borderColor: 'divider',
//         display: 'flex',
//         justifyContent: 'space-between',
//         alignItems: 'center'
//       }}>
//         <Box sx={{ display: 'flex', alignItems: 'center' }}>
//           <Box sx={{ display: 'flex', alignItems: 'center', mr: 3 }}>
//             <ViewsIcon fontSize="medium" sx={{ mr: 1 }} />
//             <Typography variant="body1">
//               {article.views?.toLocaleString()}
//             </Typography>
//           </Box>
//           <Box sx={{ display: 'flex', alignItems: 'center' }}>
//             <CommentsIcon fontSize="medium" sx={{ mr: 1 }} />
//             <Typography variant="body1">
//               {article.comments}
//             </Typography>
//           </Box>
//         </Box>
//         <Button 
//           component={Link}
//           to={`/articles/${article._id}`}
//           variant="contained"
//           size="medium"
//           sx={{ px: 3 }}
//         >
//           Read More
//         </Button>
//       </Box>
//     </Card>
//   );
// };

// export default ArticleCard;
import { useState } from 'react';
import { 
  Card, 
  CardMedia, 
  CardContent, 
  Typography, 
  Button,
  Chip,
  Box,
  Stack,
  Skeleton
} from '@mui/material';
import {
  Visibility as ViewsIcon,
  AttachMoney as FundingIcon,
  CalendarToday as DateIcon,
  Comment as CommentsIcon,
  Label as TagsIcon
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

const ArticleCard = ({ article }) => {
  const [imgSrc, setImgSrc] = useState(article.image || '');
  const [imgLoaded, setImgLoaded] = useState(false);

  // Safe date formatting with fallback
  const formatDate = (date) => {
    try {
      const parsedDate = new Date(date);
      return isNaN(parsedDate.getTime()) ? 'Date not available' : format(parsedDate, 'MMM d, yyyy');
    } catch (error) {
      console.error('Error formatting date:', error);
      return 'Date not available';
    }
  };

  // Handle image loading errors
  const handleImageError = () => {
    if (article.fallbackImage) {
      setImgSrc(article.fallbackImage);
    } else {
      // Default fallback with first tag as text
      const tagText = article.tags?.[0] || 'News';
      setImgSrc(`https://via.placeholder.com/600x400/cccccc/969696?text=${tagText}`);
    }
  };

  return (
    <Card sx={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
      transition: 'transform 0.3s',
      '&:hover': {
        transform: 'translateY(-8px)',
        boxShadow: '0 8px 24px rgba(0,0,0,0.18)'
      }
    }}>
      {/* Image Section with Loading State */}
      <Box sx={{ 
        height: '40%', 
        backgroundColor: '#f5f5f5',
        overflow: 'hidden',
        position: 'relative'
      }}>
        {!imgLoaded && (
          <Skeleton 
            variant="rectangular" 
            width="100%" 
            height="100%"
            animation="wave"
          />
        )}
        <CardMedia
          component="img"
          image={imgSrc}
          alt={article.altText || article.title}
          sx={{ 
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: imgLoaded ? 'block' : 'none'
          }}
          onLoad={() => setImgLoaded(true)}
          onError={handleImageError}
          loading="lazy"
        />
      </Box>

      {/* Rest of your card content remains the same */}
      <CardContent sx={{ flex: 1, p: 3 }}>
        {/* Status & Date */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Chip 
            label={article.status} 
            size="medium"
            color={
              article.status === 'published' ? 'success' : 
              article.status === 'draft' ? 'warning' : 'default'
            }
          />
          <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center' }}>
            <DateIcon fontSize="small" sx={{ mr: 1 }} />
            {formatDate(article.date)}
          </Typography>
        </Box>

        {/* Title */}
        <Typography variant="h5" sx={{ 
          fontWeight: 700,
          mb: 2,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          lineHeight: 1.3
        }}>
          {article.title}
        </Typography>

        {/* Funding (if available) */}
        {article.funding && (
          <Box sx={{ 
            display: 'flex',
            alignItems: 'center',
            mb: 2,
            backgroundColor: 'primary.light',
            color: 'primary.contrastText',
            px: 2,
            py: 1,
            borderRadius: '6px'
          }}>
            <FundingIcon fontSize="medium" sx={{ mr: 1 }} />
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              {article.funding.stage} • ${(article.funding.amount / 1000000).toFixed(1)}M
            </Typography>
          </Box>
        )}

        {/* Excerpt */}
        <Typography variant="body1" color="text.secondary" sx={{ 
          mb: 2,
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          lineHeight: 1.5
        }}>
          {article.excerpt}
        </Typography>

        {/* Tags */}
        <Box sx={{ display: 'flex', alignItems: 'center', mt: 'auto' }}>
          <TagsIcon fontSize="medium" sx={{ mr: 1, color: 'action.active' }} />
          <Stack direction="row" spacing={1}>
            {article.tags?.map(tag => (
              <Chip 
                key={tag} 
                label={tag} 
                size="medium"
                variant="outlined"
              />
            ))}
          </Stack>
        </Box>
      </CardContent>

      {/* Footer */}
      <Box sx={{ 
        p: 2,
        borderTop: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 3 }}>
            <ViewsIcon fontSize="medium" sx={{ mr: 1 }} />
            <Typography variant="body1">
              {article.views?.toLocaleString()}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <CommentsIcon fontSize="medium" sx={{ mr: 1 }} />
            <Typography variant="body1">
              {article.comments}
            </Typography>
          </Box>
        </Box>
        <Button 
          component={Link}
          to={`/articles/${article._id}`}
          variant="contained"
          size="medium"
          sx={{ px: 3 }}
        >
          Read More
        </Button>
      </Box>
    </Card>
  );
};

export default ArticleCard;