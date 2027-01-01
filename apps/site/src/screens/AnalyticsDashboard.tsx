import { AjrakAreaChart, AjrakChartCard, AjrakPieChart, AjrakStatCard } from "@ajrak/charts";
import { AjrakEmptyState, AjrakTag, AjrakToastProvider, useToast } from "@ajrak/components";
import { AjrakDatagrid } from "@ajrak/datagrid";
import BarChartOutlined from "@ajrak/icons/BarChartOutlined";
import Inventory2Outlined from "@ajrak/icons/Inventory2Outlined";
import PeopleOutlined from "@ajrak/icons/PeopleOutlined";
import ReceiptLongOutlined from "@ajrak/icons/ReceiptLongOutlined";
import SettingsOutlined from "@ajrak/icons/SettingsOutlined";
import SpaceDashboardOutlined from "@ajrak/icons/SpaceDashboardOutlined";
import {
  AjrakAppShell,
  AjrakNotificationDrawer,
  type NavigationItem,
  type NotificationItem,
} from "@ajrak/layout";
import { AjrakDashboardGrid, AjrakDashboardItem, AjrakDashboardPage } from "@ajrak/patterns";
import { useBreakpoint } from "@ajrak/theme";
import Box from "@mui/material/Box";
import type { GridColDef } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { setAppearance, useScheme } from "../appearance";

const NAV: NavigationItem[] = [
  { key: "overview", label: "Overview", icon: <SpaceDashboardOutlined /> },
  { key: "orders", label: "Orders", icon: <ReceiptLongOutlined /> },
  { key: "customers", label: "Customers", icon: <PeopleOutlined /> },
  { key: "products", label: "Products", icon: <Inventory2Outlined /> },
  { key: "reports", label: "Reports", icon: <BarChartOutlined /> },
  { key: "settings", label: "Settings", icon: <SettingsOutlined /> },
];

// Sample data: twelve weeks of a small online store.
const WEEKS = Array.from({ length: 12 }, (_, i) => new Date(2026, 8, 7 + i * 7));
const REVENUE = [
  32100, 35400, 34200, 38900, 37600, 41800, 40900, 43700, 42500, 46300, 45100, 48210,
];
const ORDERS_PER_WEEK = [880, 940, 915, 1020, 990, 1090, 1060, 1130, 1105, 1210, 1190, 1284];
const CHANNELS = [
  { id: "web", label: "Web store", value: 742 },
  { id: "marketplace", label: "Marketplace", value: 318 },
  { id: "wholesale", label: "Wholesale", value: 224 },
];

const usd = { style: "currency", currency: "USD", maximumFractionDigits: 0 } as const;
const shortDate = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });

type OrderRow = {
  id: string;
  customer: string;
  total: number;
  status: "Paid" | "Shipped" | "Refunded";
  placed: string;
};

const ORDERS: OrderRow[] = [
  {
    id: "#10482",
    customer: "Northwind Traders",
    total: 420,
    status: "Paid",
    placed: "Today, 09:14",
  },
  {
    id: "#10481",
    customer: "Blue Harbor Coffee",
    total: 86.4,
    status: "Shipped",
    placed: "Today, 08:52",
  },
  { id: "#10480", customer: "Lumen Studio", total: 1240, status: "Paid", placed: "Yesterday" },
  { id: "#10479", customer: "Fieldnote Press", total: 58, status: "Refunded", placed: "Yesterday" },
  { id: "#10478", customer: "Copperline Bikes", total: 312.75, status: "Shipped", placed: "Mon" },
];

const STATUS_COLOR = { Paid: "success", Shipped: "running", Refunded: "cancelled" } as const;
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const COLUMNS: GridColDef<OrderRow>[] = [
  { field: "id", headerName: "Order", width: 96 },
  { field: "customer", headerName: "Customer", flex: 1, minWidth: 160 },
  { field: "placed", headerName: "Placed", width: 120 },
  {
    field: "status",
    headerName: "Status",
    width: 120,
    renderCell: ({ value }) => (
      <AjrakTag
        variant="indicator"
        color={STATUS_COLOR[value as OrderRow["status"]]}
        label={value}
      />
    ),
  },
  {
    field: "total",
    headerName: "Total",
    width: 110,
    align: "right",
    headerAlign: "right",
    valueFormatter: (value: number) => money.format(value),
  },
];

const HOUR = 3_600_000;
const NOTIFICATIONS: NotificationItem[] = [
  {
    id: 1,
    sender: { name: "Northwind Traders" },
    content: "Order #10482 was paid",
    context: "$420.00",
    url: "orders",
    timestamp: new Date(Date.now() - 2 * HOUR),
    isRead: false,
    type: "readonly",
  },
  {
    id: 2,
    sender: { name: "Priya Shah" },
    content: "Your weekly report is ready",
    context: "Revenue",
    url: "reports",
    timestamp: new Date(Date.now() - 5 * HOUR),
    isRead: false,
    type: "readonly",
  },
  {
    id: 3,
    sender: { name: "Marcus Lee" },
    content: "Order #10479 was refunded",
    context: "$58.00",
    url: "orders",
    timestamp: new Date(Date.now() - 26 * HOUR),
    isRead: false,
    type: "readonly",
  },
];

/** A store's analytics overview: AjrakDashboardPage, stat cards, charts and the grid. */
export function AnalyticsDashboard() {
  return (
    <AjrakToastProvider>
      <Dashboard />
    </AjrakToastProvider>
  );
}

