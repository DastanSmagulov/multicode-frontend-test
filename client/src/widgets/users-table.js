import {
  Box,
  Chip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Paper,
  Typography,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import DeleteIcon from "@mui/icons-material/Delete";

const UsersTable = ({ users, onRowDoubleClick, onDelete, isDeleting }) => {
  return (
    <TableContainer component={Paper} elevation={2}>
      <Table sx={{ minWidth: 650 }}>
        <TableHead>
          <TableRow sx={{ bgcolor: "primary.main" }}>
            <TableCell sx={{ color: "white", fontWeight: "bold" }}>
              ФИО
            </TableCell>
            <TableCell sx={{ color: "white", fontWeight: "bold" }}>
              Email
            </TableCell>
            <TableCell sx={{ color: "white", fontWeight: "bold" }}>
              Телефон
            </TableCell>
            <TableCell
              sx={{ color: "white", fontWeight: "bold" }}
              align="right"
            >
              Действия
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users?.map((user) => (
            <TableRow
              key={user.id}
              onDoubleClick={() => onRowDoubleClick(user)}
              sx={{
                cursor: "pointer",
                "&:hover": { bgcolor: "action.hover" },
                transition: "background-color 0.2s",
              }}
            >
              <TableCell>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <PersonIcon fontSize="small" color="action" />
                  {user.fullName}
                </Box>
              </TableCell>
              <TableCell>
                <Chip label={user.email} size="small" variant="outlined" />
              </TableCell>
              <TableCell>{user.phone}</TableCell>
              <TableCell align="right">
                <Tooltip title="Удалить">
                  <IconButton
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(user.id);
                    }}
                    color="error"
                    size="small"
                    disabled={isDeleting}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {(!users || users.length === 0) && (
        <Box sx={{ p: 4, textAlign: "center" }}>
          <Typography variant="body1" color="text.secondary">
            Нет данных для отображения
          </Typography>
        </Box>
      )}
    </TableContainer>
  );
};

export default UsersTable;
