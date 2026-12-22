# Loads the trainer's content (exported by tools/export-content.js) as
# published items. Safe to run again: rows are updated only while they still
# come from the seed, so content edited in the admin is never overwritten.
items = JSON.parse(File.read(Rails.root.join("db/content/content.json")))["items"]

created = updated = skipped = 0
ContentItem.transaction do
  items.each do |it|
    rec = ContentItem.find_or_initialize_by(kind: it["kind"], key: it["key"].to_s)
    if rec.persisted? && rec.source != "seed"
      skipped += 1
      next
    end
    rec.assign_attributes(position: it["position"], data: it["data"], source: "seed", status: "published")
    rec.new_record? ? created += 1 : (rec.changed? ? updated += 1 : nil)
    rec.save!
  end
end
puts "content: #{created} created, #{updated} updated, #{skipped} kept (edited in admin)"
