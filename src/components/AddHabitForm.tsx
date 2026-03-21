import { Box, TextField } from "@mui/material";
import { useState } from "react";

const AddHabitForm = () => {
  const [name, setName] = useState("");
  const [frequency, setFrequency] = useState<"daily" | "weakly">("daily");

  return (
    <form>
      <Box>
        <TextField label="Habit Name" />
      </Box>
    </form>
  );
};

export default AddHabitForm;
