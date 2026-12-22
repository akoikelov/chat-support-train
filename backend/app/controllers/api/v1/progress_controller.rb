module Api
  module V1
    # GET returns the saved blob. PUT saves it; send `base_revision` (the
    # revision you last saw) and you get 409 with the server copy if another
    # device saved in between. Send `force: true` to overwrite anyway.
    class ProgressController < ApplicationController
      before_action :authenticate_user!

      def show
        render json: progress.as_api_json
      end

      def update
        data = params.require(:progress).permit!.to_h["data"]
        return render(json: { error: "data must be an object" }, status: :bad_request) unless data.is_a?(Hash)

        p = progress
        p.with_lock do
          base = params.dig(:progress, :base_revision)
          force = ActiveModel::Type::Boolean.new.cast(params.dig(:progress, :force))
          if !force && !base.nil? && base.to_i != p.revision
            return render json: { error: "conflict", server: p.as_api_json }, status: :conflict
          end
          p.data = data
          p.revision += 1
          return render_errors(p) unless p.save
        end
        render json: p.as_api_json
      end

      private

      def progress
        @progress ||= current_user.progress || current_user.create_progress!(data: {}, revision: 0)
      end
    end
  end
end
