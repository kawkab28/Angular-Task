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
import { Observable, of, tap, retry, catchError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private usersCache: any[] | null = null;

  // NEW → Cache individual users
  private userCache = new Map<number, any>();

  // NEW → Central API URL
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<any[]> {

    // Return cached users if already loaded
    if (this.usersCache) {
      return of(this.usersCache);
    }

    return this.http.get<any[]>(this.apiUrl).pipe(

      retry(2),

      // Store result in cache
      tap(users => {
        this.usersCache = users;

        // ALSO cache each user individually
        users.forEach(user => {
          this.userCache.set(user.id, user);
        });
      }),

      catchError(error => {
        console.error('API Error:', error);
        return of(this.usersCache ?? []);
      })
    );
  }

  getUserById(id: number): Observable<any> {

    //  NEW → Check individual cache first
    const cachedUser = this.userCache.get(id);

    if (cachedUser) {
      return of(cachedUser);
    }

    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(

      retry(2),

      //  NEW → Store user in cache
      tap(user => {
        if (user) {
          this.userCache.set(id, user);
        }
      }),

      catchError(error => {
        console.error('User load error:', error);
        return of(null);
      })
    );
  }

}


