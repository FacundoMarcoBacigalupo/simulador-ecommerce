package usecase

import (
	"ecommerce-api/internal/domain"
	"ecommerce-api/internal/repository"
)

type ProductUseCase struct {
	repo repository.ProductRepository
}

func NewProductUseCase(repo repository.ProductRepository) *ProductUseCase {
	return &ProductUseCase{repo: repo}
}

func (uc *ProductUseCase) List() []domain.Product {
	return uc.repo.List()
}

func (uc *ProductUseCase) Get(id int) (domain.Product, error) {
	return uc.repo.FindByID(id)
}
