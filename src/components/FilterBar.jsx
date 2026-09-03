import CustomSelect from "./CustomSelect";

const FilterBar = ({ filter, onFilterChange }) => {
  return (
    <div className="filter-bar">
      <label htmlFor="filter-status" className="filter-label">Filter:</label>
      <CustomSelect
        value={filter}
        onChange={onFilterChange}
        options={[
          { value: 'all', label: 'All' },
          { value: 'active', label: 'Active' },
          { value: 'todo', label: 'To Do' },
          { value: 'inprogress', label: 'In Progress' },
          { value: 'done', label: 'Done' },
          { value: 'overdue', label: 'Overdue' },
        ]}
      />
    </div>
  );
}

export default FilterBar;