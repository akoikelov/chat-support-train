class CreateProgresses < ActiveRecord::Migration[8.1]
  def change
    create_table :progresses do |t|
      t.references :user, null: false, foreign_key: true, index: { unique: true }
      t.json :data, null: false, default: {}
      t.integer :revision, null: false, default: 0
      t.timestamps
    end
  end
end
