import { useEffect, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { userApi } from "../entities/user/api";
import { useMutation, useQuery } from "../shared/lib/hooks";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Paper,
  Snackbar,
  Typography,
} from "@mui/material";
import UsersTable from "../widgets/users-table";
import UserModal from "../feautures/user-modal";
import AddIcon from "@mui/icons-material/Add";

const TablePage = () => {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [modalMode, setModalMode] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const {
    data: users,
    refetch,
    isLoading,
  } = useQuery(() => userApi.getUsers());
  const createMutation = useMutation((data) => userApi.createUser(data));
  const updateMutation = useMutation(({ id, data }) =>
    userApi.updateUser(id, data)
  );
  const deleteMutation = useMutation((id) => userApi.deleteUser(id));

  useEffect(() => {
    const modal = searchParams.get("modal");
    const userId = searchParams.get("userId");

    const syncModalState = async () => {
      if (modal === "create") {
        setModalMode("create");
        setSelectedUser(null);
      } else if ((modal === "edit" || modal === "view") && userId) {
        setModalMode(modal);
        try {
          const user = await userApi.getUserById(userId);
          setSelectedUser(user);
        } catch (error) {
          showSnackbar("Пользователь не найден", "error");
          closeModal();
        }
      } else {
        setModalMode(null);
        setSelectedUser(null);
      }
    };

    syncModalState();
  }, [searchParams, location.search]);

  const openModal = (mode, user = null) => {
    const params = {};
    if (mode === "create") {
      params.modal = "create";
    } else if (user) {
      params.modal = mode;
      params.userId = user.id;
    }
    setSearchParams(params);
  };

  const closeModal = () => {
    setSearchParams({});
  };

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCreate = async (data) => {
    try {
      await createMutation.mutate(data);
      await refetch();
      closeModal();
      showSnackbar("Пользователь успешно создан");
    } catch (error) {
      showSnackbar(error.message || "Ошибка при создании", "error");
    }
  };

  const handleUpdate = async (data) => {
    try {
      await updateMutation.mutate({ id: selectedUser.id, data });
      await refetch();
      closeModal();
      showSnackbar("Данные успешно обновлены");
    } catch (error) {
      showSnackbar(error.message || "Ошибка при обновлении", "error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Вы уверены, что хотите удалить эту запись?")) return;

    try {
      await deleteMutation.mutate(id);
      await refetch();
      showSnackbar("Пользователь успешно удален");
    } catch (error) {
      showSnackbar(error.message || "Ошибка при удалении", "error");
    }
  };

  const handleRowDoubleClick = (user) => {
    openModal("view", user);
  };

  const handleEditFromView = () => {
    if (selectedUser) {
      setSearchParams({ modal: "edit", userId: selectedUser.id });
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
            Таблица пользователей
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => openModal("create")}
            size="large"
          >
            Добавить
          </Button>
        </Box>

        {isLoading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress size={60} />
          </Box>
        ) : (
          <UsersTable
            users={users}
            onRowDoubleClick={handleRowDoubleClick}
            onDelete={handleDelete}
            isDeleting={deleteMutation.isLoading}
          />
        )}
      </Paper>

      <UserModal
        open={!!modalMode}
        mode={modalMode}
        user={selectedUser}
        onClose={closeModal}
        onSubmit={modalMode === "create" ? handleCreate : handleUpdate}
        onEdit={handleEditFromView}
        isLoading={createMutation.isLoading || updateMutation.isLoading}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default TablePage;
