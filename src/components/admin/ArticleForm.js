import { useState } from 'react';
import { 
  Box, 
  TextField, 
  Button, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem,
  Card,
  CardContent,
  Typography,
  Alert,
  Snackbar,
  IconButton,
  Chip,
  Paper
} from '@mui/material';
import { 
  CloudUpload as CloudUploadIcon,
  Delete as DeleteIcon,
  Save as SaveIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ArticleForm = ({ article, onSave }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: article?.title || '',
    content: article?.content || '',
    status: article?.status || 'draft',
    featuredImage: article?.featuredImage || '',
    altText: article?.altText || '',
    source: article?.source || '',
    tags: article?.tags || []
  });
  const [tagInput, setTagInput] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('featuredImage', file);

    try {
      const res = await axios.post('/api/articles/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setUploadProgress(percentCompleted);
        }
      });
      
      setFormData(prev => ({
        ...prev,
        featuredImage: res.data.imageUrl,
        altText: prev.altText || file.name
      }));
      
      setSnackbar({
        open: true,
        message: 'Image uploaded successfully!',
        severity: 'success'
      });
    } catch (err) {
      console.error(err);
      setSnackbar({
        open: true,
        message: 'Image upload failed',
        severity: 'error'
      });
    } finally {
      setUploadProgress(0);
    }
  };

  const handleAddTag = () => {
    if (tagInput && !formData.tags.includes(tagInput)) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput]
      }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (article) {
        await axios.put(`/api/articles/${article._id}`, formData);
        setSnackbar({
          open: true,
          message: 'Article updated successfully!',
          severity: 'success'
        });
      } else {
        await axios.post('/api/articles', formData);
        setSnackbar({
          open: true,
          message: 'Article created successfully!',
          severity: 'success'
        });
        navigate('/admin/articles');
      }
      onSave?.();
    } catch (err) {
      console.error(err);
      setSnackbar({
        open: true,
        message: 'Error saving article',
        severity: 'error'
      });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {article ? 'Edit Article' : 'Create New Article'}
          </Typography>
          
          <TextField
            fullWidth
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            margin="normal"
            required
          />
          
          <TextField
            fullWidth
            label="Content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            margin="normal"
            multiline
            rows={12}
            required
          />
          
          <FormControl fullWidth margin="normal" required>
            <InputLabel>Status</InputLabel>
            <Select
              name="status"
              value={formData.status}
              onChange={handleChange}
              label="Status"
            >
              <MenuItem value="draft">Draft</MenuItem>
              <MenuItem value="published">Published</MenuItem>
              <MenuItem value="archived">Archived</MenuItem>
            </Select>
          </FormControl>
          
          <TextField
            fullWidth
            label="Source"
            name="source"
            value={formData.source}
            onChange={handleChange}
            margin="normal"
          />
          
          <TextField
            fullWidth
            label="Image Alt Text"
            name="altText"
            value={formData.altText}
            onChange={handleChange}
            margin="normal"
          />
        </CardContent>
      </Card>
      
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Featured Image
          </Typography>
          
          <input
            accept="image/*"
            type="file"
            onChange={handleImageUpload}
            id="featuredImage"
            hidden
          />
          <label htmlFor="featuredImage">
            <Button
              variant="contained"
              component="span"
              startIcon={<CloudUploadIcon />}
              sx={{ mr: 2 }}
            >
              Upload Image
            </Button>
          </label>
          
          {uploadProgress > 0 && uploadProgress < 100 && (
            <Typography variant="body2" sx={{ mt: 1 }}>
              Uploading: {uploadProgress}%
            </Typography>
          )}
          
          {formData.featuredImage && (
            <Box sx={{ mt: 2 }}>
              <Paper elevation={3} sx={{ p: 1, display: 'inline-block' }}>
                <img 
                  src={formData.featuredImage} 
                  alt="Preview" 
                  style={{ 
                    maxWidth: '100%', 
                    maxHeight: 300,
                    display: 'block' 
                  }} 
                />
              </Paper>
              <Button
                color="error"
                startIcon={<DeleteIcon />}
                onClick={() => setFormData(prev => ({
                  ...prev,
                  featuredImage: '',
                  altText: ''
                }))}
                sx={{ ml: 2 }}
              >
                Remove
              </Button>
            </Box>
          )}
        </CardContent>
      </Card>
      
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Tags
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <TextField
              label="Add Tag"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              size="small"
              sx={{ mr: 1 }}
            />
            <Button 
              variant="outlined" 
              onClick={handleAddTag}
              disabled={!tagInput}
            >
              Add
            </Button>
          </Box>
          
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {formData.tags.map(tag => (
              <Chip
                key={tag}
                label={tag}
                onDelete={() => handleRemoveTag(tag)}
                color="primary"
                variant="outlined"
              />
            ))}
          </Box>
        </CardContent>
      </Card>
      
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
        <Button
          variant="outlined"
          color="secondary"
          onClick={() => navigate('/admin/articles')}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          startIcon={<SaveIcon />}
        >
          Save Article
        </Button>
      </Box>
      
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ArticleForm;