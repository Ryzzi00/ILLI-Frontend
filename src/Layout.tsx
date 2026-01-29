import { Header } from "./components/layout/Header/Header";
import { Footer } from "./components/layout/Footer/Footer";

import { Outlet } from "react-router";

export const Layout = () => {
    return (
        <div>
            <Header />

            <main className="container text-center mx-auto">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}