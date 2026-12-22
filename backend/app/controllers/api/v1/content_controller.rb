module Api
  module V1
    # Public, read-only: everything published, in one bundle the client caches.
    class ContentController < ApplicationController
      def index
        scope = ContentItem.published.ordered
        scope = scope.where(kind: params[:kind]) if params[:kind].present?
        version = ContentItem.bundle_version
        return unless stale?(etag: [version, params[:kind]], public: true)
        render json: { version:, items: scope.map(&:as_api_json) }
      end
    end
  end
end
