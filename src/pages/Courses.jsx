import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, BookOpen, Users, Star, Edit, Trash2, Eye, BarChart2, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CourseBuilder from '@/components/courses/CourseBuilder';
import CourseStats from '@/components/courses/CourseStats';
import CourseViewer from '@/pages/CourseViewer';
import EnrollmentDialog from '@/components/courses/EnrollmentDialog';
import DeleteConfirmDialog from '@/components/shared/DeleteConfirmDialog';

const LEVEL_LABELS = { beginner: 'מתחילים', intermediate: 'בינוני', advanced: 'מתקדם' };
const LEVEL_COLORS = { beginner: 'text-green-400 bg-green-400/10', intermediate: 'text-yellow-400 bg-yellow-400/10', advanced: 'text-red-400 bg-red-400/10' };

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('list'); // list | builder | stats | viewer
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [enrollDialogCourse, setEnrollDialogCourse] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = async () => {
    const data = await base44.entities.Course.list('-created_date', 50);
    setCourses(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const deleteCourse = async (course) => {
    await base44.entities.Course.delete(course.id);
    load();
  };

  const openBuilder = (course = null) => {
    setSelectedCourse(course);
    setView('builder');
  };

  const openStats = (course) => {
    setSelectedCourse(course);
    setView('stats');
  };

  if (view === 'builder') {
    return (
      <CourseBuilder
        course={selectedCourse}
        onSaved={() => { load(); setView('list'); }}
        onBack={() => setView('list')}
      />
    );
  }

  if (view === 'stats') {
    return (
      <CourseStats
        course={selectedCourse}
        onBack={() => setView('list')}
      />
    );
  }

  if (view === 'viewer') {
    return (
      <CourseViewer
        course={selectedCourse}
        enrollment={null}
        onBack={() => setView('list')}
      />
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto" dir="rtl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">קורסים דיגיטליים</h1>
          <p className="text-muted-foreground text-sm mt-1">צור ונהל קורסים ותכני למידה</p>
        </div>
        <Button onClick={() => openBuilder(null)} className="gap-2" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
          <Plus className="w-4 h-4" />
          קורס חדש
        </Button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'סה"כ קורסים', value: courses.length, icon: BookOpen, color: 'text-indigo-500' },
          { label: 'קורסים פעילים', value: courses.filter(c => c.status === 'published').length, icon: Eye, color: 'text-green-500' },
          { label: 'סה"כ נרשמים', value: courses.reduce((s, c) => s + (c.enrollment_count || 0), 0), icon: Users, color: 'text-blue-500' },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-muted ${s.color}`}>
                <s.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Courses grid */}
      {loading ? (
        <div className="text-center py-16 text-muted-foreground">טוען קורסים...</div>
      ) : courses.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-border rounded-2xl">
          <BookOpen className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />
          <p className="text-lg font-semibold text-foreground mb-1">אין קורסים עדיין</p>
          <p className="text-muted-foreground text-sm mb-6">צור את הקורס הראשון שלך</p>
          <Button onClick={() => openBuilder(null)} style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
            <Plus className="w-4 h-4 ml-2" /> צור קורס
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map(course => (
            <div key={course.id} className="bg-card border border-border rounded-2xl overflow-hidden group hover:shadow-card-hover transition-all">
              {/* Cover */}
              <div className="h-40 bg-gradient-to-br from-indigo-900 to-purple-900 relative overflow-hidden">
                {course.cover_image ? (
                  <img src={course.cover_image} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <BookOpen className="w-12 h-12 text-white/20" />
                  </div>
                )}
                <div className="absolute top-3 right-3 flex gap-1.5">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${course.status === 'published' ? 'bg-green-500/20 text-green-300 border border-green-500/30' : 'bg-gray-500/20 text-gray-300 border border-gray-500/30'}`}>
                    {course.status === 'published' ? '● פעיל' : '○ טיוטה'}
                  </span>
                  {course.level && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border border-current/20 ${LEVEL_COLORS[course.level]}`}>
                      {LEVEL_LABELS[course.level]}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-foreground text-sm mb-1 line-clamp-1">{course.title}</h3>
                {course.description && (
                  <p className="text-muted-foreground text-xs line-clamp-2 mb-3">{course.description}</p>
                )}

                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" />{course.enrollment_count || 0}</span>
                  {course.rating > 0 && <span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-400" />{course.rating}</span>}
                  {course.duration_hours > 0 && <span>{course.duration_hours} שעות</span>}
                  {course.price > 0 && <span className="font-bold text-foreground">₪{course.price}</span>}
                </div>

                <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity flex-wrap">
                  <Button size="sm" onClick={() => { setSelectedCourse(course); setView('viewer'); }} variant="outline" className="h-7 text-xs gap-1 px-2" title="צפה בקורס">
                    <Eye className="w-3 h-3" />
                  </Button>
                  <Button size="sm" onClick={() => setEnrollDialogCourse(course)} variant="outline" className="h-7 text-xs gap-1 px-2" title="רשום סטודנט">
                    <UserPlus className="w-3 h-3" />
                  </Button>
                  <Button size="sm" onClick={() => openBuilder(course)} variant="outline" className="flex-1 h-7 text-xs gap-1">
                    <Edit className="w-3 h-3" /> עריכה
                  </Button>
                  <Button size="sm" onClick={() => openStats(course)} variant="outline" className="h-7 text-xs gap-1 px-2">
                    <BarChart2 className="w-3 h-3" />
                  </Button>
                  <Button size="sm" onClick={() => setDeleteTarget(course)} variant="outline" className="h-7 text-xs px-2 text-red-500 hover:text-red-400 border-red-500/20">
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <DeleteConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteCourse(deleteTarget)}
        itemName={deleteTarget?.title || ''}
        itemType="הקורס"
      />

      {enrollDialogCourse && (
        <EnrollmentDialog
          open={!!enrollDialogCourse}
          onClose={() => setEnrollDialogCourse(null)}
          course={enrollDialogCourse}
          onEnrolled={load}
        />
      )}
    </div>
  );
}