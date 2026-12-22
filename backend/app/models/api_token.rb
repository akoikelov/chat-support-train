# Bearer tokens for the React client. Only a SHA-256 digest is stored, so a
# leaked database does not leak usable tokens.
class ApiToken < ApplicationRecord
  TTL = 90.days

  belongs_to :user

  scope :active, -> { where("expires_at > ?", Time.current) }

  def self.digest(raw) = OpenSSL::Digest::SHA256.hexdigest(raw.to_s)

  # Returns [token_record, raw_token]; the raw token is shown to the client once.
  def self.issue!(user)
    raw = SecureRandom.urlsafe_base64(32)
    [create!(user:, token_digest: digest(raw), expires_at: TTL.from_now), raw]
  end

  def self.authenticate(raw)
    return nil if raw.blank?
    token = active.includes(:user).find_by(token_digest: digest(raw))
    return nil unless token
    token.update_column(:last_used_at, Time.current) if token.last_used_at.nil? || token.last_used_at < 5.minutes.ago
    token
  end
end
