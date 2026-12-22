require "test_helper"

class ContentTest < ActionDispatch::IntegrationTest
  setup do
    ContentItem.create!(kind: "post", key: "p1", data: post_data, status: "published", source: "seed")
    ContentItem.create!(kind: "post", key: "p2", data: post_data, status: "draft")
  end

  test "public bundle has only published items and supports ETag" do
    get "/api/v1/content"
    assert_response :success
    assert_equal ["p1"], json["items"].map { |i| i["key"] }
    get "/api/v1/content", headers: { "If-None-Match" => response.headers["ETag"] }
    assert_response :not_modified
  end

  test "admin CRUD and shape validation" do
    get "/api/v1/admin/content_items", headers: auth(make_user)
    assert_response :forbidden

    h = auth(make_user(role: "admin"))
    post "/api/v1/admin/content_items", params: { content_item: { kind: "post", key: "new", data: { "acc" => "x" } } }, headers: h, as: :json
    assert_response :unprocessable_entity
    assert_match "missing", json.dig("details", "data").first

    post "/api/v1/admin/content_items", params: { content_item: { kind: "post", key: "new", data: post_data } }, headers: h, as: :json
    assert_response :created
    id = json["id"]
    assert_equal "draft", json["status"]
    post "/api/v1/admin/content_items/#{id}/publish", headers: h
    assert_equal "published", json["status"]
    get "/api/v1/content"
    assert_includes json["items"].map { |i| i["key"] }, "new"
    delete "/api/v1/admin/content_items/#{id}", headers: h
    assert_response :no_content
  end

  test "every seed word has at least three sentences to translate" do
    items = JSON.parse(File.read(Rails.root.join("db/content/content.json")))["items"].select { |i| i["kind"] == "vocab" }
    items.each do |topic|
      topic["data"]["words"].each do |word, *|
        list = topic["data"].dig("sentences", word) || []
        assert_operator list.size, :>=, 3, word
        assert list.all? { |s| s["ru"].present? && s["en"].present? && s["g"].present? }, word
      end
    end
  end

  test "seed content is valid" do
    items = JSON.parse(File.read(Rails.root.join("db/content/content.json")))["items"]
    items.each do |it|
      rec = ContentItem.new(kind: it["kind"], key: it["key"], data: it["data"], status: "published", source: "seed")
      assert rec.valid?, "#{it["kind"]}/#{it["key"]}: #{rec.errors.full_messages}"
    end
  end
end
