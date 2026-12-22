module Api
  module V1
    class EventsController < ApplicationController
      before_action :authenticate_user!

      # POST /api/v1/events {events: [{name, props, at, sid}]}
      def create
        rows = Event.rows_from(current_user, params[:events])
        Event.insert_all(rows) if rows.any?
        render json: { accepted: rows.size }, status: :accepted
      end
    end
  end
end
