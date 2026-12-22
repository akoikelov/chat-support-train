# The React dev server (Vite) runs on another port. Set FRONTEND_ORIGINS to a
# comma-separated list in production.
Rails.application.config.middleware.insert_before 0, Rack::Cors do
  allow do
    origins(*ENV.fetch("FRONTEND_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(","))
    resource "/api/*", headers: :any, methods: %i[get post put patch delete options head],
                       expose: %w[ETag]
  end
end
