# One JSON blob per user: the same shape the client keeps in localStorage.
# `revision` grows on every write so clients can detect that another device
# saved in between (optimistic concurrency, see ProgressController).
class Progress < ApplicationRecord
  MAX_BYTES = 2.megabytes

  belongs_to :user
  validate :size_limit

  def as_api_json
    { data:, revision:, updated_at: updated_at&.iso8601(3) }
  end

  private

  def size_limit
    errors.add(:data, "is too large") if data.to_json.bytesize > MAX_BYTES
  end
end
