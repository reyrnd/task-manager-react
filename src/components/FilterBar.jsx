const FilterBar = ({ filter, onFilterChange }) => {
  return (
    <div className="filter-bar">
      <label htmlFor="filter-status" className="filter-label">Filter:</label>
      <select id="filter-status" className="filter-select" value={filter} onChange={onFilterChange}>
        <option value="all">All</option>
        <option value="todo">To Do</option>
        <option value="inprogress">In Progress</option>
        <option value="done">Done</option>
      </select>
    </div>
  );
}

export default FilterBar;