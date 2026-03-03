import { useTaskStore } from '../../store/taskStore';

export default function SearchBar() {
    const { searchQuery, setSearchQuery } = useTaskStore();

    return (
        <div className="mb-6">
            <div className="flex flex-col gap-2">
                <label >
                    Buscar tareas
                </label>
                <div className="flex gap-2">
                    <input
                        type="text"
                        className="input-field"
                        placeholder="Escribe el título o descripción..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />

                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            className="btn-secondary"
                        >
                            Limpiar
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}