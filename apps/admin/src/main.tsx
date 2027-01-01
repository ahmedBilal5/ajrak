import "@fontsource/geist/400.css";
import "@fontsource/geist/500.css";
import "@fontsource/geist/600.css";
import "@fontsource/geist/700.css";
import "@fontsource/geist-mono/400.css";

import GitHub from "@ajrak/icons/GitHub";
import HomeOutlined from "@ajrak/icons/HomeOutlined";
import MenuBookOutlined from "@ajrak/icons/MenuBookOutlined";
import { AjrakBanner } from "@ajrak/layout";
import { AjrakDesignSystemProvider } from "@ajrak/theme";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AdminApp } from "./AdminApp";
import { BrandProvider } from "./brand";
import { DataProvider } from "./data/store";
import { RouterProvider } from "./router";

// The app is deployed at <site>/admin/, so the site and docs are one folder up.
const go = (url: string) => () => window.location.assign(url);
const LINKS = [
  { id: "site", label: "Ajrak home", icon: <HomeOutlined />, onClick: go("../") },
  { id: "docs", label: "Ajrak docs", icon: <MenuBookOutlined />, onClick: go("../docs/") },
  {
    id: "github",
    label: "Source on GitHub",
    icon: <GitHub />,
    onClick: go("https://github.com/ahmedBilal5/ajrak/tree/main/apps/admin"),
  },
];

const BANNER = (
  <AjrakBanner
    fixed={false}
    message="An example app built only from Ajrak. The data is made up and resets when you reload."
    action={{ label: "About Ajrak", onClick: go("../") }}
  />
);

// biome-ignore lint/style/noNonNullAssertion: the root element is in index.html.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrandProvider>
      {(theme) => (
        <AjrakDesignSystemProvider theme={theme}>
          <DataProvider>
            <RouterProvider>
              <AdminApp banner={BANNER} appSwitcherItems={LINKS} />
            </RouterProvider>
          </DataProvider>
        </AjrakDesignSystemProvider>
      )}
    </BrandProvider>
  </StrictMode>,
);
