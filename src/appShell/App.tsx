import { NavLink, Outlet } from "react-router-dom";
import "../index.scss";
import styles from "./AppShell.module.scss";

export const App = () => {
    return (
        <section className={styles["app-shell"]}>
            <header role="banner" className={styles.header}>
                <h1 className={styles.headline}>
                    Redcare Pharmacy{" "}
                    <span className={styles["headline-claim"]}>
                        Trending Github Repositories
                    </span>
                </h1>
                <nav className={styles.nav} aria-label="primary">
                    <ul className={styles.tabs}>
                        <li className={styles.tabItem}>
                            <NavLink
                                to="/"
                                className={({ isActive, isPending }) =>
                                    `${styles.tabLink} ${isPending ? styles.pending : ""} ${isActive ? styles.active : ""}`
                                }
                            >
                                📈 Trending Repositories
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="/starred"
                                className={({ isActive, isPending }) =>
                                    `${styles.tabLink} ${isPending ? styles.pending : ""} ${isActive ? styles.active : ""}`
                                }
                            >
                                ⭐️ Starred Repositories
                            </NavLink>
                        </li>
                    </ul>
                </nav>
            </header>

            <main id="main" className={styles.main} role="main">
                <Outlet />
            </main>

            <footer className={styles.footer} role="contentinfo">
                <small>
                    © 2025{" "}
                    <a href="https://github.com/KayDrechsler">Kay Drechsler</a>{" "}
                    for{" "}
                    <a href="https://www.redcare-pharmacy.com/de/about-us">
                        Redcare Pharmacy
                    </a>
                </small>
            </footer>
        </section>
    );
};
