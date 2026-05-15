import { create } from "zustand";

export const useAuth = create((set) => ({

  user: null,
  role: null,
  error: null,

  login: ({ email, password }) => {

    //  Hardcoded users (for demo)
    const users = [
      {
        email: "candidate@gmail.com",
        password: "1234",
        role: "candidate",
      },
      {
        email: "recruiter@gmail.com",
        password: "1234",
        role: "recruiter",
      },
    ];

    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      set({
        user: foundUser,
        role: foundUser.role,
        error: null,
      });
    } else {
      set({
        error: "Invalid email or password",
      });
    }
  },

  logout: () =>
    set({
      user: null,
      role: null,
      error: null,
    }),
}));
