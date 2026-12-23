import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(Auth);
  const router = inject(Router);

  // Check whether user is logged in
  if (!authService.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }

  // Get required role from route
  const requiredRole = route.data['role'];

  // Get logged-in user's role
  const userRole = authService.getRole();

  // Check role authorization
  if (requiredRole && userRole !== requiredRole) {
    return router.createUrlTree(['/unauthorized']);
  }

  return true;
};