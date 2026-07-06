import { useEffect, useState } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";

import EmployeeListPage from "./pages/EmployeeListPage";
import AddEmployeePage from "./pages/AddEmployeePage";
import EditEmployeePage from "./pages/EditEmployeePage";
import ViewEmployeePage from "./pages/ViewEmployeePage";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";
import authService from "./services/authService";
import GlobalErrorBoundary from "./components/common/GlobalErrorBoundary";

import { ThemeProvider, createTheme, CssBaseline, IconButton } from "@mui/material";
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // Theme State
  const [mode, setMode] = useState(() => {
    return localStorage.getItem('themeMode') || 'light';
  });

  const theme = createTheme({
    palette: {
      mode: mode,
      ...(mode === 'light' ? {
          primary: { main: '#1976d2' },
          background: { default: '#f5f7fa', paper: '#ffffff' }
      } : {
          primary: { main: '#90caf9' },
          background: { default: '#121212', paper: '#1e1e1e' }
      })
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    }
  });

  const toggleTheme = () => {
    const newMode = mode === 'light' ? 'dark' : 'light';
    setMode(newMode);
    localStorage.setItem('themeMode', newMode);
  };

  useEffect(() => {
    const handleUnauthorized = () => {
      navigate('/login', { replace: true });
    };

    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => {
      window.removeEventListener('auth:unauthorized', handleUnauthorized);
    };
  }, [navigate]);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const showHeader = location.pathname !== '/login' && authService.isAuthenticated();
  const userRole = authService.getRole();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {showHeader && (
        <AppBar position="static" sx={{ 
            mb: 4, 
            ...(mode === 'light' 
                ? { background: 'linear-gradient(90deg, #1976d2 0%, #2b5876 100%)' } 
                : { background: '#1e1e1e', backgroundImage: 'none' }),
            color: '#ffffff'
        }}>
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold', letterSpacing: 1 }}>
              EMS
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <IconButton color="inherit" onClick={toggleTheme}>
                  {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
                </IconButton>
                {userRole && (
                    <Typography variant="body2" sx={{ 
                        fontWeight: 'bold', 
                        bgcolor: 'rgba(255,255,255,0.2)', 
                        px: 1.5, 
                        py: 0.5, 
                        borderRadius: 1 
                    }}>
                        {userRole === 'ADMIN' ? 'Administrator' : 'Employee'}
                    </Typography>
                )}
                <Button color="inherit" onClick={handleLogout} sx={{ fontWeight: 'bold' }}>Logout</Button>
            </Box>
          </Toolbar>
        </AppBar>
      )}
        <GlobalErrorBoundary>
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                
                <Route element={<ProtectedRoute />}>
                <Route path="/" element={<EmployeeListPage />} />
                <Route path="/employees" element={<EmployeeListPage />} />
                <Route path="/add-employee" element={<AddEmployeePage />} />
                <Route path="/edit-employee/:id" element={<EditEmployeePage />} />
                <Route path="/employee/view/:id" element={<ViewEmployeePage />} />
                </Route>
            </Routes>
        </GlobalErrorBoundary>
    </ThemeProvider>
  )
}

export default App;
