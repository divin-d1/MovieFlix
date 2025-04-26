import React from 'react'

const Search = ({searchTerm, setSearchTerm}) => {
  return (
    <div className="search">
        <div>
            <img src="../../public/search.svg" alt="search icon" />
            <input type="text" 
            placeholder='Search for movies'
            value={searchTerm}
            // make a research on this 
            onChange={(e)=>{setSearchTerm(e.target.value)}} 
            />
        </div>
    </div>
  )
}

export default Search