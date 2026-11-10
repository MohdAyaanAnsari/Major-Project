import { useLayoutEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
// import api from "@/api/axios";

export const useAuthGuard = () => {
  const navigate = useNavigate();
  const [allowed, setAllowed] = useState(false);

  useLayoutEffect(() => {
    const checkAuth = async () => {
      try {
        // const res = await api.get("/auth/me");

        // if (res.data.success) {
          setAllowed(true); // allow render
        // } else {
          // navigate({ to: "/auth/SignIn", replace: true });
        // }
      } catch {
        // navigate({ to: "/auth/SignIn", replace: true });
      }
    };

    checkAuth();
  }, [navigate]);

  return allowed;
};
