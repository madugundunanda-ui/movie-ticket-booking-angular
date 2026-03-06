import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Movie, MovieFilter } from '../models/models';

@Injectable({ providedIn: 'root' })
export class MovieService {
  private apiUrl = 'http://localhost:3000';

  private staticMovies: Movie[] = [
    { id:1, title:'Kalki 2898 AD', genre:['Sci-Fi','Action','Mythology'], language:'Telugu', duration:181, rating:8.5,
      description:'Set in the distant future of 2898 AD, this epic sci-fi drama reimagines the Hindu mythological concept of Kalki — the tenth and final avatar of Vishnu. A dystopian world, ancient prophecies, and jaw-dropping visual spectacle come together.',
      cast:['Prabhas','Deepika Padukone','Amitabh Bachchan','Kamal Haasan','Disha Patani'],
      director:'Nag Ashwin', releaseDate:'2024-06-27',
      posterUrl:'https://upload.wikimedia.org/wikipedia/en/6/63/Kalki_2898_AD_film_poster.jpg',
      bannerUrl:'https://upload.wikimedia.org/wikipedia/en/6/63/Kalki_2898_AD_film_poster.jpg',
      price:350, status:'now_showing' },
    { id:2, title:'Pushpa 2: The Rule', genre:['Action','Thriller','Drama'], language:'Telugu', duration:179, rating:8.7,
      description:'The red sandalwood smuggler Pushpa Raj returns with a vengeance in this mega-sequel. More power, more action, and an even fiercer rivalry as Pushpa tightens his grip over the smuggling empire.',
      cast:['Allu Arjun','Rashmika Mandanna','Fahadh Faasil','Jagapathi Babu'],
      director:'Sukumar', releaseDate:'2024-12-05',
      posterUrl:'https://upload.wikimedia.org/wikipedia/en/5/5e/Pushpa2TheRulePoster.jpg',
      bannerUrl:'https://upload.wikimedia.org/wikipedia/en/5/5e/Pushpa2TheRulePoster.jpg',
      price:380, status:'now_showing' },
    { id:3, title:'Leo', genre:['Action','Thriller','Crime'], language:'Tamil', duration:164, rating:8.2,
      description:'A mild-mannered cafe owner in a hill station is forced to confront his violent past when a drug mafia targets him. Lokesh Kanagaraj delivers a stylish, high-octane action thriller.',
      cast:['Vijay','Trisha Krishnan','Sanjay Dutt','Arjun','Gautham Vasudev Menon'],
      director:'Lokesh Kanagaraj', releaseDate:'2023-10-19',
      posterUrl:'https://upload.wikimedia.org/wikipedia/en/1/10/Leo_2023_film_poster.jpg',
      bannerUrl:'https://upload.wikimedia.org/wikipedia/en/1/10/Leo_2023_film_poster.jpg',
      price:320, status:'now_showing' },
    { id:4, title:'Jailer', genre:['Action','Drama','Thriller'], language:'Tamil', duration:168, rating:8.3,
      description:'A retired jailer comes out of his peaceful life to investigate his son\'s murder, only to uncover a massive conspiracy. Rajinikanth commands the screen in this mass entertainer.',
      cast:['Rajinikanth','Mohanlal','Jackie Shroff','Tamannaah Bhatia','Shiva Rajkumar'],
      director:'Nelson Dilipkumar', releaseDate:'2023-08-10',
      posterUrl:'https://upload.wikimedia.org/wikipedia/en/1/12/Jailer_Tamil_film_poster.jpg',
      bannerUrl:'https://upload.wikimedia.org/wikipedia/en/1/12/Jailer_Tamil_film_poster.jpg',
      price:330, status:'now_showing' },
    { id:5, title:'2018', genre:['Drama','Disaster','Action'], language:'Malayalam', duration:152, rating:9.0,
      description:'Based on the catastrophic 2018 Kerala floods, this gripping survival drama showcases the heroism of ordinary people who risked everything to save their neighbours.',
      cast:['Tovino Thomas','Kunchacko Boban','Asif Ali','Lal','Vineeth Sreenivasan'],
      director:'Jude Anthany Joseph', releaseDate:'2023-05-05',
      posterUrl:'https://upload.wikimedia.org/wikipedia/en/d/d2/2018_Everyone_is_a_Hero_poster.jpg',
      bannerUrl:'https://upload.wikimedia.org/wikipedia/en/d/d2/2018_Everyone_is_a_Hero_poster.jpg',
      price:280, status:'now_showing' },
    { id:6, title:'KGF Chapter 2', genre:['Action','Drama','Crime'], language:'Kannada', duration:168, rating:8.4,
      description:'Rocky, now the undisputed king of the Kolar Gold Fields, faces a formidable new threat from Adheera, while the government and media close in.',
      cast:['Yash','Sanjay Dutt','Raveena Tandon','Srinidhi Shetty','Prakash Raj'],
      director:'Prashanth Neel', releaseDate:'2022-04-14',
      posterUrl:'https://upload.wikimedia.org/wikipedia/en/8/8b/KGF_Chapter_2_Poster.jpg',
      bannerUrl:'https://upload.wikimedia.org/wikipedia/en/8/8b/KGF_Chapter_2_Poster.jpg',
      price:350, status:'now_showing' },
    { id:7, title:'Jawan', genre:['Action','Thriller','Drama'], language:'Hindi', duration:169, rating:8.0,
      description:'A prison warden recruits a team of women to correct the wrongs in society while simultaneously being hunted by a relentless officer. Shah Rukh Khan delivers a dual role of a lifetime.',
      cast:['Shah Rukh Khan','Nayanthara','Vijay Sethupathi','Deepika Padukone'],
      director:'Atlee', releaseDate:'2023-09-07',
      posterUrl:'https://upload.wikimedia.org/wikipedia/en/7/7b/Jawan_film_poster.jpg',
      bannerUrl:'https://upload.wikimedia.org/wikipedia/en/7/7b/Jawan_film_poster.jpg',
      price:300, status:'now_showing' },
    { id:8, title:'Animal', genre:['Action','Drama','Crime'], language:'Hindi', duration:204, rating:7.8,
      description:'An intensely violent story of a son obsessed with earning his father\'s love and approval, who transforms into a ruthless, unstoppable force to protect his family.',
      cast:['Ranbir Kapoor','Anil Kapoor','Bobby Deol','Rashmika Mandanna'],
      director:'Sandeep Reddy Vanga', releaseDate:'2023-12-01',
      posterUrl:'https://upload.wikimedia.org/wikipedia/en/9/90/Animal_2023_film_poster.jpg',
      bannerUrl:'https://upload.wikimedia.org/wikipedia/en/9/90/Animal_2023_film_poster.jpg',
      price:320, status:'now_showing' },
    { id:9, title:'Oppenheimer', genre:['Biography','Drama','History'], language:'English', duration:180, rating:9.0,
      description:'The story of J. Robert Oppenheimer and his pivotal role in the development of the atomic bomb during World War II. Christopher Nolan\'s most ambitious and profound work yet.',
      cast:['Cillian Murphy','Emily Blunt','Matt Damon','Robert Downey Jr.','Florence Pugh'],
      director:'Christopher Nolan', releaseDate:'2023-07-21',
      posterUrl:'https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg',
      bannerUrl:'https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg',
      price:380, status:'now_showing' },
    { id:10, title:'Dune: Part Two', genre:['Sci-Fi','Adventure','Drama'], language:'English', duration:167, rating:8.8,
      description:'Paul Atreides unites with the Fremen of Arrakis on a path of revenge against the conspirators who destroyed his family. A breathtaking, visually transcendent sci-fi epic.',
      cast:['Timothée Chalamet','Zendaya','Rebecca Ferguson','Josh Brolin','Austin Butler'],
      director:'Denis Villeneuve', releaseDate:'2024-03-01',
      posterUrl:'https://upload.wikimedia.org/wikipedia/en/5/52/Dune_Part_Two_poster.jpeg',
      bannerUrl:'https://upload.wikimedia.org/wikipedia/en/5/52/Dune_Part_Two_poster.jpeg',
      price:380, status:'now_showing' },
    { id:11, title:'Manjummel Boys', genre:['Adventure','Drama','Thriller'], language:'Malayalam', duration:137, rating:8.9,
      description:'Based on a true incident, a group of friends from Manjummel go on a trip where one of them falls into the treacherous Guna Caves. An extraordinary tale of friendship and survival.',
      cast:['Soubin Shahir','Sreenath Bhasi','Chidambaram','Balu Varghese'],
      director:'Chidambaram', releaseDate:'2024-02-22',
      posterUrl:'https://upload.wikimedia.org/wikipedia/en/7/72/Manjummel_Boys_Poster.jpg',
      bannerUrl:'https://upload.wikimedia.org/wikipedia/en/7/72/Manjummel_Boys_Poster.jpg',
      price:260, status:'now_showing' },
    { id:12, title:'Vikrant Rona', genre:['Action','Mystery','Fantasy'], language:'Kannada', duration:147, rating:7.6,
      description:'A super cop is stationed in a remote, rain-lashed village terrorised by a faceless supernatural force. Part action spectacle, part whodunit mystery.',
      cast:['Kichcha Sudeepa','Jacqueline Fernandez','Nirup Bhandari','Neetha Ashok'],
      director:'Anup Bhandari', releaseDate:'2022-07-28',
      posterUrl:'https://upload.wikimedia.org/wikipedia/en/7/77/Vikrant_Rona_poster.jpg',
      bannerUrl:'https://upload.wikimedia.org/wikipedia/en/7/77/Vikrant_Rona_poster.jpg',
      price:280, status:'coming_soon' }
  ];

