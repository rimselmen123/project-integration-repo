import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { AuthService } from '../../services/auth.service';
import { Product } from '../../models/product.model';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  filteredProducts: Product[] = [];
  searchTerm = '';
  selectedCategoryId: number | null = null;
  isAdmin = false;
  loading = true;

  showForm = false;
  editingProduct: Product | null = null;
  formProduct: Partial<Product> = this.resetFormProduct();

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.applyFilters();
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  loadCategories(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (data) => this.categories = data
    });
  }

  applyFilters(): void {
    let result = [...this.products];
    if (this.searchTerm) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
    if (this.selectedCategoryId) {
      result = result.filter(p => p.category?.id === this.selectedCategoryId);
    }
    this.filteredProducts = result;
  }

  onSearch(): void {
    this.applyFilters();
  }

  onCategoryFilter(categoryId: number | null): void {
    this.selectedCategoryId = categoryId;
    this.applyFilters();
  }

  openAddForm(): void {
    this.editingProduct = null;
    this.formProduct = this.resetFormProduct();
    this.showForm = true;
  }

  openEditForm(product: Product): void {
    this.editingProduct = product;
    this.formProduct = { ...product };
    this.showForm = true;
  }

  cancelForm(): void {
    this.showForm = false;
    this.editingProduct = null;
  }

  saveProduct(): void {
    if (this.editingProduct && this.editingProduct.id) {
      this.productService.updateProduct(this.editingProduct.id, this.formProduct as Product).subscribe({
        next: () => {
          this.loadProducts();
          this.cancelForm();
        }
      });
    } else {
      this.productService.createProduct(this.formProduct as Product).subscribe({
        next: () => {
          this.loadProducts();
          this.cancelForm();
        }
      });
    }
  }

  deleteProduct(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => this.loadProducts()
      });
    }
  }

  private resetFormProduct(): Partial<Product> {
    return { name: '', description: '', price: 0, stock: 0, category: { name: '' } };
  }
}
