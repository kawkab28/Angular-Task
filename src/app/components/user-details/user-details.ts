import { Component, OnInit } from '@angular/core';
import { ActivatedRoute,RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-user-details',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './user-details.html',
  styleUrls: ['./user-details.scss'],
})
export class UserDetailsComponent implements OnInit {

  user: any;

  constructor(
    private route: ActivatedRoute,
    private userService: UserService
  ) {}

  ngOnInit(): void {

    // Listen to route parameter
    this.route.paramMap.subscribe(params => {

      const id = Number(params.get('id'));

      // Call API using service
      this.userService.getUserById(id)
        .subscribe(res => {
          this.user = res;
        });

    });

  }

}
