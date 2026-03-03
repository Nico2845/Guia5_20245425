import { useAuthStore } from '../../store/authStore';
import { useTaskStore } from '../../store/taskStore';
import { useTasks } from '../../hooks/useTasks';
import TaskFilters from '../../components/tasks/TaskFilters';
import TaskList from '../../components/tasks/TaskList';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import SearchBar from '../../components/tasks/SearchBar';

export default function Dashboard() {
    const user = useAuthStore((state) => state.user);
    const { tasks, currentFilter, currentCategory, loading, searchQuery } = useTaskStore();

    // Hook que se suscribe a las tareas en tiempo real
    useTasks();

    // Aplicar filtros seleccionados
    const filteredTasks = tasks.filter((task) => {
        if (currentFilter === 'completed' && !task.completed) return false;
        if (currentFilter === 'pending' && task.completed) return false;
        if (currentCategory !== 'all' && task.category !== currentCategory) return false;

        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            const coincideTitulo = task.title.toLowerCase().includes(query);
            const coincideDesc = task.description?.toLowerCase().includes(query);

            if (!coincideTitulo && !coincideDesc) return false;
        }

        return true;
    });

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <div className="max-w-7xl mx-auto p-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                    Bienvenido, {user?.displayName || 'Usuario'}
                </h1>
                <p className="text-gray-600 mt-2">
                    Tienes {tasks.filter(t => !t.completed).length} tareas pendientes
                </p>
            </div>
            <SearchBar />
            <TaskFilters />
            <TaskList tasks={filteredTasks} />
        </div>
    );
}
