class ApplicationController < ActionController::API
  include ActionController::HttpAuthentication::Token::ControllerMethods

  rescue_from ActiveRecord::RecordNotFound, with: -> { render json: { error: "not_found" }, status: :not_found }
  rescue_from ActionController::ParameterMissing, with: ->(e) { render json: { error: e.message }, status: :bad_request }

  private

  attr_reader :current_user, :current_token

  def authenticate_user!
    token = authenticate_with_http_token { |raw, _| ApiToken.authenticate(raw) }
    return render(json: { error: "unauthorized" }, status: :unauthorized) unless token
    @current_token = token
    @current_user = token.user
  end

  def require_admin!
    render json: { error: "forbidden" }, status: :forbidden unless current_user&.admin?
  end

  def render_errors(record, status: :unprocessable_entity)
    render json: { error: "invalid", details: record.errors.to_hash(true) }, status:
  end
end
