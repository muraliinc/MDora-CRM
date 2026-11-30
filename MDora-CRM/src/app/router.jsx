import React from 'react'
import { createBrowserRouter } from "react-router-dom";

function PlaceholderPage({title}) {
  return (
 <main>
     <h1>{title}</h1>
      <p>{title} module is under development.</p>
 </main>
  )
}

const routes =[
   { path: "/", title: "Dashboard" },
  { path: "/dashboard", title: "Dashboard" },
  { path: "/pipeline", title: "Pipeline" },
  { path: "/leads", title: "Leads" },
  { path: "/opportunities", title: "Opportunities" },
  { path: "/customers", title: "Customers" },
  { path: "/analytics", title: "Analytics" },
  { path: "/reports", title: "Reports" },
  { path: "/reports/revenue", title: "Revenue Report" },
  { path: "/reports/customer", title: "Customer Report" },
  { path: "/reports/conversion", title: "Conversion Report" },
  { path: "/reports/pipeline", title: "Pipeline Report" },
  { path: "/forecast", title: "Forecast" },
  { path: "/teams", title: "Teams" },
  { path: "/settings", title: "Settings" },


];

const router = createBrowserRouter([
  ...routes.map(({ path, title }) => ({
    path,
    element: <PlaceholderPage title={title} />,
  })),
  {
    path: "*",
    element: <PlaceholderPage title="404 - Page Not Found" />,
  },
]);

export default router;

