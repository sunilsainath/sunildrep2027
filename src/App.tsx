import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "@/components/Layout";
import { LOCATIONS } from "@/data/locations";
import ContactPage from "@/pages/ContactPage";
import FaqPage from "@/pages/FaqPage";
import HomePage from "@/pages/HomePage";
import LocationPage from "@/pages/LocationPage";
import NotFoundPage from "@/pages/NotFoundPage";
import PricingPage from "@/pages/PricingPage";
import ServicesPage from "@/pages/ServicesPage";
import WorkPage from "@/pages/WorkPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="work" element={<WorkPage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="faq" element={<FaqPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="website-design-hyderabad" element={<LocationPage data={LOCATIONS.hyderabad} />} />
          <Route path="website-design-karimnagar" element={<LocationPage data={LOCATIONS.karimnagar} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
