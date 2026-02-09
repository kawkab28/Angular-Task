import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.scss']
})
export class UserListComponent implements OnInit {

  users: any[] = [];
  page = 1;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  // loadUsers(): void {
  //   this.userService.getUsers(this.page)
  //     .subscribe(res => {
  //       this.users = res.data;
  //     });
  // }
  loadUsers(): void {
    this.userService.getUsers()
     .subscribe(users => {
      console.log('Users:', users);
      this.users = users;
     });
  }

}
