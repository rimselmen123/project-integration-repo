import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  stats = {
    totalProducts: 0,
    totalCategories: 0,
    totalUsers: 0,
    inStockProducts: 0
  };
  isAdmin = false;
  loading = true;

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private userService: UserService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();
    this.loadStats();
  }

  loadStats(): void {
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.stats.totalProducts = products.length;
        this.stats.inStockProducts = products.filter(p => p.stock > 0).length;
      }
    });

    this.categoryService.getAllCategories().subscribe({
      next: (categories) => {
        this.stats.totalCategories = categories.length;
      }
    });

    if (this.isAdmin) {
      this.userService.getAllUsers().subscribe({
        next: (users) => {
          this.stats.totalUsers = users.length;
          this.loading = false;
        }
      });
    } else {
      this.loading = false;
    }
  }
}
