import { Button, Container, Paper, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="sm" sx={{ py: 8, textAlign: "center" }}>
      <Paper elevation={3} sx={{ p: 6 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Добро пожаловать!
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          React приложение с управлением пользователями
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate("/table")}
        >
          Перейти к таблице
        </Button>
      </Paper>
    </Container>
  );
};

export default HomePage;
