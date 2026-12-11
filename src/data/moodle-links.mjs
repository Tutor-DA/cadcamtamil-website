/**
 * Certificate courses on TutorDA Moodle.
 *
 * Every website course has its own course in the CAD-CAM Tamil category on moodle.tutorda.org
 * (video lessons, a practice test per chapter, a final assessment and a certificate). The button opens
 * that course; Moodle asks the learner to sign in (or create an account) and self-enrol.
 * A course key missing here falls back to the common login link.
 */
export const MOODLE_HOME = 'https://moodle.tutorda.org';
export const MOODLE_DEFAULT = 'https://moodle.tutorda.org/course/index.php?categoryid=59';

export const MOODLE_COURSE_LINKS = {
  // Tamil courses (CAD-CAM Tamil category on moodle.tutorda.org)
  autocad: 'https://moodle.tutorda.org/course/view.php?id=323',
  solidworks: 'https://moodle.tutorda.org/course/view.php?id=324',
  creo: 'https://moodle.tutorda.org/course/view.php?id=325',
  nx: 'https://moodle.tutorda.org/course/view.php?id=326',
  catia: 'https://moodle.tutorda.org/course/view.php?id=322',
  fusion: 'https://moodle.tutorda.org/course/view.php?id=327',
  gdt: 'https://moodle.tutorda.org/course/view.php?id=328',
  drawing: 'https://moodle.tutorda.org/course/view.php?id=329',
  cam: 'https://moodle.tutorda.org/course/view.php?id=330',
  ansys: 'https://moodle.tutorda.org/course/view.php?id=331',
  challenge: 'https://moodle.tutorda.org/course/view.php?id=332',
  shorts: 'https://moodle.tutorda.org/course/view.php?id=338',
  careers: 'https://moodle.tutorda.org/course/view.php?id=339',
  news: 'https://moodle.tutorda.org/course/view.php?id=340',
  more: 'https://moodle.tutorda.org/course/view.php?id=341',
  print3d: 'https://moodle.tutorda.org/course/view.php?id=346',
  // English courses
  'en-autocad': 'https://moodle.tutorda.org/course/view.php?id=333',
  'en-solidworks': 'https://moodle.tutorda.org/course/view.php?id=334',
  'en-creo': 'https://moodle.tutorda.org/course/view.php?id=335',
  'en-ansys': 'https://moodle.tutorda.org/course/view.php?id=336',
  'en-challenge': 'https://moodle.tutorda.org/course/view.php?id=337',
  'en-shorts': 'https://moodle.tutorda.org/course/view.php?id=342',
  'en-careers': 'https://moodle.tutorda.org/course/view.php?id=343',
  'en-news': 'https://moodle.tutorda.org/course/view.php?id=344',
  'en-print3d': 'https://moodle.tutorda.org/course/view.php?id=345',
  'en-nx': 'https://moodle.tutorda.org/course/view.php?id=347',
  'en-catia': 'https://moodle.tutorda.org/course/view.php?id=348',
  'en-cam': 'https://moodle.tutorda.org/course/view.php?id=349',
  'en-more': 'https://moodle.tutorda.org/course/view.php?id=350',
};

export function moodleLink(courseId) {
  return MOODLE_COURSE_LINKS[courseId] || MOODLE_DEFAULT;
}
