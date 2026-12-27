import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  getCurrentUser,
  loginUser,
  registerUser,
} from "../store/features/auth/auth.actions";
import { logout } from "../store/features/auth/auth.slice";

export function useAuth() {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);

  return {
    ...auth,
    login: (payload: Parameters<typeof loginUser>[0]) =>
      dispatch(loginUser(payload)),
    register: (payload: Parameters<typeof registerUser>[0]) =>
      dispatch(registerUser(payload)),
    getCurrentUser: () => dispatch(getCurrentUser()),
    logout: () => dispatch(logout()),
  };
}
