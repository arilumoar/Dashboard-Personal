import { useState, useEffect } from "react";
import styles from '../styles/addTodo.module.css'
import { SquarePen } from "lucide-react";
import { EditTodo} from "./editTodo";

export function ModifyTodo (tarea) {

    const [tareas, setTareas] = useState([]);
    const [tareaEditandoId, setTareaEditantoId] = useState(null)
    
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
        }, []);


    const actualizarTarea = (tareaActualizada) => {
        setTareas((prevTareas) =>
            prevTareas.map((tarea) => {
                if (tarea.id === tareaActualizada.id) {
                    return tareaActualizada;
                }
                return tarea;
            })
        );
        setTareaEditantoId(null);
    };

    return (
        <div className={styles.addTodocontainer}>
            <h1>MODIFICA TUS TAREAS AQUI</h1>
        
            {tareas.length > 0 ? (
                <ul className={styles.tareas}>
                    {tareas.map((tarea) => (
                        <li className={styles.tarea} key={tarea.id}>
                            <span>{tarea.text} {tarea.completed ? "✅" : "❎"}</span>
                            <SquarePen onClick={() => setTareaEditantoId(tarea.id)} size={20} />
                            
                            {
                                tareaEditandoId === tarea.id && (
                                    <EditTodo
                                        tarea={tarea}
                                        onEditarTarea={actualizarTarea}
                                        onCancelar={() => setTareaEditantoId(null)}
                                    />
                                )
                            }
                        </li>
                    ))}
                </ul>
            ) : (
                <div className={styles.sinTareas}>
                    <p>Por el momento no tienes tareas para editar</p>
                </div>
            )}
        </div>
    )
}