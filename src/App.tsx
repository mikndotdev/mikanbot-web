import { Route, Routes } from "react-router";
import { AuthReady } from "@/components/AuthReady";
import { Layout } from "@/components/Layout";
import { RequireAuth } from "@/components/RequireAuth";
import { Callback } from "@/pages/Callback";
import { Dencha } from "@/pages/Dencha";
import { Home } from "@/pages/Home";
import { NotFound } from "@/pages/NotFound";
import { Profile } from "@/pages/Profile";
import { Ride } from "@/pages/Ride";
import { Settings } from "@/pages/Settings";

export default function App() {
  return (
    <AuthReady>
      <Routes>
        <Route path="callback" element={<Callback />} />
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="dencha">
            <Route element={<RequireAuth />}>
              <Route index element={<Dencha />} />
            </Route>
            <Route path="ride/:tripId" element={<Ride />} />
            <Route path="profile/:logtoId" element={<Profile />} />
          </Route>
          <Route element={<RequireAuth />}>
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AuthReady>
  );
}
