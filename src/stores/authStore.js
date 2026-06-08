import { reactive, computed } from "vue";
import { api, apiErrorMessage, listResource, unwrap } from "../services/api.js";

const state = reactive({
  user: null,
  isLoggedIn: false,
  userRole: null,
  token: null,
  roles: [],
  users: [],
  loading: false,
});

const roleName = (role) => role?.role_name || role?.name || role?.role || "";

const roleForUser = (user) => {
  if (!user) return "";

  if (user.role_name || user.role) {
    return roleName(user);
  }

  const role = state.roles.find(
    (item) => Number(item.id) === Number(user.role_id),
  );
  return roleName(role);
};

const initials = (name = "") => {
  const letters = String(name)
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return letters.toUpperCase() || "U";
};

const persistAuth = () => {
  if (state.user) {
    localStorage.setItem("user", JSON.stringify(state.user));
  }

  if (state.token) {
    localStorage.setItem("token", state.token);
  }

  if (state.userRole) {
    localStorage.setItem("userRole", state.userRole);
  }
};

const clearAuth = () => {
  state.user = null;
  state.isLoggedIn = false;
  state.userRole = null;
  state.token = null;
  localStorage.removeItem("user");
  localStorage.removeItem("token");
  localStorage.removeItem("userRole");
};

const normalizeUser = (user) => {
  if (!user) return null;

  const role = roleForUser(user);

  return {
    ...user,
    role,
    avatar: initials(user.name || user.email),
  };
};

const loadRoles = async () => {
  state.roles = await listResource("roles");
  return state.roles;
};

const loadUsers = async () => {
  state.users = await listResource("user");
  return state.users;
};

const hydrateUserByEmail = async (email) => {
  if (!state.roles.length) {
    await loadRoles();
  }

  await loadUsers();

  const matchedUser = state.users.find(
    (item) => String(item.email).toLowerCase() === String(email).toLowerCase(),
  );

  state.user = normalizeUser(matchedUser || { email, name: email });
  state.userRole = state.user?.role || null;
  state.isLoggedIn = Boolean(state.token);
  persistAuth();

  return state.user;
};

export const useAuthStore = () => {
  const login = async (email, password) => {
    state.loading = true;

    try {
      const response = await api.post("/login", { email, password });
      const payload = response.data || {};

      // Accept multiple possible token shapes returned by various Laravel setups
      const token =
        payload.token ||
        payload.access_token ||
        payload.data?.token ||
        payload.data?.access_token;
      const user = payload.user || payload.data?.user || payload.data;

      if (!token) {
        return {
          success: false,
          message: payload?.message || "Login did not return a token.",
        };
      }

      state.token = token;
      localStorage.setItem("token", token);

      if (user && user.email) {
        state.user = normalizeUser(user);
        state.userRole = state.user?.role || state.userRole;
        state.isLoggedIn = true;
        persistAuth();
      } else {
        await hydrateUserByEmail(email);
      }

      return { success: true, message: payload.message || "Login successful." };
    } catch (error) {
      clearAuth();
      return {
        success: false,
        message: apiErrorMessage(error, "Invalid email or password."),
      };
    } finally {
      state.loading = false;
    }
  };

  const register = async (payload, options = {}) => {
    state.loading = true;

    try {
      const response = await api.post("/register", payload);
      const user = unwrap(response);

      await loadUsers();

      if (options.loginAfter) {
        return login(payload.email, payload.password);
      }

      return {
        success: true,
        message: response.data?.message || "Registration successful.",
        data: user,
      };
    } catch (error) {
      return {
        success: false,
        message: apiErrorMessage(error, "Registration failed."),
      };
    } finally {
      state.loading = false;
    }
  };

  const resetPassword = async (email, password) => {
    state.loading = true;

    try {
      if (!state.roles.length) await loadRoles();
      await loadUsers();

      const user = state.users.find(
        (item) =>
          String(item.email).toLowerCase() === String(email).toLowerCase(),
      );

      if (!user) {
        return {
          success: false,
          message: "No user was found with that email address.",
        };
      }

      await api.put(`/user/${user.id}`, {
        name: user.name,
        email: user.email,
        password,
        role_id: user.role_id,
        status: user.status || "active",
      });

      return { success: true, message: "Password was updated." };
    } catch (error) {
      return {
        success: false,
        message: apiErrorMessage(error, "Password reset failed."),
      };
    } finally {
      state.loading = false;
    }
  };

  const changePassword = async (currentUser, password) => {
    if (!currentUser?.id) {
      return { success: false, message: "Current user is missing an id." };
    }

    return resetPassword(currentUser.email, password);
  };

  const logout = () => {
    clearAuth();
  };

  const initializeAuth = async () => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");
    const savedRole = localStorage.getItem("userRole");

    if (savedUser && savedToken) {
      state.user = JSON.parse(savedUser);
      state.token = savedToken;
      state.userRole = savedRole || state.user?.role || null;
      state.isLoggedIn = true;
    }
  };

  const roleIdByName = (name) => {
    const role = state.roles.find(
      (item) => roleName(item).toLowerCase() === String(name).toLowerCase(),
    );

    return role?.id || null;
  };

  return {
    state,
    login,
    logout,
    register,
    resetPassword,
    changePassword,
    initializeAuth,
    loadRoles,
    loadUsers,
    roleIdByName,
    roleForUser,
    user: computed(() => state.user),
    users: computed(() => state.users),
    roles: computed(() => state.roles),
    isLoggedIn: computed(() => state.isLoggedIn),
    userRole: computed(() => state.userRole),
    currentUser: computed(() => state.user),
    loading: computed(() => state.loading),
    availableRoles: computed(() =>
      state.roles.map((role) => ({
        id: role.id,
        role: roleName(role),
        name: roleName(role),
      })),
    ),
  };
};

export const useAuth = useAuthStore;
