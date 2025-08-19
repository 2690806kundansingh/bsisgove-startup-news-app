import { useTheme } from '@mui/material/styles';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { 
  Typography, 
  Container, 
  Box, 
  Paper, 
  Chip,
  Divider,
  CircularProgress
} from '@mui/material';
import { format } from 'date-fns';
import { styled } from '@mui/material/styles';

const StyledImage = styled('img')(({ theme }) => ({
  width: '100%',
  maxHeight: '500px',
  objectFit: 'cover',
  borderRadius: theme.shape.borderRadius,
  margin: theme.spacing(3, 0),
  [theme.breakpoints.down('sm')]: {
    maxHeight: '300px',
  },
}));

const ArticlePage = () => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // ✅ Add this
  const theme = useTheme();

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const res = await axios.get(`/api/articles/${id}`);
        setArticle(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [id]);

  if (loading) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
      <CircularProgress />
    </Box>
  );

  if (!article) return <Typography>Article not found</Typography>;

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography 
        variant="h3" 
        gutterBottom 
        sx={{ 
          fontWeight: 'bold',
          [theme.breakpoints.down('sm')]: {
            fontSize: '2rem',
          },
        }}
      >
        {article.title}
      </Typography>
      
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <Chip 
          label={article.category || 'General'} 
          color="primary" 
          size="small" 
        />
        <Typography variant="body2" color="text.secondary">
          {format(new Date(article.publishDate), 'MMMM d, yyyy')}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {article.author || 'BSISGOV Staff'}
        </Typography>
      </Box>
      
      {article.featuredImage && (
        <StyledImage 
          src={article.featuredImage} 
          alt={article.title}
        />
      )}
      
      <Typography 
        variant="h6" 
        gutterBottom 
        sx={{ 
          color: 'text.secondary',
          fontStyle: 'italic',
        }}
      >
        {article.summary}
      </Typography>
      
      <Divider sx={{ my: 3 }} />
      
      <Typography 
        variant="body1" 
        paragraph 
        sx={{ 
          fontSize: '1.1rem',
          lineHeight: 1.8,
          '&:not(:last-child)': {
            mb: 3,
          },
        }}
      >
        {article.content}
      </Typography>
      
      {article.tags && (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 4 }}>
          {article.tags.map(tag => (
            <Chip key={tag} label={tag} variant="outlined" />
          ))}
        </Box>
      )}
    </Container>
  );
};

export default ArticlePage;
