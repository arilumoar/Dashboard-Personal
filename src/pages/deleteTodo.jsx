import styles from '../styles/addTodo.module.css'
import { useState, useEffect } from 'react';
import { Trash } from 'lucide-react';


export function DeleteTodo () {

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
        }, []);

        const actualizarNota = (notaActualizada) => {
            setNotas((prevNotas) => 
                prevNotas.map((nota) => {
                    if (nota.id === notaActualizada.id) {
                        return notaActualizada;
                    }
                    return nota; 
                })
            );
            setNotaEditantoId(null);
        };



        const eliminarTarea = (id) => {
            setTareas(tareas.filter(tarea => tarea.id !== id));

            fetch(`http://localhost:3000/tareas/${id}`, {
                method: "DELETE",

            })

            .then(response => {
                if(!response.ok) {
                    throw new Error("Error http:")
                }
                console.log("Nota eliminada correctamente")
            })
            .catch(error => console.error(error))
        }

    return (
        <>
            <div className={styles.addTodocontainer}>
                <h1>ELIMINA TUS TAREAS AQUI</h1>
        
                {tareas.length > 0 ? (
                    <ul className={styles.tareas}>
                        {tareas.map((tarea) => (
                            <li className={styles.tarea} key={tarea.id}>
                                <span>{tarea.text} {tarea.completed ? "✅" : "❎"}</span>
                                <Trash onClick={() => eliminarTarea(tarea.id)} size={20} />
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className={styles.sinTareas}>
                        <p>Por el momento no tienes tareas para eliminar</p>
                    </div>
                )}
            </div>
        </>
    )
}