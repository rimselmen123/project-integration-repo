import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../services/category.service';
import { AuthService } from '../../services/auth.service';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css']
})
export class CategoriesComponent implements OnInit {
  categories: Category[] = [];
  isAdmin = false;
  loading = true;

  showForm = false;
  editingCategory: Category | null = null;
  formCategory: Partial<Category> = { name: '', description: '' };

  constructor(
    private categoryService: CategoryService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();
    this.loadCategories();
  }

  loadCategories(): void {
    this.loading = true;
    this.categoryService.getAllCategories().subscribe({
      next: (data) => {
        this.categories = data;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  openAddForm(): void {
    this.editingCategory = null;
    this.formCategory = { name: '', description: '' };
    this.showForm = true;
  }

  openEditForm(category: Category): void {
    this.editingCategory = category;
    this.formCategory = { ...category };
    this.showForm = true;
  }

  cancelForm(): void {
    this.showForm = false;
    this.editingCategory = null;
  }

  saveCategory(): void {
    if (this.editingCategory && this.editingCategory.id) {
      this.categoryService.updateCategory(this.editingCategory.id, this.formCategory as Category).subscribe({
        next: () => {
          this.loadCategories();
          this.cancelForm();
        }
      });
    } else {
      this.categoryService.createCategory(this.formCategory as Category).subscribe({
        next: () => {
          this.loadCategories();
          this.cancelForm();
        }
      });
    }
  }

  deleteCategory(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ?')) {
      this.categoryService.deleteCategory(id).subscribe({
        next: () => this.loadCategories()
      });
    }
  }
}
