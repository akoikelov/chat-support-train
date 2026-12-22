module Api
  module V1
    class AuthController < ApplicationController
      before_action :authenticate_user!, only: %i[me update_me logout logout_all]

      def signup
        user = User.new(params.require(:user).permit(:email, :password, :name))
        return render_errors(user) unless user.save
        render json: session_json(user), status: :created
      end

      def login
        user = User.find_by(email: params[:email].to_s.strip.downcase)
        if user&.authenticate(params[:password].to_s)
          render json: session_json(user)
        else
          render json: { error: "invalid_credentials" }, status: :unauthorized
        end
      end

      def logout
        current_token.destroy
        head :no_content
      end

      # "Log out on all devices": every token of the user, this one included.
      def logout_all
        current_user.api_tokens.delete_all
        head :no_content
      end

      def me
        render json: { user: current_user.as_api_json }
      end

      # The name changes freely; email and password need the current password.
      def update_me
        attrs = params.require(:user).permit(:name, :email, :password)
        if (attrs.key?(:email) || attrs.key?(:password)) && !current_user.authenticate(params[:current_password].to_s)
          return render json: { error: "wrong_password", details: { current_password: ["wrong"] } }, status: :unprocessable_entity
        end
        if current_user.update(attrs)
          current_user.api_tokens.where.not(id: current_token.id).delete_all if attrs.key?(:password)
          render json: { user: current_user.as_api_json }
        else
          render_errors(current_user)
        end
      end

      private

      def session_json(user)
        _, raw = ApiToken.issue!(user)
        { token: raw, user: user.as_api_json }
      end
    end
  end
end
