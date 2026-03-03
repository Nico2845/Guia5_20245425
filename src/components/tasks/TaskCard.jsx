import { Link } from 'react-router-dom';
import { updateTask, deleteTask } from '../../services/taskService';
import { CATEGORIES } from '../../utils/constants';
import { getDueDateLabel, isOverdue } from '../../utils/dateHelper';

export default function TaskCard({ task }) {
    const category = CATEGORIES.find(c => c.id === task.category);

    const handleToggleComplete = async (e) => {
        e.preventDefault();
        await updateTask(task.id, { completed: !task.completed });
    };

    const handleDelete = async (e) => {
        e.preventDefault();
        if (window.confirm('¿Estás seguro de eliminar esta tarea?')) {
            await deleteTask(task.id);
        }
    };

    const dueDateLabel = getDueDateLabel(task.dueDate);
    const overdue = isOverdue(task.dueDate, task.completed);

    return (
        <Link to={`/tasks/${task.id}`} className="block">
            <div
                className={`card hover:shadow-lg transition-shadow ${task.completed ? 'opacity-60' : ''
                    } ${overdue ? 'border-2 border-red-500' : ''}`}
            >
                <div className="flex items-start justify-between gap-4">

                    {/* Contenido principal */}
                    <div className="flex-1 min-w-0">

                        {/* Título */}
                        <h3 className={`text-lg font-semibold text-gray-800 truncate ${task.completed ? 'line-through text-gray-500' : ''
                            }`}>
                            {task.title}
                        </h3>

                        {/* Descripción */}
                        {task.description && (
                            <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                                {task.description}
                            </p>
                        )}

                        {/* Badges: categoría, estado y fecha */}
                        <div className="flex flex-wrap gap-2 mt-3">
                            {category && (
                                <span className={`px-2 py-1 rounded-full text-xs font-medium bg-${category.color}-100 text-${category.color}-800`}>
                                    {category.label}
                                </span>
                            )}

                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${task.completed
                                ? 'bg-green-100 text-green-800'
                                : 'bg-yellow-100 text-yellow-800'
                                }`}>
                                {task.completed ? 'Completada' : 'Pendiente'}
                            </span>

                            {dueDateLabel && (
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${overdue
                                    ? 'bg-red-100 text-red-800'
                                    : 'bg-blue-100 text-blue-800'
                                    }`}>
                                    {dueDateLabel}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Botones de acción */}
                    <div className="flex flex-col gap-2 shrink-0">
                        <button
                            onClick={handleToggleComplete}
                            className={task.completed ? 'btn-secondary' : 'btn-primary'}
                        >
                            {task.completed ? 'Pendiente' : 'Completar'}
                        </button>
                        <button
                            onClick={handleDelete}
                            className="btn-danger"
                        >
                            Eliminar
                        </button>
                    </div>

                </div>
            </div>
        </Link>
    );
}