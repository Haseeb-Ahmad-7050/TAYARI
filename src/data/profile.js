export const EXAMS = ['ECAT', 'MDCAT', 'USAT', 'NTS/NAT'];
export const PROVINCES = ['Punjab', 'Sindh', 'Khyber Pakhtunkhwa', 'Balochistan'];
export const LANGUAGES = ['Urdu', 'English', 'Roman Urdu'];

export const initialProfile = {
  fullName: 'Haseeb Ahmad',
  email: 'haseeb@example.com',
  exam: 'MDCAT',
  province: 'Punjab',
  language: 'English',
};

export function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}
