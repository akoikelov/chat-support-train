module Api
  module V1
    module Admin
      class ContentItemsController < BaseController
        PER_PAGE = 200

        def index
          scope = ContentItem.order(:kind, :position, :id)
          %i[kind status source].each { |f| scope = scope.where(f => params[f]) if params[f].present? }
          scope = scope.where("key LIKE ?", "%#{ContentItem.sanitize_sql_like(params[:q])}%") if params[:q].present?
          page = [params[:page].to_i, 1].max
          render json: {
            total: scope.count, page:, per_page: PER_PAGE,
            counts: ContentItem.group(:status).count,
            kinds: ContentItem.group(:kind).count,
            items: scope.offset((page - 1) * PER_PAGE).limit(PER_PAGE).map { |i| i.as_api_json(admin: true) }
          }
        end

        def show
          render json: item.as_api_json(admin: true)
        end

        def create
          rec = ContentItem.new(attrs.merge(source: "admin"))
          rec.status = "draft" unless ContentItem::STATUSES.include?(rec.status)
          return render_errors(rec) unless rec.save
          render json: rec.as_api_json(admin: true), status: :created
        end

        def update
          return render_errors(item) unless item.update(attrs)
          render json: item.as_api_json(admin: true)
        end

        def destroy
          item.destroy!
          head :no_content
        end

        def publish
          item.publish!
          render json: item.as_api_json(admin: true)
        rescue ActiveRecord::RecordInvalid
          render_errors(item)
        end

        def reject
          item.reject!
          render json: item.as_api_json(admin: true)
        end

        private

        def item = @item ||= ContentItem.find(params[:id])

        def attrs
          p = params.require(:content_item)
          out = p.permit(:kind, :key, :position, :status).to_h
          out[:data] = p.permit!.to_h["data"] if p.key?(:data)
          out
        end
      end
    end
  end
end
