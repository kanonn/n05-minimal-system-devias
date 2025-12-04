import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  IconButton,
  Box,
  Avatar,
  Menu,
  MenuItem,
  Typography,
  Tooltip,
  Badge,
  alpha,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SearchIcon from '@mui/icons-material/Search';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
    handleClose();
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        backdropFilter: 'blur(6px)',
        backgroundColor: (theme) => alpha(theme.palette.background.default, 0.8),
        boxShadow: 'none',
        borderBottom: (theme) => `1px dashed ${alpha(theme.palette.grey[500], 0.2)}`,
        width: { lg: `calc(100% - 280px)` },
        ml: { lg: '280px' },
      }}
    >
      <Toolbar sx={{ minHeight: { xs: 64, lg: 72 } }}>
        <IconButton
          onClick={onMenuClick}
          sx={{
            mr: 1,
            display: { lg: 'none' },
            color: 'text.primary',
          }}
        >
          <MenuIcon />
        </IconButton>

        <Box sx={{ flexGrow: 1 }} />

        {/* Search */}
        <Tooltip title="検索">
          <IconButton
            sx={{
              color: 'text.secondary',
              '&:hover': { bgcolor: (theme) => alpha(theme.palette.grey[500], 0.08) },
            }}
          >
            <SearchIcon />
          </IconButton>
        </Tooltip>

        {/* Notifications */}
        <Tooltip title="通知">
          <IconButton
            sx={{
              color: 'text.secondary',
              '&:hover': { bgcolor: (theme) => alpha(theme.palette.grey[500], 0.08) },
            }}
          >
            <Badge badgeContent={3} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>
        </Tooltip>

        {/* Settings */}
        <Tooltip title="設定">
          <IconButton
            sx={{
              color: 'text.secondary',
              '&:hover': { bgcolor: (theme) => alpha(theme.palette.grey[500], 0.08) },
            }}
          >
            <SettingsIcon />
          </IconButton>
        </Tooltip>

        {/* User Menu */}
        <Box sx={{ ml: 1 }}>
          <IconButton
            onClick={handleMenu}
            sx={{
              p: 0,
              '&:hover': { bgcolor: 'transparent' },
            }}
          >
            <Avatar
              sx={{
                width: 40,
                height: 40,
                bgcolor: 'primary.main',
                fontWeight: 600,
                border: '2px solid',
                borderColor: (theme) => alpha(theme.palette.primary.main, 0.24),
              }}
            >
              A
            </Avatar>
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            PaperProps={{
              sx: {
                mt: 1.5,
                minWidth: 200,
                borderRadius: 2,
                boxShadow: '0px 12px 24px -4px rgba(145, 158, 171, 0.12)',
              },
            }}
          >
            <Box sx={{ px: 2, py: 1.5 }}>
              <Typography variant="subtitle2">Admin</Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                admin@minimal.cc
              </Typography>
            </Box>
            <MenuItem
              onClick={handleLogout}
              sx={{
                color: 'error.main',
                mx: 1,
                borderRadius: 1,
                '&:hover': {
                  bgcolor: (theme) => alpha(theme.palette.error.main, 0.08),
                },
              }}
            >
              <LogoutIcon sx={{ mr: 2, fontSize: 20 }} />
              ログアウト
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
