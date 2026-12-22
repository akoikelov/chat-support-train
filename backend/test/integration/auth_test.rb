require "test_helper"

class AuthTest < ActionDispatch::IntegrationTest
  test "signup, me, login, logout" do
    post "/api/v1/auth/signup", params: { user: { email: "A@Example.com", password: "password123", name: "Aikol" } }, as: :json
    assert_response :created
    token = json["token"]
    assert_equal "a@example.com", json.dig("user", "email")

    get "/api/v1/me", headers: { "Authorization" => "Bearer #{token}" }
    assert_equal "Aikol", json.dig("user", "name")

    post "/api/v1/auth/login", params: { email: "a@example.com", password: "wrong-pass" }, as: :json
    assert_response :unauthorized
    post "/api/v1/auth/login", params: { email: "a@example.com", password: "password123" }, as: :json
    assert_response :success

    delete "/api/v1/auth/logout", headers: { "Authorization" => "Bearer #{token}" }
    assert_response :no_content
    get "/api/v1/me", headers: { "Authorization" => "Bearer #{token}" }
    assert_response :unauthorized
  end

  test "signup validation" do
    post "/api/v1/auth/signup", params: { user: { email: "bad", password: "123" } }, as: :json
    assert_response :unprocessable_entity
    assert json["details"].key?("email")
    assert json["details"].key?("password")
  end

  test "password change needs the current password and signs out other devices" do
    u = make_user
    h1 = auth(u)
    h2 = auth(u)
    patch "/api/v1/me", params: { user: { password: "newpassword1" }, current_password: "nope" }, headers: h1, as: :json
    assert_response :unprocessable_entity
    patch "/api/v1/me", params: { user: { password: "newpassword1", name: "New" }, current_password: "password123" }, headers: h1, as: :json
    assert_response :success
    get "/api/v1/me", headers: h2
    assert_response :unauthorized
    get "/api/v1/me", headers: h1
    assert_equal "New", json.dig("user", "name")
  end
end
