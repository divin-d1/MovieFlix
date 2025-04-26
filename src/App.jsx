import React, { useEffect, useState } from 'react'
import { useDebounce } from 'react-use';
import Search from './components/Search'
import Spinner from './components/Spinner';
import MovieCard from './components/MovieCard';

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

const App = () => {
  const[searchTerm,setSearchTerm] = useState("")
  const[errorMessage,setErrorMessage] = useState("")
  const[movieList,setMovieList] = useState([]);
  const[isLoading,setIsLoading] = useState(false);
  const[debounceSearchTerm,setDebounceSearchTerm] = useState('')

  useDebounce(()=>{
    setDebounceSearchTerm(searchTerm), 500
  },[searchTerm])

  const fetchMovies = async(query ='')=>{
    setIsLoading(true)
    try {
      const endpoint = query ? `${API_BASE_URL}/search/movie?query= ${encodeURIComponent(query)}`:
      `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`

      const response = await fetch(endpoint,API_OPTIONS)
      if(!response.ok){
        throw new Error("Failed to fetch data")
      }
      const data = await response.json()
      if(data.Response === 'False'){
        setErrorMessage(data.Error)
        setMovieList([])
      }else{
        setMovieList(data.results || [] )
      }
    } catch (error) {
      setErrorMessage(`An error occured when fetching data ${error}`)
    }
    finally{
      setIsLoading(false)
    }
  }
  useEffect( ()=>{
    fetchMovies(debounceSearchTerm);
  },[debounceSearchTerm]);
  return (
    <main>
      <div className="pattern"/>

      <div className="wrapper">
        <header>
          <img src="../public/hero.png" alt="Hero image" />
          <h1>Find <span className="text-gradient">Movies</span> you'll enjoy without hustle</h1>
        </header>
        < Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </div>

      <section className='all-movies'>
        <h2 className="m-[20px]">All movies</h2>
        <p className='text-red-500'>{errorMessage}</p>
        {
        isLoading ? (
          <Spinner/>
         ) :
          (<ul>
          {movieList.map((movie)=>(
           <MovieCard key={movie.id} movie={movie}/>
          ))}
        </ul>)
        }
      </section>
    </main>
  )
}

export default App