import CoinCard from "../components/CoinCard"
import LimitSelector from "../components/LimitSelector";
import LimitFilter from "../components/LimitFilter";
import SortSelector from "../components/SortSelector";
import Spinner from "../components/Spinner";

const HomePage = ({coins,loading,error,limit,setLimit,
                  filter,setFilter,sortBy,setSortBy}) => {
    
    const filteredCoins = coins.filter((coin) => {
            return coin.name.toLowerCase().includes(filter.toLowerCase()) ||
            coin.symbol.toLowerCase().includes(filter.toLowerCase()) 
  })
  .slice()
  .sort((a, b) => {
    switch(sortBy) {
      case 'market_cap_desc':
        return b.market_cap - a.market_cap
      case 'market_cap_asc':
        return a.market_cap - b.market_cap
      case 'volume_desc':
        return b.total_volume - a.total_volume
      case 'volume_asc':
        return a.total_volume - b.total_volume  
      case 'id_desc':
        return b.id - a.id
      case 'id_asc':
        return a.id - b.id
    }
  })

  return (
      <div>
      <h1>Crypto dash</h1>
      {loading && <Spinner color="white" />}
      {error && <div className="error"> {error}</div> }

      <div className="top-controls">
        <LimitFilter filter={filter} onFilterChange={setFilter} />
        <LimitSelector limit={limit}
                     onLimitChange={setLimit} />
        <SortSelector sortBy={sortBy} onSortChange={setSortBy}/>
      </div>

      {!loading && !error && (
        <main className="grid">
          { filteredCoins.length > 0 ? (filteredCoins.map((coin) => (
            < CoinCard key={coin.id} coin={coin}/>            
          )) ) : (
            <p>No matching coins</p>
          ) }
        </main>
      )}
    </div>
  ) 
}

export default HomePage;