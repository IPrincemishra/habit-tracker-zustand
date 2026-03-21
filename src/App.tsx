import { Box, Container, Typography } from "@mui/material";
import AddHabitForm from "./components/AddHabitForm";

function App() {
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
