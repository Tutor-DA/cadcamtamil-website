/**
 * Certificate courses on TutorDA Moodle.
 *
 * Today every course button goes to the common Moodle login page, where the learner signs in
 * (or creates an account) and self-enrols. When a course is created on moodle.tutorda.org,
 * paste its link next to the course key below, e.g.
 *   autocad: 'https://moodle.tutorda.org/course/view.php?id=123',
 * and that course's button goes straight there. Empty = the common link.
 */
export const MOODLE_HOME = 'https://moodle.tutorda.org';
export const MOODLE_DEFAULT = 'https://moodle.tutorda.org/login/index.php';

export const MOODLE_COURSE_LINKS = {
  // Tamil courses
  autocad: '',
  solidworks: '',
  creo: '',
  nx: '',
  catia: '',
  fusion: '',
  gdt: '',
  drawing: '',
  cam: '',
  ansys: '',
  print3d: '',
  challenge: '',
  // English courses
  'en-autocad': '',
  'en-solidworks': '',
  'en-creo': '',
  'en-nx': '',
  'en-catia': '',
  'en-fusion': '',
  'en-gdt': '',
  'en-drawing': '',
  'en-cam': '',
  'en-ansys': '',
};

export function moodleLink(courseId) {
  return MOODLE_COURSE_LINKS[courseId] || MOODLE_DEFAULT;
}
