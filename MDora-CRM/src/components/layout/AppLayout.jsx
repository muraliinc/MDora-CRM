import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";

import styles from "./AppLayout.module.css";


function AppLayout(){

    return (
        <div className={styles.AppLayout}>
      {/* Left navigation */}
      <Sidebar />

      {/* Main application area */}
      <div className={styles.MainArea}>
        <Header />

        {/* Current route renders here */}
        <main className={styles.PageContent}>
          <Outlet />
        </main>
      </div>
    </div>
    )      
}

export default AppLayout;