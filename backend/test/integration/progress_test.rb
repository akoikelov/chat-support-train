require "test_helper"

class ProgressTest < ActionDispatch::IntegrationTest
  test "requires auth" do
    get "/api/v1/progress"
    assert_response :unauthorized
  end

  test "save and load, with conflict detection" do
    h = auth(make_user)
    get "/api/v1/progress", headers: h
    assert_equal({ "data" => {}, "revision" => 0 }, json.slice("data", "revision"))

    put "/api/v1/progress", params: { progress: { data: { xp: 10, srs: { "a" => 1 } }, base_revision: 0 } }, headers: h, as: :json
    assert_response :success
    assert_equal 1, json["revision"]

    # another device still thinks revision is 0
    put "/api/v1/progress", params: { progress: { data: { xp: 3 }, base_revision: 0 } }, headers: h, as: :json
    assert_response :conflict
    assert_equal 10, json.dig("server", "data", "xp")

    put "/api/v1/progress", params: { progress: { data: { xp: 3 }, base_revision: 0, force: true } }, headers: h, as: :json
    assert_response :success
    assert_equal 2, json["revision"]

    get "/api/v1/progress", headers: h
    assert_equal 3, json.dig("data", "xp")
  end

  test "rejects non-object data" do
    put "/api/v1/progress", params: { progress: { data: [1, 2] } }, headers: auth(make_user), as: :json
    assert_response :bad_request
  end
end
