Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api do
    namespace :v1 do
      post "auth/signup", to: "auth#signup"
      post "auth/login", to: "auth#login"
      delete "auth/logout", to: "auth#logout"
      delete "auth/sessions", to: "auth#logout_all"
      get "me", to: "auth#me"
      patch "me", to: "auth#update_me"

      resource :progress, only: %i[show update], controller: "progress"
      post "events", to: "events#create"
      get "content", to: "content#index"

      namespace :admin do
        resources :content_items do
          member do
            post :publish
            post :reject
          end
        end
        get "events", to: "events#index"
        get "stats", to: "events#stats"
      end
    end
  end
end
