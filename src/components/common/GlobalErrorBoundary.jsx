import React from 'react';
import { Box, Typography, Button, Container, Paper } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlined';

class GlobalErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        // Update state so the next render will show the fallback UI.
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        // You can also log the error to an error reporting service
        console.error("Uncaught error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <Container maxWidth="sm" sx={{ mt: 10, textAlign: 'center' }}>
                    <Paper elevation={3} sx={{ p: 5, borderRadius: 4, bgcolor: '#fff0f0' }}>
                        <ErrorOutlineIcon color="error" sx={{ fontSize: 80, mb: 2 }} />
                        <Typography variant="h4" fontWeight="bold" color="error" gutterBottom>
                            Oops! Something went wrong.
                        </Typography>
                        <Typography variant="body1" color="text.secondary" paragraph>
                            We encountered an unexpected error. Please try refreshing the page or contact support if the problem persists.
                        </Typography>
                        <Button 
                            variant="contained" 
                            color="primary" 
                            size="large" 
                            onClick={() => window.location.reload()}
                            sx={{ mt: 2, borderRadius: 2, textTransform: 'none' }}
                        >
                            Refresh Page
                        </Button>
                    </Paper>
                </Container>
            );
        }

        return this.props.children; 
    }
}

export default GlobalErrorBoundary;
