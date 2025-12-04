import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  TextField,
  Button,
  Typography,
  IconButton,
  InputAdornment,
  Stack,
  Alert,
  alpha,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { login } from '../api';

interface LoginPageProps {
  onLogin: (user: { username: string }) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const success = await login(username, password);
      if (success) {
        onLogin({ username });
        navigate('/dashboard');
      } else {
        setError('ユーザー名またはパスワードが正しくありません');
      }
    } catch (err) {
      setError('ログインに失敗しました');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        bgcolor: 'background.default',
      }}
    >
      {/* Left Side - Illustration */}
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          p: 5,
          bgcolor: (theme) => alpha(theme.palette.primary.main, 0.04),
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background Decoration */}
        <Box
          sx={{
            position: 'absolute',
            width: 600,
            height: 600,
            borderRadius: '50%',
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
            top: -100,
            right: -100,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            width: 400,
            height: 400,
            borderRadius: '50%',
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.06),
            bottom: -50,
            left: -50,
          }}
        />

        <Box sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          {/* Logo */}
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: 3,
              background: 'linear-gradient(135deg, #00A76F 0%, #007867 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 4,
              mx: 'auto',
              boxShadow: '0 16px 40px rgba(0,167,111,0.24)',
            }}
          >
            <Typography variant="h3" sx={{ color: '#fff', fontWeight: 800 }}>
              M
            </Typography>
          </Box>

          <Typography variant="h3" sx={{ mb: 2, fontWeight: 800 }}>
            試作設通電子化システム
          </Typography>
          <Typography variant="h4" sx={{ color: 'primary.main', mb: 3, fontWeight: 700 }}>
            Minimal Edition
          </Typography>
          <Typography sx={{ color: 'text.secondary', maxWidth: 400 }}>
            クリーンでモダンなUIデザイン
            <br />
            効率的なワークフローを実現
          </Typography>
        </Box>
      </Box>

      {/* Right Side - Login Form */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          width: { xs: '100%', md: 480 },
          p: { xs: 3, md: 5 },
        }}
      >
        <Box sx={{ maxWidth: 400, width: '100%', mx: 'auto' }}>
          {/* Mobile Logo */}
          <Box sx={{ display: { xs: 'block', md: 'none' }, mb: 4, textAlign: 'center' }}>
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: 2,
                background: 'linear-gradient(135deg, #00A76F 0%, #007867 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2,
              }}
            >
              <Typography variant="h5" sx={{ color: '#fff', fontWeight: 800 }}>
                M
              </Typography>
            </Box>
          </Box>

          <Typography variant="h4" sx={{ mb: 1, fontWeight: 700 }}>
            サインイン
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 4 }}>
            アカウント情報を入力してください
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <Stack spacing={3}>
              <TextField
                fullWidth
                label="ユーザー名"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                InputProps={{
                  sx: { borderRadius: 2 },
                }}
              />
              <TextField
                fullWidth
                label="パスワード"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                InputProps={{
                  sx: { borderRadius: 2 },
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={loading}
                sx={{
                  height: 48,
                  borderRadius: 2,
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #00A76F 0%, #007867 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #007867 0%, #004B50 100%)',
                  },
                }}
              >
                {loading ? 'ログイン中...' : 'ログイン'}
              </Button>
            </Stack>
          </form>

          <Typography
            variant="caption"
            sx={{
              display: 'block',
              mt: 4,
              textAlign: 'center',
              color: 'text.disabled',
            }}
          >
            テストアカウント: Admin / Admin
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default LoginPage;
