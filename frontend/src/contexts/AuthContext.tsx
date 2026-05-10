import { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface MockUser {
  id: string;
  email: string;
  fullName: string;
  plan?: string;
  credits?: number;
}

interface AuthContextType {
  user: MockUser | null;
  loading: boolean;
  isAuthenticated: boolean;
  signOut: () => void;
  signIn: (token: string, userData: MockUser) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  isAuthenticated: false,
  signOut: () => {},
  signIn: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<MockUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Function to check and update user from localStorage
  const checkAuth = () => {
    const storedUser = localStorage.getItem("mockUser");
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
        setIsAuthenticated(true);
      } catch (e) {
        setUser(null);
        setIsAuthenticated(false);
      }
    } else {
      setUser(null);
      setIsAuthenticated(false);
    }
  };

  useEffect(() => {
    // Check on initial mount
    checkAuth();
    setLoading(false);

    // Listen for storage changes (from other tabs/windows or programmatic updates)
    const handleStorageChange = () => {
      checkAuth();
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const signIn = (token: string, userData: MockUser) => {
    localStorage.setItem("token", token);
    localStorage.setItem("mockUser", JSON.stringify(userData));
    setUser(userData);
    setIsAuthenticated(true);
  };

  const signOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("mockUser");
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, loading, isAuthenticated, signOut, signIn }}>
      {children}
    </AuthContext.Provider>
  );
};
