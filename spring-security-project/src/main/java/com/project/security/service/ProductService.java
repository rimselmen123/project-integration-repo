package com.project.security.service;

import com.project.security.entity.Category;
import com.project.security.entity.Product;
import com.project.security.exception.BadRequestException;
import com.project.security.exception.ResourceNotFoundException;
import com.project.security.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CategoryService categoryService;

    @Transactional(readOnly = true)
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id));
    }

    @Transactional(readOnly = true)
    public List<Product> getProductsByCategory(Long categoryId) {
        return productRepository.findByCategoryId(categoryId);
    }

    @Transactional(readOnly = true)
    public List<Product> searchProductsByName(String name) {
        return productRepository.findByNameContainingIgnoreCase(name);
    }

    @Transactional(readOnly = true)
    public List<Product> getProductsByPriceRange(Double minPrice, Double maxPrice) {
        if (minPrice == null || maxPrice == null || minPrice < 0 || maxPrice < minPrice) {
            throw new BadRequestException("Invalid price range");
        }
        return productRepository.findByPriceBetween(minPrice, maxPrice);
    }

    @Transactional(readOnly = true)
    public List<Product> getProductsInStock() {
        return productRepository.findByStockGreaterThan(0);
    }

    @Transactional(readOnly = true)
    public List<Product> getProductsOutOfStock() {
        return productRepository.findByStockLessThan(1);
    }

    @Transactional
    public Product createProduct(Product product) {
        if (product.getCategory() == null || product.getCategory().getId() == null) {
            throw new BadRequestException("Category is required");
        }
        Category category = categoryService.getCategoryById(product.getCategory().getId());
        product.setCategory(category);
        return productRepository.save(product);
    }

    @Transactional
    public Product updateProduct(Long id, Product productDetails) {
        Product product = getProductById(id);

        if (productDetails.getName() != null) {
            product.setName(productDetails.getName());
        }
        if (productDetails.getDescription() != null) {
            product.setDescription(productDetails.getDescription());
        }
        if (productDetails.getPrice() != null) {
            if (productDetails.getPrice() < 0) {
                throw new BadRequestException("Price must be positive");
            }
            product.setPrice(productDetails.getPrice());
        }
        if (productDetails.getStock() != null) {
            if (productDetails.getStock() < 0) {
                throw new BadRequestException("Stock must be positive");
            }
            product.setStock(productDetails.getStock());
        }
        if (productDetails.getCategory() != null && productDetails.getCategory().getId() != null) {
            Category category = categoryService.getCategoryById(productDetails.getCategory().getId());
            product.setCategory(category);
        }

        return productRepository.save(product);
    }

    @Transactional
    public void deleteProduct(Long id) {
        Product product = getProductById(id);
        productRepository.delete(product);
    }

    @Transactional
    public Product updateStock(Long id, Integer quantity) {
        if (quantity == null) {
            throw new BadRequestException("Quantity is required");
        }
        Product product = getProductById(id);
        int newStock = product.getStock() + quantity;
        if (newStock < 0) {
            throw new BadRequestException("Stock cannot be negative");
        }
        product.setStock(newStock);
        return productRepository.save(product);
    }
}
