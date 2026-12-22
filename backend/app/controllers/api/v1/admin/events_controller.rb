require "csv"

module Api
  module V1
    module Admin
      class EventsController < BaseController
        # GET /api/v1/admin/events?format=csv|json&from=&to=&name=&user_id=
        def index
          scope = Event.order(:id)
          scope = scope.where(occurred_at: Time.zone.parse(params[:from])..) if params[:from].present?
          scope = scope.where(occurred_at: ..Time.zone.parse(params[:to]).end_of_day) if params[:to].present?
          scope = scope.where(name: params[:name]) if params[:name].present?
          scope = scope.where(user_id: params[:user_id]) if params[:user_id].present?
          if params[:format] == "csv"
            send_data csv(scope), type: "text/csv; charset=utf-8", filename: "events-#{Date.current}.csv"
          else
            render json: { events: scope.last(500).map { |e| e.slice(:id, :user_id, :name, :props, :session_id, :occurred_at) } }
          end
        end

        def stats
          render json: EventStats.new(days: (params[:days] || 30).to_i.clamp(1, 365)).to_h
        end

        private

        def csv(scope)
          CSV.generate do |out|
            out << %w[id user_id name occurred_at session_id props]
            scope.find_each { |e| out << e.as_csv_row }
          end
        end
      end
    end
  end
end
