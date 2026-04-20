import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { ChevronLeft, CheckCircle, Circle, Play, FileText, Link as LinkIcon, Lock, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const LEVEL_LABELS = { beginner: 'מתחילים', intermediate: 'בינוני', advanced: 'מתקדם' };

function getYoutubeEmbedUrl(url) {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
  if (match) return `https://www.youtube.com/embed/${match[1]}`;
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  return url;
}

export default function CourseViewer({ course, enrollment, onBack, onProgressUpdate }) {
  const allLessons = (course.modules || []).flatMap(m =>
    (m.lessons || []).map(l => ({ ...l, moduleName: m.title }))
  );
  const completedLessons = enrollment?.completed_lessons || [];

  const [activeLesson, setActiveLesson] = useState(allLessons[0] || null);
  const [completed, setCompleted] = useState(new Set(completedLessons));
  const [openModules, setOpenModules] = useState(() => {
    const set = new Set();
    (course.modules || []).forEach(m => set.add(m.id));
    return set;
  });

  const toggleComplete = async (lessonId) => {
    const next = new Set(completed);
    if (next.has(lessonId)) next.delete(lessonId);
    else next.add(lessonId);
    setCompleted(next);

    if (enrollment?.id) {
      const progress = allLessons.length > 0 ? Math.round((next.size / allLessons.length) * 100) : 0;
      const newStatus = progress === 100 ? 'completed' : 'active';
      await base44.entities.CourseEnrollment.update(enrollment.id, {
        completed_lessons: Array.from(next),
        progress,
        status: newStatus,
      });
      onProgressUpdate && onProgressUpdate(progress);
    }
  };

  const toggleModule = (id) => {
    setOpenModules(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const progress = allLessons.length > 0 ? Math.round((completed.size / allLessons.length) * 100) : 0;
  const embedUrl = activeLesson?.type === 'video' ? getYoutubeEmbedUrl(activeLesson.video_url) : null;

  return (
    <div className="flex flex-col h-full" dir="rtl">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card shrink-0">
        <button onClick={onBack} className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground text-sm transition-colors">
          <ChevronLeft className="w-4 h-4 rtl-flip" />
          חזרה לקורסים
        </button>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-foreground hidden sm:block">{course.title}</span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${progress}%` }} />
            </div>
            <span className="text-xs text-muted-foreground font-medium">{progress}%</span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar: course outline */}
        <aside className="w-72 shrink-0 border-l border-border bg-muted/20 overflow-y-auto hidden md:block">
          <div className="p-4">
            <p className="text-xs font-bold text-muted-foreground uppercase mb-3">תוכן הקורס</p>
            {(course.modules || []).map(module => (
              <div key={module.id} className="mb-2">
                <button
                  onClick={() => toggleModule(module.id)}
                  className="w-full flex items-center justify-between py-2 text-sm font-semibold text-foreground hover:text-primary transition-colors"
                >
                  <span className="text-right truncate">{module.title}</span>
                  <ChevronLeft className={`w-4 h-4 shrink-0 transition-transform ${openModules.has(module.id) ? '-rotate-90' : 'rotate-0'} rtl-flip`} />
                </button>
                {openModules.has(module.id) && (
                  <div className="mr-2 border-r-2 border-border pr-3 space-y-1">
                    {(module.lessons || []).map(lesson => {
                      const isDone = completed.has(lesson.id);
                      const isActive = activeLesson?.id === lesson.id;
                      return (
                        <button
                          key={lesson.id}
                          onClick={() => setActiveLesson({ ...lesson, moduleName: module.title })}
                          className={`w-full flex items-center gap-2 py-1.5 px-2 rounded-lg text-xs text-right transition-all ${isActive ? 'bg-primary/10 text-primary font-semibold' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'}`}
                        >
                          {isDone
                            ? <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0" />
                            : <Circle className="w-3.5 h-3.5 shrink-0 opacity-40" />}
                          <span className="flex-1 truncate text-right">{lesson.title || 'שיעור'}</span>
                          {lesson.duration_minutes > 0 && <span className="text-[10px] opacity-50 shrink-0">{lesson.duration_minutes}′</span>}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </aside>

        {/* Main: lesson viewer */}
        <main className="flex-1 overflow-y-auto bg-background">
          {!activeLesson ? (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              <div className="text-center">
                <Play className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>בחר שיעור מהרשימה</p>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto p-6">
              <p className="text-xs text-muted-foreground mb-1">{activeLesson.moduleName}</p>
              <h2 className="text-xl font-bold text-foreground mb-4">{activeLesson.title}</h2>

              {/* Video */}
              {activeLesson.type === 'video' && embedUrl && (
                <div className="rounded-2xl overflow-hidden mb-6 aspect-video bg-black">
                  <iframe src={embedUrl} className="w-full h-full" allowFullScreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" />
                </div>
              )}
              {activeLesson.type === 'video' && !embedUrl && (
                <div className="rounded-2xl bg-muted/50 border border-border flex items-center justify-center aspect-video mb-6">
                  <div className="text-center text-muted-foreground">
                    <Play className="w-10 h-10 mx-auto mb-2 opacity-30" />
                    <p className="text-sm">לא הוגדר קישור וידאו לשיעור זה</p>
                  </div>
                </div>
              )}

              {/* Link */}
              {activeLesson.type === 'link' && activeLesson.url && (
                <a href={activeLesson.url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 p-4 border border-border rounded-xl mb-6 hover:bg-muted/50 transition-colors text-primary font-medium text-sm">
                  <LinkIcon className="w-4 h-4" />
                  פתח קישור
                </a>
              )}

              {/* Description */}
              {activeLesson.description && (
                <div className="prose prose-sm max-w-none text-foreground mb-6">
                  <p className="text-muted-foreground leading-relaxed">{activeLesson.description}</p>
                </div>
              )}

              {/* Mark complete */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <Button
                  onClick={() => toggleComplete(activeLesson.id)}
                  variant={completed.has(activeLesson.id) ? 'outline' : 'default'}
                  className="gap-2"
                  style={!completed.has(activeLesson.id) ? { background: 'linear-gradient(135deg, #6366f1, #a855f7)' } : {}}
                >
                  <CheckCircle className="w-4 h-4" />
                  {completed.has(activeLesson.id) ? 'בטל סימון' : 'סמן כהושלם'}
                </Button>

                {/* Next lesson */}
                {(() => {
                  const idx = allLessons.findIndex(l => l.id === activeLesson.id);
                  const next = allLessons[idx + 1];
                  return next ? (
                    <Button variant="ghost" onClick={() => setActiveLesson(next)} className="gap-1 text-sm">
                      השיעור הבא
                      <ChevronLeft className="w-4 h-4 rotate-180" />
                    </Button>
                  ) : null;
                })()}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}