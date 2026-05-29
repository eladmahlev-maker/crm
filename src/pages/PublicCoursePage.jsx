import { useState, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';

/**
 * דף קורס ציבורי לפי slug.
 * URL: mydomain.com/courses/:slug
 */
export default function PublicCoursePage() {
  const { slug } = useParams();
  const [courseId, setCourseId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const findCourse = async () => {
      let courses = await base44.entities.Course.filter({ course_slug: slug, status: 'published' }, '-created_date', 1);
      if (!courses || courses.length === 0) {
        const all = await base44.entities.Course.filter({ status: 'published' }, '-created_date', 100);
        const norm = (s) => (s || '').toString().trim().toLowerCase().replace(/\s+/g, '-');
        courses = all.filter(c => norm(c.course_slug) === norm(slug) || norm(c.title) === norm(slug));
      }
      setCourseId(courses[0]?.id || 'not-found');
      setLoading(false);
    };
    findCourse();
  }, [slug]);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050818' }}>
        <div style={{ width: 40, height: 40, border: '3px solid rgba(99,102,241,0.2)', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    );
  }

  if (courseId === 'not-found') {
    return (
      <div style={{ minHeight: '100vh', background: '#050818', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }} dir="rtl">
        <div style={{ fontSize: '3.5rem' }}>📚</div>
        <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>הקורס לא נמצא</p>
      </div>
    );
  }

  return <Navigate to={`/course-registration-preview?id=${courseId}`} replace />;
}