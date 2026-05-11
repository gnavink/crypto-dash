const LimitFilter = ({filter, onFilterChange}) => {
    return (  
        <div className="filter">
            <input type="text" value={filter}
                   placeholder="type coin name or symbol"
                   onChange={ (e) => onFilterChange(e.target.value)}
            />                   
        </div>
    );
}
 
export default LimitFilter;