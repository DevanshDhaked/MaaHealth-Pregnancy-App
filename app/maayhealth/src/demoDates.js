// Sample dates are counted from today, so they always fit "Week 32"
const day = (offset, month = 'short') => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month, year: 'numeric' });
};

export const DAYS_TO_VISIT = 18;
export const NEXT_VISIT = day(DAYS_TO_VISIT);
export const BLOOD_TEST = day(-14);
export const ULTRASOUND = day(-28); // week 28
export const DUE_DATE = day(56, 'long'); // week 40
