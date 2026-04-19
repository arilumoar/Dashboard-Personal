import { Header } from "../components/header"
import { Sidebar } from "../components/sidebar"
import { Outlet } from "react-router-dom"
import '../index.css'


export const Dashboard = () => {
    return(
        <>
            <Header/>
            <div className="layout">
                <Sidebar/>

                <main>
                    <Outlet/>
                </main>
            </div>
        </>
    )
}