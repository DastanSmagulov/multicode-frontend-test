import React from "react";
import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { useLocation, Link as RouterLink } from "react-router-dom";
import PersonIcon from "@mui/icons-material/Person";
import HomeIcon from "@mui/icons-material/Home";
import TableChartIcon from "@mui/icons-material/TableChart";

const Navigation = () => {
  const location = useLocation();

  return (
    <AppBar position="static" elevation={1}>
      <Toolbar>
        <Typography
          variant="h6"
          sx={{ flexGrow: 1, display: "flex", alignItems: "center" }}
        >
          <PersonIcon sx={{ mr: 1 }} />
          User Management
        </Typography>
        <Box sx={{ display: "flex", gap: 2 }}>
          <Button
            color="inherit"
            component={RouterLink}
            to="/"
            startIcon={<HomeIcon />}
            sx={{
              bgcolor:
                location.pathname === "/"
                  ? "rgba(255, 255, 255, 0.1)"
                  : "transparent",
            }}
          >
            Главная
          </Button>
          <Button
            color="inherit"
            component={RouterLink}
            to="/table"
            startIcon={<TableChartIcon />}
            sx={{
              bgcolor:
                location.pathname === "/table"
                  ? "rgba(255, 255, 255, 0.1)"
                  : "transparent",
            }}
          >
            Таблица
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navigation;
