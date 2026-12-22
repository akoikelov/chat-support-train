class CreateEvents < ActiveRecord::Migration[8.1]
  def change
    create_table :events do |t|
      t.references :user, null: false, foreign_key: true
      t.string :name, null: false
      t.json :props, null: false, default: {}
      t.string :session_id
      t.datetime :occurred_at, null: false
      t.datetime :created_at, null: false
    end
    add_index :events, :occurred_at
    add_index :events, %i[name occurred_at]
    add_index :events, %i[user_id occurred_at]
  end
end
