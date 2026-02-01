import { GitHubBanner, Refine, WelcomePage } from "@refinedev/core";
import { DevtoolsPanel, DevtoolsProvider } from "@refinedev/devtools";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";

import routerProvider, {
  DocumentTitleHandler,
  UnsavedChangesNotifier,
} from "@refinedev/react-router";
import {BrowserRouter, Outlet, Route, Routes} from "react-router";
import "./App.css";
import { Toaster } from "./components/refine-ui/notification/toaster";
import { useNotificationProvider } from "./components/refine-ui/notification/use-notification-provider";
import { ThemeProvider } from "./components/refine-ui/theme/theme-provider";
import { dataProvider } from "./providers/data";
import Dashboard from "@/pages/Dashboard.tsx";
import {Book, Home} from "lucide-react";
import {Layout} from "@/components/refine-ui/layout/layout.tsx";
import List from "@/pages/subjects/list.tsx";
import Create from "@/pages/subjects/create.tsx";
import SubjectList from "@/pages/subjects/list.tsx";
import SubjectCreate from "@/pages/subjects/create.tsx";

function App() {
  return (
    <BrowserRouter>
      <GitHubBanner />
      <RefineKbarProvider>
        <ThemeProvider>
          <DevtoolsProvider>
            <Refine
              dataProvider={dataProvider}
              notificationProvider={useNotificationProvider()}
              routerProvider={routerProvider}
              options={{
                syncWithLocation: true,
                warnWhenUnsavedChanges: true,
                projectId: "xZzo9H-rAEiQ5-bowMKM",
              }}
              resources={[
                  {
                      name:"dashboard",
                      list:"/",
                      meta:{label:"Dashboard",icon:<Home/>}
                  },
                  {
                      name:"list",
                      list:"/subjects",
                      create:"/subjects/create",
                      meta:{label:"Subject List",icon:<Book/>}
                  }
              ]}
            >
              <Routes>
                  <Route element={
                      <Layout>
                          <Outlet/>
                      </Layout>
                          }>

                <Route path="/" element={<Dashboard/>} />
                <Route path="subjects">
                      <Route index element={<SubjectList/>}/>
                      <Route path="create" element={<SubjectCreate/>}/>
                </Route>
                  </Route>
              </Routes>
              <Toaster />
              <RefineKbar />
              <UnsavedChangesNotifier />
              <DocumentTitleHandler />
            </Refine>
            <DevtoolsPanel />
          </DevtoolsProvider>
        </ThemeProvider>
      </RefineKbarProvider>
    </BrowserRouter>
  );
}

export default App;
