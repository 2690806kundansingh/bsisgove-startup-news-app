// import { useEffect, useState, useCallback } from 'react';
// import { 
//   Container, 
//   Grid, 
//   Typography, 
//   Box,
//   CircularProgress,
//   Tabs,
//   Tab,
//   Paper,
//   Chip,
//   LinearProgress,
//   Divider
// } from '@mui/material';
// import ArticleCard from '../components/ArticleCard';

// const Home = () => {
//   const [articles, setArticles] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [loadingMore, setLoadingMore] = useState(false);
//   const [hasMore, setHasMore] = useState(true);
//   const [tabValue, setTabValue] = useState(0);
//   const [page, setPage] = useState(1);

//   // Function to ensure images always load
//   const getImageUrl = (category, tags, index) => {
//     const placeholderBase = 'https://via.placeholder.com/600x600/cccccc/969696';
//     const unsplashBase = 'https://source.unsplash.com/random/600x600';
    
//     // Try Unsplash first with relevant keywords
//     const unsplashUrl = `${unsplashBase}/?${category.toLowerCase()},${tags[0].toLowerCase()}&sig=${index}`;
    
//     // Fallback to placeholder with text if Unsplash fails
//     return {
//       primary: unsplashUrl,
//       fallback: `${placeholderBase}?text=${category}+${tags[0]}` 
//     };
//   };

//   // Generate dummy articles with guaranteed images
//   const generateDummyArticles = useCallback((count, page = 1) => {
//     const categories = ['Funding', 'Product', 'M&A'];
//     const statuses = ['published', 'draft', 'archived'];
//     const tagsList = ['Tech', 'Finance', 'Health', 'Science', 'Business', 'Startup'];
//     const fundingStages = ['Seed', 'Series A', 'Series B', 'Series C', 'IPO'];
    
//     return Array.from({ length: count }, (_, i) => {
//       const index = (page - 1) * count + i;
//       const category = categories[index % categories.length];
//       const tag1 = tagsList[index % tagsList.length];
//       const tag2 = tagsList[(index + 2) % tagsList.length];
//       const imageUrls = getImageUrl(category, [tag1, tag2], index);
      
//       return {
//         _id: `article-${index}`,
//         title: `${tag1} ${category === 'Funding' ? 'Secures Funding' : 
//                 category === 'Product' ? 'Product Update' : 'Acquisition News'} ${index + 1}`,
//         excerpt: `This is a ${category.toLowerCase()} article about ${tag1} sector. It contains important updates and insights.`,
//         category,
//         date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
//         imageUrl: imageUrls.primary,
//         fallbackImageUrl: imageUrls.fallback,
//         status: statuses[index % statuses.length],
//         tags: [tag1, tag2],
//         funding: category === 'Funding' ? {
//           stage: fundingStages[index % fundingStages.length],
//           amount: (5 + Math.floor(Math.random() * 20)) * 1000000
//         } : null,
//         views: 1000 + Math.floor(Math.random() * 5000),
//         comments: Math.floor(Math.random() * 50)
//       };
//     });
//   }, []);

//   // Initial load
//   useEffect(() => {
//     const loadInitialData = async () => {
//       try {
//         await new Promise(resolve => setTimeout(resolve, 1000));
//         const initialArticles = generateDummyArticles(6);
//         setArticles(initialArticles);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     loadInitialData();
//   }, [generateDummyArticles]);

//   // Lazy load more articles
//   const loadMoreArticles = useCallback(async () => {
//     if (loadingMore || !hasMore) return;
    
//     setLoadingMore(true);
//     try {
//       await new Promise(resolve => setTimeout(resolve, 800));
//       const newArticles = generateDummyArticles(6, page + 1);
      
//       setArticles(prev => [...prev, ...newArticles]);
//       setPage(prev => prev + 1);
//       setHasMore(articles.length + newArticles.length < 30);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoadingMore(false);
//     }
//   }, [loadingMore, hasMore, page, articles.length, generateDummyArticles]);

//   // Scroll handler for lazy loading
//   useEffect(() => {
//     const handleScroll = () => {
//       if (
//         window.innerHeight + document.documentElement.scrollTop >= 
//         document.documentElement.offsetHeight - 500 &&
//         !loadingMore
//       ) {
//         loadMoreArticles();
//       }
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, [loadMoreArticles, loadingMore]);

//   const handleTabChange = (event, newValue) => {
//     setTabValue(newValue);
//   };

//   if (loading) {
//     return (
//       <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
//         <CircularProgress />
//       </Box>
//     );
//   }

//   const filteredArticles = tabValue === 0 
//     ? articles 
//     : articles.filter(article => article.category === ['Funding', 'Product', 'M&A'][tabValue - 1]);

//   return (
//     <Container maxWidth="lg" sx={{ py: 4 }}>
//       {/* ... (keep your existing header and stats sections) ... */}
      
//       {/* Articles Section */}
//       <Typography variant="h4" component="h2" gutterBottom sx={{ mt: 4, fontWeight: 'bold' }}>
//         Latest News
//       </Typography>
      
//       <Tabs 
//         value={tabValue} 
//         onChange={handleTabChange}
//         sx={{ mb: 4 }}
//         variant="scrollable"
//         scrollButtons="auto"
//       >
//         <Tab label="All" />
//         <Tab label="Funding" />
//         <Tab label="Product" />
//         <Tab label="M&A" />
//       </Tabs>
      
