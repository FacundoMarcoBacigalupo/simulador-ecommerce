package http

import (
	"net/http"

	"ecommerce-api/internal/usecase"
)

func NewRouter(product *usecase.ProductUseCase, cart *usecase.CartUseCase, checkout *usecase.CheckoutUseCase) http.Handler {
	mux := http.NewServeMux()

	productH := NewProductHandler(product)
	cartH := NewCartHandler(cart)
	checkoutH := NewCheckoutHandler(checkout)

	mux.HandleFunc("GET /api/products", productH.List)
	mux.HandleFunc("GET /api/products/{id}", productH.Get)

	mux.HandleFunc("GET /api/cart", cartH.List)
	mux.HandleFunc("POST /api/cart", cartH.Add)
	mux.HandleFunc("DELETE /api/cart/{id}", cartH.Remove)

	mux.HandleFunc("POST /api/checkout", checkoutH.Confirm)
	mux.HandleFunc("GET /api/orders", checkoutH.History)

	return withCORS(mux)
}
