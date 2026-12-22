# One learner action (an answer, a finished lesson, a like in the feed, a
# screen opened…), kept for analysis. Clients send them in batches.
class Event < ApplicationRecord
  NAME = /\A[a-z0-9][a-z0-9_.:-]{0,63}\z/
  MAX_PROPS = 4.kilobytes
  MAX_BATCH = 200

  belongs_to :user

  validates :name, format: { with: NAME }
  validates :occurred_at, presence: true
  validate { errors.add(:props, "too large") if props.to_json.bytesize > MAX_PROPS }

  # Builds rows for insert_all from a client batch; bad entries are skipped.
  # Client clocks can be wrong, so times are clamped to the last 30 days.
  def self.rows_from(user, list)
    now = Time.current
    Array(list).first(MAX_BATCH).filter_map do |e|
      e = e.to_unsafe_h if e.respond_to?(:to_unsafe_h)
      next unless e.is_a?(Hash)
      name = e["name"].to_s
      props = e["props"].is_a?(Hash) ? e["props"] : {}
      next unless name.match?(NAME) && props.to_json.bytesize <= MAX_PROPS
      at = Time.zone.parse(e["at"].to_s) rescue nil
      at = now if at.nil? || at > now + 5.minutes || at < now - 30.days
      { user_id: user.id, name:, props:, session_id: e["sid"].to_s.first(64).presence, occurred_at: at, created_at: now }
    end
  end

  def as_csv_row
    [id, user_id, name, occurred_at.utc.iso8601, session_id, props.to_json]
  end
end
