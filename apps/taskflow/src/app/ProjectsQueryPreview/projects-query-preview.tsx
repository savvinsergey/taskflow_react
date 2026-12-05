import { useGetProjectsQuery } from '../api/projects-api-slice';
import {Button} from "../ui/Button/button";
import {useState} from "react";
import {useDebouncedValue} from "../hooks/user-debounced-value";


export function ProjectsQueryPreview() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebouncedValue(search, 300);

  const {
    //data: projects = [],
    currentData: currentProjects = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetProjectsQuery({
    search: debouncedSearch.trim().toLowerCase(),
  });

  const activeProjects = currentProjects.filter(
    (project) => project.status === 'active'
  );

  return (
    <section>
      <h2>Проекты: RTK Query</h2>

      <label>
        Поиск проектов
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </label>

      <Button
        disabled={isFetching}
        onClick={() => void refetch()}
      >
        {isError ? 'Повторить' : 'Обновить'}
      </Button>

      {isFetching && (
        <p role="status">
          {isLoading ? 'Загрузка списка…' : 'Обновляем список…'}
        </p>
      )}
      {isError && (
        <p role="alert">Не удалось загрузить актуальный список</p>
      )}

      {activeProjects.length > 0 ? (
        <ul>
          {activeProjects.map((project) => (
            <li key={project.id}>{project.name}</li>
          ))}
        </ul>
      ) : (
        !isFetching && !isError && <p>Проекты не найдены</p>
      )}
    </section>
  );
}