//       {filteredArticles.length === 0 ? (
//         <Typography>No articles found in this category</Typography>
//       ) : (
//         <>
//           <Grid container spacing={3}>
//             {filteredArticles.map(article => (
//               <Grid item key={article._id} xs={12} sm={6} md={4}>
//                 <ArticleCard 
//                   article={{
//                     ...article,
//                     // Ensure image fallback is properly passed
//                     image: article.imageUrl,
//                     fallbackImage: article.fallbackImageUrl
//                   }} 
//                 />
//               </Grid>
//             ))}
//           </Grid>
          
//           {loadingMore && (
//             <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, py: 4 }}>
//               <CircularProgress />
//             </Box>
//           )}
          
//           {!hasMore && (
//             <Typography align="center" sx={{ mt: 3, color: 'text.secondary' }}>
//               No more articles to load
//             </Typography>
//           )}
//         </>
//       )}
//     </Container>
//   );
// };

// export default Home;
import { useEffect, useState, useCallback } from 'react';
import { 
  Container, 
  Grid, 
  Typography, 
  Box,
  CircularProgress,
  Tabs,
  Tab,
  Paper,
  Chip,
  LinearProgress,
  Divider
} from '@mui/material';
import ArticleCard from '../components/ArticleCard';

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [tabValue, setTabValue] = useState(0);
  const [page, setPage] = useState(1);

  // Function to ensure images always load
  const getImageUrl = (index, category, tag) => {
    const placeholderBase = 'https://via.placeholder.com/600x400/cccccc/969696';
    const unsplashBase = 'https://source.unsplash.com/random/600x400';
    
    return {
      primary: `${unsplashBase}/?${category.toLowerCase()},${tag.toLowerCase()}&sig=${index}`,
      fallback: `${placeholderBase}?text=${category}+${tag}`
    };
  };

  // Generate dummy articles with guaranteed images
  const generateDummyArticles = useCallback((count, page = 1) => {
    const categories = ['Funding', 'Product', 'M&A'];
    const statuses = ['published', 'draft', 'archived'];
    const tagsList = ['Tech', 'Finance', 'Health', 'Science', 'Business', 'Startup'];
    const fundingStages = ['Seed', 'Series A', 'Series B', 'Series C', 'IPO'];
    
    return Array.from({ length: count }, (_, i) => {
      const index = (page - 1) * count + i;
      const category = categories[index % categories.length];
      const tag1 = tagsList[index % tagsList.length];
      const tag2 = tagsList[(index + 2) % tagsList.length];
      const imageUrls = getImageUrl(index, category, tag1);
      
      return {
        _id: `article-${index}`,
        title: `${tag1} ${category === 'Funding' ? 'Secures Funding' : 
                category === 'Product' ? 'Product Update' : 'Acquisition News'} ${index + 1}`,
        excerpt: `This is a ${category.toLowerCase()} article about ${tag1} sector. It contains important updates and insights.`,
        category,
        date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        imageUrl: imageUrls.primary,
        fallbackImageUrl: imageUrls.fallback,
        status: statuses[index % statuses.length],
        tags: [tag1, tag2],
        funding: category === 'Funding' ? {
          stage: fundingStages[index % fundingStages.length],
          amount: (5 + Math.floor(Math.random() * 20)) * 1000000
        } : null,
        views: 1000 + Math.floor(Math.random() * 5000),
        comments: Math.floor(Math.random() * 50)
      };
    });
  }, []);

  // Initial load
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        const initialArticles = generateDummyArticles(6);
        setArticles(initialArticles);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadInitialData();
  }, [generateDummyArticles]);

  // Lazy load more articles
  const loadMoreArticles = useCallback(async () => {
    if (loadingMore || !hasMore) return;
    
    setLoadingMore(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      const newArticles = generateDummyArticles(6, page + 1);
      
      setArticles(prev => [...prev, ...newArticles]);
      setPage(prev => prev + 1);
      setHasMore(articles.length + newArticles.length < 30);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingMore(false);
    }
  }, [loadingMore, hasMore, page, articles.length, generateDummyArticles]);

  // Scroll handler for lazy loading
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop >= 
        document.documentElement.offsetHeight - 500 &&
        !loadingMore
      ) {
        loadMoreArticles();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadMoreArticles, loadingMore]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  const filteredArticles = tabValue === 0 
    ? articles 
    : articles.filter(article => article.category === ['Funding', 'Product', 'M&A'][tabValue - 1]);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Articles Section */}
      <Typography variant="h4" component="h2" gutterBottom sx={{ mt: 4, fontWeight: 'bold' }}>
        Latest News
      </Typography>
      
      <Tabs 
        value={tabValue} 
        onChange={handleTabChange}
        sx={{ mb: 4 }}
        variant="scrollable"
        scrollButtons="auto"
      >
        <Tab label="All" />
        <Tab label="Funding" />
        <Tab label="Product" />
        <Tab label="M&A" />
      </Tabs>
      
      {filteredArticles.length === 0 ? (
        <Typography>No articles found in this category</Typography>
      ) : (
        <>
          <Grid container spacing={3}>
            {filteredArticles.map(article => (
              <Grid item key={article._id} xs={12} sm={6} md={4}>
                <ArticleCard 
                  article={{
                    ...article,
                    image: article.imageUrl,
                    fallbackImage: article.fallbackImageUrl,
                    altText: `${article.category} article about ${article.tags[0]}`
                  }} 
                />
              </Grid>
            ))}
          </Grid>
          
          {loadingMore && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, py: 4 }}>
              <CircularProgress />
            </Box>
          )}
          
          {!hasMore && (
            <Typography align="center" sx={{ mt: 3, color: 'text.secondary' }}>
              No more articles to load
            </Typography>
          )}
        </>
      )}
    </Container>
  );
};

export default Home;