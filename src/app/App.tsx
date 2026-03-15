import { RouterProvider } from "react-router";
import { router } from "./routes";
import { AuthProvider } from "./context/AuthContext";
import { SpacetimeProvider } from "../lib/spacetime";

export default function App() {
  return (
    <SpacetimeProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </SpacetimeProvider>
  );
}
