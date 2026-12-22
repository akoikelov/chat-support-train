# When the built React app sits in public/ (single-container hosting, see
# Dockerfile.fly), index.html must not be cached for a year like the hashed
# assets, or browsers would keep an old version after a deploy.
class WebAppCacheHeaders
  def initialize(app) = @app = app

  def call(env)
    status, headers, body = @app.call(env)
    path = env["PATH_INFO"]
    if path == "/" || path.end_with?(".html", ".json") || path == "/audio/index.js" || path == "/sw.js"
      headers["cache-control"] = "no-cache"
    elsif path.start_with?("/audio/")
      headers["cache-control"] = "public, max-age=#{30.days.to_i}"
    end
    [status, headers, body]
  end
end

if ENV["SERVE_WEB_APP"].present?
  Rails.application.config.middleware.insert_before ActionDispatch::Static, WebAppCacheHeaders
end
