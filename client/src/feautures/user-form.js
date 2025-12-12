import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  TextField,
  Button,
  DialogActions,
  CircularProgress,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import { userSchema } from "../shared/lib/validation";

const UserForm = ({ user, onSubmit, onCancel, isLoading }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(userSchema),
    defaultValues: user || { fullName: "", email: "", phone: "" },
  });

  return (
    <Box component="div" sx={{ pt: 2 }}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <Controller
          name="fullName"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="ФИО"
              fullWidth
              error={!!errors.fullName}
              helperText={errors.fullName?.message}
              placeholder="Иванов Иван Иванович"
              InputProps={{
                startAdornment: (
                  <PersonIcon sx={{ mr: 1, color: "action.active" }} />
                ),
              }}
            />
          )}
        />

        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Email"
              type="email"
              fullWidth
              error={!!errors.email}
              helperText={errors.email?.message}
              placeholder="example@mail.com"
              InputProps={{
                startAdornment: (
                  <EmailIcon sx={{ mr: 1, color: "action.active" }} />
                ),
              }}
            />
          )}
        />

        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Телефон"
              type="tel"
              fullWidth
              error={!!errors.phone}
              helperText={errors.phone?.message}
              placeholder="+77001234567"
              InputProps={{
                startAdornment: (
                  <PhoneIcon sx={{ mr: 1, color: "action.active" }} />
                ),
              }}
            />
          )}
        />
      </Box>

      <DialogActions sx={{ px: 0, pt: 3 }}>
        <Button onClick={onCancel} disabled={isLoading}>
          Отмена
        </Button>
        <Button
          onClick={handleSubmit(onSubmit)}
          variant="contained"
          disabled={isLoading}
          startIcon={isLoading ? <CircularProgress size={16} /> : null}
        >
          {isLoading ? "Сохранение..." : "Сохранить"}
        </Button>
      </DialogActions>
    </Box>
  );
};

export default UserForm;
