import styles from '../styles/addTodo.module.css'
import { useState, useEffect } from 'react';

export const TotalTodo = () => {

    const [tareas, setTareas] = useState([]);
    
        useEffect(() => {
    
            const fetchData = async () => {
                try {
                    const response = await fetch("http://localhost:3000/tareas");
                    
                    if (!response.ok) {
                        throw new Error ('Error http:')
                    }
    
                    const data = await response.json();
                    setTareas(data);
                    console.log("NOTAS CARGADAS")
                } catch (error) {
                    console.log(error)
                }
            };
    
            fetchData();
        }, [])

    return (
        <>
            <div className={styles.addTodocontainer}>
                <h1>MIRA TODAS TUS TAREAS AQUI</h1>
                <ul className={styles.tareas}>
                    {tareas.map((tarea) => (
                        <li className={styles.tarea} key={tarea.id}>
                            {tarea.text} {tarea.completed ? "✅" : "❎"}
                        </li>
                    ))}
                </ul>
            </div>
        </>
    )
}