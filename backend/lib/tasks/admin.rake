namespace :admin do
  desc "Create or promote an admin: bin/rails admin:create EMAIL=you@example.com PASSWORD=secret123"
  task create: :environment do
    email = ENV.fetch("EMAIL") { abort "set EMAIL" }
    user = User.find_or_initialize_by(email: email.strip.downcase)
    user.password = ENV["PASSWORD"] if ENV["PASSWORD"].present?
    abort "set PASSWORD for a new user" if user.new_record? && user.password.blank?
    user.role = "admin"
    user.save!
    puts "#{user.email} is an admin"
  end
end
