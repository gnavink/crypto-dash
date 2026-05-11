const SortSelector = ({sortBy, onSortChange}) => {
    return (  
        <div className="controls">
            <label htmlFor="sort">Sort By:</label>
            <select id="id" value={sortBy} 
                    onChange={(e) => onSortChange(e.target.value)}
            >
                <option value="market_cap_desc">Market Cap (High To Low)</option>
                <option value="market_cap_asc">Market Cap (Low To High)</option>
                <option value="volume_desc">Volume (High To Low)</option>
                <option value="volume_asc">Volume (Low To High)</option>
                <option value="id_desc">Id (Descending)</option>
                <option value="id_asc">Id (Ascending)</option>
            </select>
        </div>
    );
}
 
export default SortSelector;