import { Routes, Route } from "react-router-dom"
import { Dashboard } from "../layout/dashboard"
import { Home } from "../pages/home"
import { AddTodo } from "../pages/addTodo"
import { DeleteTodo } from "../pages/deleteTodo"
import { ModifyTodo } from "../pages/modifyTodo"
import { TotalTodo } from "../pages/totalTodo"

export const Router = () =>{ 
    return (
        <Routes>
            <Route path="/" element={<Dashboard/>}>
                <Route index element={<Home/>} />
                <Route path="add" element={<AddTodo/>} />
                <Route path="delete" element={<DeleteTodo/>} />
                <Route path="modify" element={<ModifyTodo/>}/>
                <Route path="total" element={<TotalTodo/>} />
            </Route>
        </Routes>
    )
}