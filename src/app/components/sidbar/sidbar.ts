import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-sidbar',
  imports: [],
  templateUrl: './sidbar.html',
  styleUrl: './sidbar.css',
})
export class Sidbar implements OnInit {
  activeRoute: string = '/dashboard';

  constructor(private router: Router) {}

  ngOnInit() {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.activeRoute = event.url;
      }
    });
  }
}
