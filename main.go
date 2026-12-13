package main

import (
	"encoding/json"
	laravel "go.laravel.com"
	"go.laravel.com/config"
	"go.laravel.com/routing"
	"go.laravel.com/web"
	"os"
)

func main() {
	data, err := os.ReadFile("courses.json")
	if err != nil || !json.Valid(data) {
		panic("Cannot load courses.json")
	}
	laravel.Run(laravel.Options{Routes: laravel.Routes{
		Web: func(r *routing.Router, _ *config.Config) {
			r.Get("/", func(*web.Request) *web.Response {
				page, err := os.ReadFile("public/index.html")
				if err != nil {
					return web.Text("Run npm run build").WithStatus(503)
				}
				return web.HTML(string(page))
			})
		},
		API: func(r *routing.Router, _ *config.Config) {
			r.Get("/courses", func(*web.Request) *web.Response { return web.JSON(json.RawMessage(data)) })
		},
		Health: "/up",
	}})
}
