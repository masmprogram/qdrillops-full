import React from 'react';
import { Container, Typography } from '@mui/material';

const System = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        系统管理
      </Typography>
      <Typography variant="body1">
        系统配置、用户管理、权限设置等管理功能。
      </Typography>
    </Container>
  );
};

export default System;