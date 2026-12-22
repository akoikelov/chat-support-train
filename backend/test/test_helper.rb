ENV["RAILS_ENV"] ||= "test"
require_relative "../config/environment"
require "rails/test_help"

module ActiveSupport
  class TestCase
    parallelize(workers: 1)
  end
end

class ActionDispatch::IntegrationTest
  def make_user(role: "learner", email: "u#{SecureRandom.hex(3)}@example.com")
    User.create!(email:, password: "password123", role:)
  end

  def auth(user)
    _, raw = ApiToken.issue!(user)
    { "Authorization" => "Bearer #{raw}" }
  end

  def json = JSON.parse(response.body)

  def post_data
    { "acc" => "support", "theme" => "green", "caption" => "Hi", "slides" => [{ "big" => "Hello!" }] }
  end
end
