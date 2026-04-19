import { useState, useEffect } from "react";
import styles from '../styles/addTodo.module.css'
import { SquarePen } from "lucide-react";

export const EditTodo = ({tarea, onEditarTarea, onCancelar}) => {
    const [textoEditado, setTextoEditado] = useState(tarea.text || "");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(`http://localhost:3000/tareas/${tarea.id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({text: textoEditado})
            }
            );

            if(!response.ok) {
                throw new Error("Error http");
            }

            const tareaActualizada = await response.json()
            onEditarTarea(tareaActualizada)
            onCancelar();
        } catch (error) {
            console.error(error)
        }
    };

    return (
        <form onSubmit={handleSubmit} className={styles.editFormContainer} >
            <input type="text" value={textoEditado} className={styles.editForm} onChange={(e) => {
                setTextoEditado(e.target.value)
            }} />
        
            <button type="submit" className={styles.saveButton}>Guardar</button>
            <button type="button" onClick={onCancelar} className={styles.cancelButton}>Cancelar</button>
        </form>
    )
}