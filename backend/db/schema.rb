# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_12_22_100005) do
  create_table "api_tokens", force: :cascade do |t|
    t.integer "user_id", null: false
    t.string "token_digest", null: false
    t.datetime "last_used_at"
    t.datetime "expires_at", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["token_digest"], name: "index_api_tokens_on_token_digest", unique: true
    t.index ["user_id"], name: "index_api_tokens_on_user_id"
  end

  create_table "content_items", force: :cascade do |t|
    t.string "kind", null: false
    t.string "key", null: false
    t.integer "position", default: 0, null: false
    t.string "status", default: "draft", null: false
    t.string "source", default: "admin", null: false
    t.json "data", null: false
    t.datetime "published_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["kind", "key"], name: "index_content_items_on_kind_and_key", unique: true
    t.index ["status", "kind", "position"], name: "index_content_items_on_status_and_kind_and_position"
  end

  create_table "events", force: :cascade do |t|
    t.integer "user_id", null: false
    t.string "name", null: false
    t.json "props", default: {}, null: false
    t.string "session_id"
    t.datetime "occurred_at", null: false
    t.datetime "created_at", null: false
    t.index ["name", "occurred_at"], name: "index_events_on_name_and_occurred_at"
    t.index ["occurred_at"], name: "index_events_on_occurred_at"
    t.index ["user_id", "occurred_at"], name: "index_events_on_user_id_and_occurred_at"
    t.index ["user_id"], name: "index_events_on_user_id"
  end

  create_table "progresses", force: :cascade do |t|
    t.integer "user_id", null: false
    t.json "data", default: {}, null: false
    t.integer "revision", default: 0, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["user_id"], name: "index_progresses_on_user_id", unique: true
  end

  create_table "users", force: :cascade do |t|
    t.string "email", null: false
    t.string "password_digest", null: false
    t.string "name"
    t.string "role", default: "learner", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["email"], name: "index_users_on_email", unique: true
  end

  add_foreign_key "api_tokens", "users"
  add_foreign_key "events", "users"
  add_foreign_key "progresses", "users"
end
