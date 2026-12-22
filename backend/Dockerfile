# Rails API for docker compose. (Fly.io uses ../Dockerfile.fly: API and React in one image.)
FROM ruby:3.3.6 AS build
ENV BUNDLE_WITHOUT="development:test" BUNDLE_DEPLOYMENT=1 BUNDLE_PATH=/usr/local/bundle
WORKDIR /app
COPY Gemfile Gemfile.lock ./
RUN bundle install && rm -rf "${BUNDLE_PATH}"/ruby/*/cache
COPY . .
RUN bundle exec bootsnap precompile app/ lib/

FROM ruby:3.3.6-slim
ENV RAILS_ENV=production BUNDLE_WITHOUT="development:test" BUNDLE_DEPLOYMENT=1 BUNDLE_PATH=/usr/local/bundle
WORKDIR /app
RUN useradd --create-home --shell /bin/bash rails
COPY --from=build /usr/local/bundle /usr/local/bundle
COPY --from=build --chown=rails:rails /app /app
# Files copied from a Mac can be owner-only (600); make sure the app user can read and run them.
RUN chmod -R u+rwX /app && chmod +x bin/* && mkdir -p storage log tmp && chown -R rails:rails storage log tmp
USER rails
EXPOSE 3000
ENTRYPOINT ["bin/docker-entrypoint"]
CMD ["bin/rails", "server", "-b", "0.0.0.0", "-p", "3000"]
