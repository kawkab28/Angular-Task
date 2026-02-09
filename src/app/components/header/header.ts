import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Subject, debounceTime, switchMap } from 'rxjs';
import { UserService } from '../../services/user';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class Header implements OnInit {

  searchResult: any = null;

  // RxJS subject to track typing
  private searchSubject = new Subject<number>();

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {

    // Wait before calling API (debounce)
    this.searchSubject.pipe(
      debounceTime(400),
      switchMap(id => this.userService.getUserById(id))
    ).subscribe(user => {
      this.searchResult = user;
    });

  }

  //  Called when user types
  searchUser(event: Event): void {

    const input = event.target as HTMLInputElement;
    const id = Number(input.value);

    if (!id) {
      this.searchResult = null;
      return;
    }

    this.searchSubject.next(id);
  }

  //  Navigate to details page
  goToUser(id: number): void {
    this.router.navigate(['/user', id]);
  }

}

