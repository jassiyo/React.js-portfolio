import { Suspense, lazy, useEffect, useState } from "react";
import Site from "./ui/Site";

const Admin = lazy(() => import("./admin/Admin")); // separate chunk; visitors never download it

const isAdmin = () => window.location.hash.startsWith("#/admin");

function App() {
  const [admin] = useState(isAdmin);

  // Site and admin use different global stylesheets, so switch with a fresh page load.
  useEffect(() => {
    const onHash = () => isAdmin() !== admin && window.location.reload();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [admin]);

  return admin ? (
    <Suspense fallback={<p style={{ padding: "2rem" }}>Loading admin…</p>}>
      <Admin />
    </Suspense>
  ) : (
    <Site />
  );
}

export default App;