function Dashboard() {
  const scheme = useScheme();
  const toast = useToast();
  const [selected, setSelected] = useState("overview");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const [refreshing, setRefreshing] = useState(false);
  // On phones the shell's sidebar is a drawer over the whole page, so keep it closed
  // until someone opens it.
  const isMobile = useBreakpoint("down", "md");
  const [desktopOpen, setDesktopOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [updated, setUpdated] = useState(() => new Date());

  useEffect(() => {
    if (!refreshing) return;
    const timer = setTimeout(() => {
      setRefreshing(false);
      setUpdated(new Date());
    }, 700);
    return () => clearTimeout(timer);
  }, [refreshing]);

  const last = REVENUE.length - 1;
  const ordersGrid = (
    <AjrakDatagrid
      sx={{ "& .MuiDataGrid-container--top": { position: "relative" } }}
      rows={ORDERS}
      columns={COLUMNS}
      hideFooter
      disableRowSelectionOnClick
      density="compact"
    />
  );
  const page = NAV.find((item) => item.key === selected) ?? NAV[0];
  return (
    <Box
      // The shell fills the window in an app. Here it fills the sheet, and the
      // page scrolls under the top bar.
      sx={{
        height: "100%",
        "& > div": { height: "100%", minHeight: 0 },
        "& > div > div, & main": { minHeight: 0 },
      }}
    >
      <AjrakAppShell
        sidebarOpen={isMobile ? mobileOpen : desktopOpen}
        onSidebarOpenChange={isMobile ? setMobileOpen : setDesktopOpen}
        sidebarProps={{
          items: NAV.map((item) => ({
            ...item,
            onClick: () => {
              setSelected(item.key);
              setMobileOpen(false);
            },
          })),
          selectedKey: selected,
        }}
        topBarProps={{
          appTitle: "Acme Analytics",
          // The app's own toggle changes the site's setting, like the header control.
          onThemeToggleClick: () => setAppearance({ mode: scheme === "dark" ? "light" : "dark" }),
          user: { firstName: "Jane", lastName: "Doe", email: "jane@acme.example" },
          notificationCount: notifications.filter((n) => !n.isRead).length,
          onNotificationClick: () => setNotificationsOpen(true),
          onUserMenuAction: (action) => {
            if (action === "profile") setSelected("settings");
            else toast({ title: "This demo has no sign-in", severity: "info" });
          },
        }}
      >
        {selected === "orders" ? (
          <AjrakDashboardPage
            title="Orders"
            titleComponent="h3"
            description="Acme Store, this week"
            sx={{ p: 3 }}
          >
            {ordersGrid}
          </AjrakDashboardPage>
        ) : selected !== "overview" ? (
          <AjrakEmptyState
            titleComponent="h3"
            title={page.label}
            description="This demo has only the Overview and Orders pages."
            sx={{ m: "auto" }}
          />
        ) : (
          <AjrakDashboardPage
            title="Overview"
            titleComponent="h3"
            description="Acme Store, last 12 weeks"
            lastUpdated={updated}
            onRefresh={() => setRefreshing(true)}
            refreshing={refreshing}
            sx={{ p: 3 }}
          >
            <AjrakDashboardGrid>
              <AjrakDashboardItem size="third">
                <AjrakStatCard
                  label="Revenue this week"
                  value={REVENUE[last]}
                  previousValue={REVENUE[last - 1]}
                  comparisonLabel="vs last week"
                  valueFormat={usd}
                  trend={REVENUE}
                />
              </AjrakDashboardItem>
              <AjrakDashboardItem size="third">
                <AjrakStatCard
                  label="Orders this week"
                  value={ORDERS_PER_WEEK[last]}
                  previousValue={ORDERS_PER_WEEK[last - 1]}
                  comparisonLabel="vs last week"
                  trend={ORDERS_PER_WEEK}
                  trendType="bar"
                />
              </AjrakDashboardItem>
              <AjrakDashboardItem size="third">
                <AjrakStatCard
                  label="Average order"
                  value={REVENUE[last] / ORDERS_PER_WEEK[last]}
                  previousValue={REVENUE[last - 1] / ORDERS_PER_WEEK[last - 1]}
                  comparisonLabel="vs last week"
                  valueFormat={{ style: "currency", currency: "USD" }}
                />
              </AjrakDashboardItem>

              <AjrakDashboardItem size="twoThirds">
                <AjrakChartCard headingLevel="h4" title="Weekly revenue" description="USD">
                  <AjrakAreaChart
                    loading={refreshing}
                    height={220}
                    valueFormat={usd}
                    xAxis={[{ data: WEEKS, scaleType: "point", valueFormatter: shortDate }]}
                    series={[{ label: "Revenue", data: REVENUE }]}
                  />
                </AjrakChartCard>
              </AjrakDashboardItem>
              <AjrakDashboardItem size="third">
                <AjrakChartCard headingLevel="h4" title="Orders by channel" description="This week">
                  <AjrakPieChart
                    loading={refreshing}
                    data={CHANNELS}
                    centerLabel="Orders"
                    height={200}
                  />
                </AjrakChartCard>
              </AjrakDashboardItem>

              <AjrakDashboardItem size="full">
                <AjrakChartCard headingLevel="h4" title="Recent orders" tableToggle={false}>
                  {ordersGrid}
                </AjrakChartCard>
              </AjrakDashboardItem>
            </AjrakDashboardGrid>
          </AjrakDashboardPage>
        )}
      </AjrakAppShell>
      <AjrakNotificationDrawer
        open={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        // Stay inside the sheet instead of covering the landing page.
        disablePortal
        items={notifications}
        onMarkAllRead={() => setNotifications((list) => list.map((n) => ({ ...n, isRead: true })))}
        onItemClick={(item) => {
          setNotifications((list) =>
            list.map((n) => (n.id === item.id ? { ...n, isRead: true } : n)),
          );
          setNotificationsOpen(false);
          if (item.url) setSelected(item.url);
        }}
      />
    </Box>
  );
}
