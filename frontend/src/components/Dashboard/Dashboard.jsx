import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Grid, Paper, Typography } from '@mui/material';
import { fetchTasks } from '../../store/slices/taskSlice';

export default function Dashboard() {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.items);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const stats = {
    Total: tasks.length,
    'À faire': tasks.filter(t => t.status === 'todo').length,
    'En cours': tasks.filter(t => t.status === 'in_progress').length,
    'Terminées': tasks.filter(t => t.status === 'done').length
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Dashboard</Typography>
      <Grid container spacing={3}>
        {Object.entries(stats).map(([key, value]) => (
          <Grid item xs={12} sm={6} md={3} key={key}>
            <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'primary.light', color: 'white' }}>
              <Typography variant="h6">{key}</Typography>
              <Typography variant="h3">{value}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
