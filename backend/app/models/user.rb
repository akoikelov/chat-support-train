class User < ApplicationRecord
  ROLES = %w[learner admin].freeze

  has_secure_password
  has_many :api_tokens, dependent: :delete_all
  has_one :progress, dependent: :destroy
  has_many :events, dependent: :delete_all

  normalizes :email, with: ->(e) { e.to_s.strip.downcase }

  validates :email, presence: true, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :password, length: { minimum: 8, maximum: 72 }, allow_nil: true
  validates :name, length: { maximum: 60 }
  validates :role, inclusion: { in: ROLES }

  def admin? = role == "admin"

  def as_api_json
    { id:, email:, name:, role: }
  end
end
