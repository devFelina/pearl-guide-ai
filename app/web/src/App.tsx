import { RouterProvider } from "react-router-dom";

import { AuthProvider } from "@/components/common/AuthProvider";
import { Toaster } from "@/components/ui/sonner";
import { router } from "@/routes";

export function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster />
    </AuthProvider>
  );
}

export default App;
