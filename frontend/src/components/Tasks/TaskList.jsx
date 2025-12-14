import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Paper, List, ListItem, ListItemText, IconButton, Button, Dialog, DialogTitle, DialogContent, TextField, DialogActions, Chip, Box } from '@mui/material';
import { Delete, Edit, Add } from '@mui/icons-material';
import { fetchTasks, createTask, updateTask, deleteTask } from '../../store/slices/taskSlice';

export default function TaskList() {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.items);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState({ title: '', description: '', status: 'todo' });

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const handleSave = async () => {
    if (current.id) {
      await dispatch(updateTask({ id: current.id, data: current }));
    } else {
      await dispatch(createTask(current));
    }
    setOpen(false);
    setCurrent({ title: '', description: '', status: 'todo' });
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h5">Mes Tâches</Typography>
          <Button startIcon={<Add />} variant="contained" onClick={() => setOpen(true)}>
            Nouvelle Tâche
          </Button>
        </Box>
        
        <List>
          {tasks.map((task) => (
            <ListItem key={task.id} sx={{ bgcolor: '#f5f5f5', mb: 1, borderRadius: 1 }}>
              <ListItemText
                primary={task.title}
                secondary={task.description}
              />
              <Chip label={task.status} size="small" color="primary" sx={{ mr: 2 }} />
              <IconButton onClick={() => { setCurrent(task); setOpen(true); }}>
                <Edit />
              </IconButton>
              <IconButton onClick={() => dispatch(deleteTask(task.id))} color="error">
                <Delete />
              </IconButton>
            </ListItem>
          ))}
        </List>
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{current.id ? 'Modifier' : 'Nouvelle'} Tâche</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Titre"
            value={current.title}
            onChange={(e) => setCurrent({ ...current, title: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Description"
            multiline
            rows={3}
            value={current.description}
            onChange={(e) => setCurrent({ ...current, description: e.target.value })}
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Annuler</Button>
          <Button onClick={handleSave} variant="contained">Enregistrer</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
