import { useState, useEffect } from "react";
import styles from '../styles/addTodo.module.css'
import { Plus } from "lucide-react";

export function AddTodo () {

    const [tareas, setTareas] = useState([]);
    const [textTarea, setTextTarea] = useState("")


    const handleSubmit = (event) => {
        event.preventDefault()
        if (textTarea === "") {
            console.log("No se puede agregar notas")
            return;
        }

        const newTarea = {
            text: textTarea,
            completed: false
        }

        fetch("http://localhost:3000/tareas", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
                },
            
            body: JSON.stringify(newTarea)
            })
        .then(response => response.json())
        .then(data => {
            setTareas([data]);
            setTextTarea("")
        })
    }

    const handleChange = (e) => {
        setTextTarea(e.target.value)
    }

    return (
        <>
            <div className={styles.addTodocontainer}>
                <h1>AGREGA TUS TAREAS AQUI</h1>
                <div className={styles.formcontainer}>
                    <form onSubmit={handleSubmit}>
                        <input type="text" name="tarea" id="tarea" value={textTarea} onChange={handleChange} />

                        <button>
                            <Plus size={16} color="#ffffff" />
                        </button>
                    </form>
                </div>

                <div className={styles.tareasAgregada}>
                    {tareas.map((t) => (
                        <div key={t.id} className={styles.tareaAgregada}>
                            <h4>La tarea que agregaste es:</h4>
                            {t.text}
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}