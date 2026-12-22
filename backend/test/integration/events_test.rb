require "test_helper"

class EventsTest < ActionDispatch::IntegrationTest
  test "batch insert and admin stats" do
    u = make_user
    post "/api/v1/events", params: { events: [{ name: "screen", props: { name: "home" } }, { name: "exam.finish", props: { total: 82 } }, { name: "BAD NAME" }] }, headers: auth(u), as: :json
    assert_response :accepted
    assert_equal 2, json["accepted"]
    get "/api/v1/admin/stats", headers: auth(make_user(role: "admin"))
    assert_response :success
    assert_equal 82, json["exams"].first["total"]
  end
end