  constructor(private http: HttpClient) {}

  getMovies(): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${this.apiUrl}/movies`).pipe(
      catchError(() => of(this.staticMovies))
    );
  }

  getMovieById(id: number): Observable<Movie> {
    return this.http.get<Movie>(`${this.apiUrl}/movies/${id}`).pipe(
      catchError(() => {
        const movie = this.staticMovies.find(m => m.id === id);
        return movie ? of(movie) : throwError(() => new Error('Movie not found'));
      })
    );
  }

  filterMovies(filter: MovieFilter): Observable<Movie[]> {
    return this.getMovies().pipe(
      map(movies => movies.filter(movie => {
        if (filter.genre && !movie.genre.includes(filter.genre)) return false;
        if (filter.language && movie.language !== filter.language) return false;
        if (filter.rating && movie.rating < filter.rating) return false;
        if (filter.status && movie.status !== filter.status) return false;
        if (filter.searchQuery) {
          const q = filter.searchQuery.toLowerCase();
          return movie.title.toLowerCase().includes(q) ||
                 movie.description.toLowerCase().includes(q) ||
                 movie.cast.some(c => c.toLowerCase().includes(q));
        }
        return true;
      }))
    );
  }

  getGenres(): Observable<string[]> {
    return this.getMovies().pipe(map(movies => {
      const g = new Set<string>();
      movies.forEach(m => m.genre.forEach(x => g.add(x)));
      return Array.from(g).sort();
    }));
  }

  getLanguages(): Observable<string[]> {
    return this.getMovies().pipe(map(movies => [...new Set(movies.map(m => m.language))].sort()));
  }
}
