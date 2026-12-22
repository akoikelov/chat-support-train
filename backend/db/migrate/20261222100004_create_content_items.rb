class CreateContentItems < ActiveRecord::Migration[8.1]
  def change
    create_table :content_items do |t|
      t.string :kind, null: false
      t.string :key, null: false
      t.integer :position, null: false, default: 0
      t.string :status, null: false, default: "draft"
      t.string :source, null: false, default: "admin"
      t.json :data, null: false
      t.datetime :published_at
      t.timestamps
    end
    add_index :content_items, %i[kind key], unique: true
    add_index :content_items, %i[status kind position]
  end
end
