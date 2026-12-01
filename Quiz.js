function getMonthName(month) {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];

  const name = months[month - 1];

  if (name !== undefined) {
    return name;
  } else {
    return "Invalid Month";
  }
}

module.exports = getMonthName;