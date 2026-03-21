import { Box, Container, Typography } from "@mui/material";
import useHabitStore from "./store/store";
import AddHabitForm from "./components/addHabitForm";

function App() {
  const store = useHabitStore();

  console.log(store.habits);

  return (
    <Container>
      <Box>
        <Typography variant="h2" component="h1" gutterBottom align="center">
          Habit Tracker
        </Typography>
        {/* Form */}
        <AddHabitForm />
        {/* list */}
        {/* stack */}
      </Box>
    </Container>
  );
}

export default App;
