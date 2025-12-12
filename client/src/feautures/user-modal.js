import {
  Box,
  Card,
  CardContent,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Typography,
  DialogActions,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import EditIcon from "@mui/icons-material/Edit";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";

import UserForm from "./user-form";

const UserModal = ({
  open,
  mode,
  user,
  onClose,
  onSubmit,
  onEdit,
  isLoading,
}) => {
  const isView = mode === "view";
  const isEdit = mode === "edit";
  const isCreate = mode === "create";

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          pb: 1,
        }}
      >
        <Typography variant="h6" component="div">
          {isCreate && "Создание пользователя"}
          {isEdit && "Редактирование пользователя"}
          {isView && "Информация о пользователе"}
        </Typography>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <Divider />
      <DialogContent>
        {isEdit || isCreate ? (
          <UserForm
            user={user}
            onSubmit={onSubmit}
            onCancel={onClose}
            isLoading={isLoading}
          />
        ) : (
          <Card variant="outlined" sx={{ mt: 2 }}>
            <CardContent>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <PersonIcon color="primary" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      ФИО
                    </Typography>
                    <Typography variant="body1">{user?.fullName}</Typography>
                  </Box>
                </Box>

                <Divider />

                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <EmailIcon color="primary" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Email
                    </Typography>
                    <Typography variant="body1">{user?.email}</Typography>
                  </Box>
                </Box>

                <Divider />

                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <PhoneIcon color="primary" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Телефон
                    </Typography>
                    <Typography variant="body1">{user?.phone}</Typography>
                  </Box>
                </Box>
              </Box>
            </CardContent>
          </Card>
        )}
      </DialogContent>
      {isView && (
        <DialogActions>
          <Button onClick={onClose}>Закрыть</Button>
          <Button onClick={onEdit} variant="contained" startIcon={<EditIcon />}>
            Редактировать
          </Button>
        </DialogActions>
      )}
    </Dialog>
  );
};

export default UserModal;
