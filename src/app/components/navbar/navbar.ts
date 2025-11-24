import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar implements OnInit, OnDestroy {
  cartCount: number = 0;
  private subscriptions: Subscription[] = [];
  isLoggedIn: boolean = false;

  constructor(private auth: Auth, private router: Router) {}

  ngOnInit(): void {
    this.isLoggedIn = this.auth.isAuthenticated();

    this.fetchCart();

    // Listen for login/logout events to update cart & login status
    const loginSub = this.auth.loginStatus$.subscribe((loggedIn: boolean) => {
      this.isLoggedIn = loggedIn;
      this.fetchCart();
    });

    this.subscriptions.push(loginSub);
  }

  menuOpen = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  logout(): void {
    this.auth.logout();
    this.isLoggedIn = false;
    this.router.navigate(['/login']);
  }

  shouldShowNavbar(): boolean {
    return this.router.url !== '/login';
  }

  fetchCart(): void {
    if (!this.isLoggedIn) {
      this.cartCount = 0; // Clear cart count if not logged in
      return;
    }

  }

  get isAdmin(): boolean {
    return this.auth.getRole() === 'ADMIN';
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
}
