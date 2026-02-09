// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable, of, tap } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class UserService {

//   private cache = new Map<number, any>();

//   constructor(private http: HttpClient) {}

//   getUsers(page: number): Observable<any> {

//     if (this.cache.has(page)) {
//       return of(this.cache.get(page));
//     }

//     return this.http
//       .get(`https://reqres.in/api/users?page=${page}`)
//       .pipe(
//         tap(data => this.cache.set(page, data))
//       );
//   }

//   getUserById(id: number): Observable<any> {
//     return this.http.get(`https://reqres.in/api/users/${id}`);
//   }
// }
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) {}   // ✅ FIXED

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(
      'https://jsonplaceholder.typicode.com/users'
    );
  }

  getUserById(id: number): Observable<any> {
    return this.http.get<any>(
      `https://jsonplaceholder.typicode.com/users/${id}`
    );
  }
}


