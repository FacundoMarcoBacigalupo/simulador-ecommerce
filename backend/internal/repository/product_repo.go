package repository

import (
	"encoding/base64"
	"errors"
	"fmt"
	"sync"

	"ecommerce-api/internal/domain"
)

var (
	ErrProductNotFound   = errors.New("producto no encontrado")
	ErrInsufficientStock = errors.New("stock insuficiente")
)

type ProductRepository interface {
	List() []domain.Product
	FindByID(id int) (domain.Product, error)
	DecreaseStock(id, qty int) error
	IncreaseStock(id, qty int) error
}

type MemProductRepo struct {
	mu   sync.RWMutex
	data map[int]domain.Product
}

func NewMemProductRepo(seed []domain.Product) *MemProductRepo {
	data := make(map[int]domain.Product, len(seed))
	for _, p := range seed {
		data[p.ID] = p
	}
	return &MemProductRepo{data: data}
}

func (r *MemProductRepo) List() []domain.Product {
	r.mu.RLock()
	defer r.mu.RUnlock()

	out := make([]domain.Product, 0, len(r.data))
	for _, p := range r.data {
		out = append(out, p)
	}
	return out
}

func (r *MemProductRepo) FindByID(id int) (domain.Product, error) {
	r.mu.RLock()
	defer r.mu.RUnlock()

	p, ok := r.data[id]
	if !ok {
		return domain.Product{}, ErrProductNotFound
	}
	return p, nil
}

func (r *MemProductRepo) DecreaseStock(id, qty int) error {
	r.mu.Lock()
	defer r.mu.Unlock()

	p, ok := r.data[id]
	if !ok {
		return ErrProductNotFound
	}
	if p.Stock < qty {
		return ErrInsufficientStock
	}

	p.Stock -= qty
	r.data[id] = p
	return nil
}

func (r *MemProductRepo) IncreaseStock(id, qty int) error {
	r.mu.Lock()
	defer r.mu.Unlock()

	p, ok := r.data[id]
	if !ok {
		return ErrProductNotFound
	}

	p.Stock += qty
	r.data[id] = p
	return nil
}

func SeedProducts() []domain.Product {
	return []domain.Product{
		{ID: 1, Name: "Camiseta Basica", Description: "Camiseta 100% algodon", Price: 8500, Stock: 25, Category: "ropa", Image: productImage("👕", "#FF6B6B", "#FF9068")},
		{ID: 2, Name: "Zapatillas Urbanas", Description: "Comodas para uso diario", Price: 45000, Stock: 15, Category: "calzado", Image: productImage("👟", "#2E86DE", "#4FA8F0")},
		{ID: 3, Name: "Mochila Escolar", Description: "Multiples compartimentos", Price: 22000, Stock: 30, Category: "accesorios", Image: productImage("🎒", "#4ECDC4", "#88E0D0")},
		{ID: 4, Name: "Auriculares Bluetooth", Description: "Cancelacion de ruido", Price: 65000, Stock: 10, Category: "tecnologia", Image: productImage("🎧", "#8B5CF6", "#A78BFA")},
		{ID: 5, Name: "Termo 1L", Description: "Acero inoxidable doble pared", Price: 18000, Stock: 40, Category: "hogar", Image: productImage("🍵", "#F472B6", "#F9A8D4")},
		{ID: 6, Name: "Notebook 14", Description: "Para estudio y trabajo", Price: 850000, Stock: 5, Category: "tecnologia", Image: productImage("💻", "#123D64", "#2E86DE")},
		{ID: 7, Name: "Taza Ceramica", Description: "Pintada a mano", Price: 4500, Stock: 60, Category: "hogar", Image: productImage("☕", "#F97316", "#FDBA74")},
		{ID: 8, Name: "Buzo con Capucha", Description: "Abrigado unisex", Price: 32000, Stock: 20, Category: "ropa", Image: productImage("🧥", "#475569", "#94A3B8")},
	}
}

func productImage(emoji, colorA, colorB string) string {
	svg := fmt.Sprintf(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='%s'/><stop offset='1' stop-color='%s'/></linearGradient></defs><rect width='400' height='400' fill='url(%%23g)'/><text x='200' y='265' text-anchor='middle' font-size='200' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>%s</text></svg>`, colorA, colorB, emoji)
	return "data:image/svg+xml;base64," + base64.StdEncoding.EncodeToString([]byte(svg))
}
