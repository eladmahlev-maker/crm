import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { ChevronLeft, Users, TrendingUp, CheckCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function CourseStats({ course, onBack }) {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.entities.CourseEnrollment.filter({ course_id: course.id }, '-enrolled_date', 100)
      .then(data => { setEnrollments(data); setLoading(false); });
  }, [course.id]);

  const completed = enrollments.filter(e => e.status === 'completed').length;
  const avgProgress = enrollments.length > 0
    ? Math.round(enrollments.reduce((s, e) => s + (e.progress || 0), 0) / enrollments.length)
    : 0;
  const revenue = enrollments.reduce((s, e) => s + (e.amount_paid || 0), 0);

  // Progress distribution
  const progressBuckets = [
    { name: '0-25%', count: 0 },
    { name: '26-50%', count: 0 },
    { name: '51-75%', count: 0 },
    { name: '76-100%', count: 0 },
  ];
  enrollments.forEach(e => {
    const p = e.progress || 0;
    if (p <= 25) progressBuckets[0].count++;
    else if (p <= 50) progressBuckets[1].count++;
    else if (p <= 75) progressBuckets[2].count++;
    else progressBuckets[3].count++;
  });

  return (
    <div className="h-full flex flex-col" dir="rtl">
      <div className="flex items-center gap-3 px-6 py-4 border-b border-border bg-card shrink-0">
        <button onClick={onBack} className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground text-sm transition-colors">
          <ChevronLeft className="w-4 h-4 rtl-flip" />
          חזרה
        </button>
        <div className="w-px h-5 bg-border" />
        <h2 className="font-bold text-foreground">סטטיסטיקות: {course.title}</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'נרשמים', value: enrollments.length, icon: Users, color: 'text-blue-500' },
            { label: 'סיימו', value: completed, icon: CheckCircle, color: 'text-green-500' },
            { label: 'התקדמות ממוצעת', value: `${avgProgress}%`, icon: TrendingUp, color: 'text-indigo-500' },
            { label: 'הכנסות', value: `₪${revenue.toLocaleString()}`, icon: TrendingUp, color: 'text-amber-500' },
          ].map(s => (
            <div key={s.label} className="bg-card border border-border rounded-2xl p-4">
              <s.icon className={`w-5 h-5 ${s.color} mb-2`} />
              <p className="text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Progress chart */}
        {enrollments.length > 0 && (
          <div className="bg-card border border-border rounded-2xl p-5 mb-6">
            <h3 className="font-semibold text-sm mb-4 text-foreground">התפלגות התקדמות סטודנטים</h3>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={progressBuckets}>
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }} />
                <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} name="סטודנטים" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Enrollments list */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="px-5 py-3 border-b border-border">
            <h3 className="font-semibold text-sm text-foreground">רשימת נרשמים</h3>
          </div>
          {loading ? (
            <div className="text-center py-8 text-muted-foreground text-sm">טוען...</div>
          ) : enrollments.length === 0 ? (
            <div className="text-center py-10 text-muted-foreground text-sm">אין נרשמים עדיין</div>
          ) : (
            <div className="divide-y divide-border">
              {enrollments.map(e => (
                <div key={e.id} className="flex items-center gap-4 px-5 py-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-bold flex-shrink-0">
                    {(e.student_name || e.student_email || '?')[0].toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{e.student_name || e.student_email}</p>
                    <p className="text-xs text-muted-foreground">{e.student_email}</p>
                  </div>
                  <div className="text-left flex-shrink-0">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${e.progress || 0}%` }} />
                      </div>
                      <span className="text-xs text-muted-foreground">{e.progress || 0}%</span>
                    </div>
                    <span className={`text-xs font-medium ${e.status === 'completed' ? 'text-green-500' : e.status === 'cancelled' ? 'text-red-500' : 'text-blue-500'}`}>
                      {e.status === 'completed' ? 'סיים' : e.status === 'cancelled' ? 'בוטל' : 'פעיל'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}