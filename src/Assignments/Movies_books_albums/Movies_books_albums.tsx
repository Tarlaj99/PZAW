import { useState, useRef, type Key, use, type ReactElement } from 'react';
import { Voila_songs , Green_Day_songs} from '../../Album_songs.ts';
import '../../App.css'

interface movie_props {
  img: string,
  title: string,
  date: number,
  rating: number
}
interface book_props {
  cover: string,
  title: string,
  year: number,
  pages: number
}
interface album_props {
  cover : string,
  title: string,
  artist : string,
  genre : string,
  year: number,
  songs : {name: string, duration: string}[]
}

function Movie({img, title, date, rating} : movie_props){
  return(
    <div className='container'>
      <img src={img} alt={title} style={{width: '300px'}}/>
      <div>
        <h1>{title}</h1>
        <p>{date}</p>
        <p><b>{rating} / 10</b></p>

        <h1 style={{color: 'green'}}>{rating >= 8 ? 'Polecany' : ''}</h1>

        <button onClick={() => console.log(`Tytuł filmu: ${title}`)}>Pokaż szczegóły</button>
      </div>
    </div>
  )
}

function Book({cover, title, year, pages} : book_props){
  return(
    <div className='container'>
      <img src={cover} alt={title} />
      <h1>{title}</h1>

      <h1 style={{color: 'gold'}}>{year < 2000 ? 'Klasyk' : ''}</h1>
      
      <p>{year}</p>
      <p>Pages: {pages}</p>
    </div>
  )
}
function Album({cover, title, artist, genre, year, songs} : album_props){
  return(
    <div className="album">
      <img src={cover} />
      
      <div className="data">
        <h1>{title}</h1>
        <h2>{artist}</h2>
        <h3>{genre}</h3>
        <p>{year}</p>
      </div>
      {
        songs.length === 0 ?
        songs.map((e,i) => (
          <li key={i} onClick={() => handleSongClick(title, e.name)}>{e.name} : {e.duration}</li>
        ))
        :
        "Brak utworów"
      }
    </div>
  )
}
function handleSongClick(title, song){
  console.log(`Wybrano utwór: ${song} z ${title}`)
}

export default function Gallery() {

  const [movie_search, setMovie_search] = useState<string>('');
  const [book_search, setBook_search] = useState<string>('');
  const [album_search, setAlbum_search] = useState<string>('');
  const [show_categories, set_show_categories] = useState({movies: true, books: true, albums: true});

  // movies
  const movies: movie_props[] = [
    {
      title: "Matrix",
      date: 2026,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsUyob1nsYqWJ9N7nXkJoEqFAP7Z17qnBIM8nsOhh74g&s=10",
      rating: 8
    },
    {
      title: "Star Wars I: The Phantom Menace",
      date: 2030,
      img: "https://thumb.wikimedia.org/wikipedia/en/thumb/4/40/Star_Wars_Phantom_Menace_poster.jpg/250px-Star_Wars_Phantom_Menace_poster.jpg",
      rating: 10
    },
    {
      title: "Taxi 3",
      date: 2003,
      img: "https://fwcdn.pl/fpo/41/98/34198/7518096_1.3.jpg",
      rating: 4
    },
  ];
  // books
  const books: book_props[] = [
    {
      cover: "https://m.media-amazon.com/images/I/81k3bgJ2EhL.jpg",
      title: "A Court of Thorns and Roses",
      year: 2015,
      pages: 419,
    },
    {
      cover: "https://m.media-amazon.com/images/I/91dQRqjWTbL._AC_UF1000,1000_QL80_.jpg",
      title: "The Cruel Prince",
      year: 2018,
      pages: 384,
    },
    {
      cover: "https://m.media-amazon.com/images/I/81sRNRNMvQL.jpg",
      title: "Powerless",
      year: 2023,
      pages: 502,
    },
  ];

  // albums
  const albums: album_props[] = [
    {
      cover:
        "https://cdn-images.dzcdn.net/images/cover/95c2f4ac6743a0ba3ccea71e8f47c4e8/1900x1900-000000-80-0-0.jpg",
      title: "Happy Never After",
      artist: "VOILÀ",
      genre: "Pop/rock",
      year: 2022,
      songs: Voila_songs,
    },
    {
      cover: "https://m.media-amazon.com/images/I/71ISQcvY70L.jpg",
      title: "Revolution Radio",
      artist: "Green Day",
      genre: "Southern Pop Punk",
      year: 2016,
      songs: Green_Day_songs,
    },
  ];
  return (
  <div className='appear'>
    <label htmlFor="movie-search">movie-search</label>
    <input type="text" id={'movie-search'} onChange={(event) => setMovie_search(event.target.value)}/>
    <div className='grid'>
      <h1 className='categoryHeader' onClick={() => set_show_categories({...show_categories, movies: !show_categories.movies})}>Filmy</h1>
      {
      show_categories.movies 
      ?  //                                                                                         Added sort here:
        movies.filter((movie) =>  movie.title.toLowerCase().includes(movie_search.toLowerCase())).sort((a,b) => a.title.localeCompare(b.title, 'pl')).map((e) => (
          <Movie title={e.title} date={e.date} img={e.img} rating={e.rating}/>
        ))
      :
        null
      }
    </div>

    <label htmlFor="book-search">book-search</label>
    <input type="text" id={'book-search'} onChange={(event) => setBook_search(event.target.value)}/>
    <div className="grid">
      <h1 className='categoryHeader' onClick={() => set_show_categories({...show_categories, books: !show_categories.books})}>Books</h1>
      { 
        show_categories.books 
        ?//                                                                                  Added sort here:
          books.filter((book) => book.title.toLowerCase().includes(book_search.toLowerCase())).sort((a,b) => b.year - a.year).map((e) => (
            <Book cover={e.cover} title={e.title} year={e.year} pages={e.pages}/>
          ))
        :
         null
      }
    </div>
    <label htmlFor="album-search">album-search</label>
    <input type="text" id={'album-search'} onChange={(event) => setAlbum_search(event.target.value)}/>
    <div className="grid appear">
      <h1 className='categoryHeader' onClick={() => set_show_categories({...show_categories, albums: !show_categories.albums})}>Albumy</h1>
      {
      show_categories.albums 
      ?
        albums.filter((album) => album.title.toLowerCase().includes(album_search.toLowerCase())).map((e) => (
          <Album cover={e.cover} title={e.title} artist={e.artist} genre={e.genre} year={e.year} songs={e.songs}/>
        ))
      :
        null
      }
    </div>

    <div className='grid appear'>
      <h1>Filmy po 2010:
        {
          movies.filter((movie) => movie.date > 2010).map((e) => (
            <Movie title={e.title} date={e.date} img={e.img} rating={e.rating}/>
          ))
        }
      </h1>
    </div>

    <div className="grid appear" style={{marginTop: '2300px'}}>
      <h1>Album zawierający najwięcej utworów: <br /><br />
      {
        albums.sort((a,b) => b.songs.length - a.songs.length)[0].title
      }
      </h1>
    </div>
  </div>
  )
}