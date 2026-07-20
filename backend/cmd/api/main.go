package main

import (
	"context"
	"log"
	"net/http"
	"os"

	"ecommerce-api/internal/repository"
	transporthttp "ecommerce-api/internal/transport/http"
	"ecommerce-api/internal/usecase"
)

func main() {
	productRepo := buildProductRepo()
	cartRepo := repository.NewMemCartRepo()
	orderRepo := repository.NewMemOrderRepo()

	productUC := usecase.NewProductUseCase(productRepo)
	cartUC := usecase.NewCartUseCase(productRepo, cartRepo)
	checkoutUC := usecase.NewCheckoutUseCase(productRepo, cartRepo, orderRepo)

	router := transporthttp.NewRouter(productUC, cartUC, checkoutUC)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	addr := ":" + port

	log.Printf("API escuchando en http://localhost%s", addr)
	log.Fatal(http.ListenAndServe(addr, router))
}

func buildProductRepo() repository.ProductRepository {
	projectID := os.Getenv("FIRESTORE_PROJECT_ID")
	if projectID == "" {
		log.Println("FIRESTORE_PROJECT_ID vacio -> usando repositorio en memoria")
		return repository.NewMemProductRepo(repository.SeedProducts())
	}

	ctx := context.Background()
	client, err := repository.NewFirestoreClient(ctx, projectID)
	if err != nil {
		log.Fatalf("no pude conectar a Firestore: %v", err)
	}

	repo := repository.NewFirestoreProductRepo(ctx, client)
	if err := repo.SeedIfEmpty(repository.SeedProducts()); err != nil {
		log.Fatalf("no pude poblar Firestore con productos iniciales: %v", err)
	}

	log.Printf("Firestore conectado (proyecto: %s)", projectID)
	return repo
}
