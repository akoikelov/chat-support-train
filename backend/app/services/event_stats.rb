# Numbers for the admin "Analytics" tab: activity per day, top actions,
# retention (of users who signed up on day X, how many came back on day X+N)
# and exam results.
class EventStats
  def initialize(days: 30)
    @from = days.days.ago.beginning_of_day
  end

  def to_h
    { since: @from.to_date, users: User.count, new_users: User.where(created_at: @from..).count,
      events: Event.where(occurred_at: @from..).count, daily:, top:, retention:, exams: }
  end

  private

  def day_sql = "date(occurred_at)"

  def daily
    Event.where(occurred_at: @from..).group(Arel.sql(day_sql)).order(Arel.sql(day_sql))
         .pluck(Arel.sql("#{day_sql}, count(*), count(distinct user_id)"))
         .map { |d, n, u| { day: d.to_s, events: n, users: u } }
  end

  def top
    Event.where(occurred_at: @from..).group(:name).order(Arel.sql("count(*) desc")).limit(30).count.map { |k, v| { name: k, count: v } }
  end

  def active_days
    @active_days ||= Event.distinct.pluck(:user_id, Arel.sql(day_sql)).group_by(&:first).transform_values { |v| v.map { |_, d| d.to_date }.to_set }
  end

  def retention
    today = Date.current
    cohort = User.where(created_at: @from..).pluck(:id, :created_at)
    [1, 2, 7, 30].to_h do |n|
      eligible = cohort.select { |_, c| c.to_date + n <= today }
      back = eligible.count { |id, c| active_days[id]&.include?(c.to_date + n) }
      ["d#{n}", { eligible: eligible.size, returned: back, pct: eligible.empty? ? nil : (back * 100.0 / eligible.size).round(1) }]
    end
  end

  # Latest final-exam scores: who is ready for the job.
  def exams
    rows = Event.where(name: "exam.finish", occurred_at: @from..).order(occurred_at: :desc).limit(50).includes(:user)
    rows.map { |e| { user: e.user.name.presence || e.user.email, total: e.props["total"], at: e.occurred_at } }
  end
end
