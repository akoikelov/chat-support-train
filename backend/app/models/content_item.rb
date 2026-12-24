# Every piece of learning content (a vocabulary topic, a grammar lesson, a
# role-play chat, a feed post, ...) is one row. `data` keeps exactly the shape
# the client renders, so new kinds of content need no migration.
class ContentItem < ApplicationRecord
  # kind => keys the data must have
  SHAPES = {
    "vocab" => %w[id title icon words],
    "phrases" => %w[id title tip items],
    "grammar" => %w[id title why theory examples exercises],
    "interview" => %w[q ru tip model template keys],
    "survival" => %w[items],
    "upwork" => %w[title overview proposal tips],
    "roleplay" => %w[id title level customer avatar situation steps],
    "helpdesk" => %w[tags groups macros articles],
    "ticket" => %w[id num level customer avatar email channel subject facts turns],
    "shift" => %w[levels canned nudges confused leave hold],
    "shift_chat" => %w[id customer avatar topic facts turns],
    "comic" => %w[id day title ru panels phrases quiz words],
    "exam" => %w[grammar situations writing],
    "plan" => %w[week title goal days],
    "tools" => %w[platforms glossary teamPhrases tips quiz],
    "feed_accounts" => %w[accounts],
    "post" => %w[acc theme caption slides]
  }.freeze
  KINDS = SHAPES.keys.freeze
  STATUSES = %w[draft published rejected].freeze
  SOURCES = %w[seed admin].freeze

  validates :kind, inclusion: { in: KINDS }
  validates :status, inclusion: { in: STATUSES }
  validates :source, inclusion: { in: SOURCES }
  validates :key, presence: true, uniqueness: { scope: :kind }, format: { with: /\A[a-z0-9][a-z0-9_-]*\z/ }
  validates :data, presence: true
  validate :data_matches_kind

  scope :published, -> { where(status: "published") }
  scope :ordered, -> { order(:kind, :position, :id) }

  before_save { self.published_at ||= Time.current if status == "published" }

  def publish! = update!(status: "published", published_at: Time.current)
  def reject! = update!(status: "rejected")

  # Cheap fingerprint for HTTP caching of the published bundle.
  def self.bundle_version
    published.pluck(Arel.sql("COUNT(*), MAX(updated_at)")).first.then { |c, t| "#{c}-#{t.to_s.gsub(/\D/, "")}" }
  end

  def as_api_json(admin: false)
    h = { kind:, key:, position:, data: }
    h.merge!(id:, status:, source:, published_at:, updated_at:) if admin
    h
  end

  private

  def data_matches_kind
    return unless data.present? && SHAPES.key?(kind)
    return errors.add(:data, "must be a JSON object") unless data.is_a?(Hash)
    missing = SHAPES[kind] - data.keys
    errors.add(:data, "is missing: #{missing.join(", ")}") if missing.any?
  end
end
