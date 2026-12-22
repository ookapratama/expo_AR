export const getGreeting = () => {
  const currentHour = new Date().getHours();
  if (currentHour < 11) return "Selamat pagi";
  if (currentHour < 15) return "Selamat siang";
  if (currentHour < 18) return "Selamat sore";
  return "Selamat malam";
};
