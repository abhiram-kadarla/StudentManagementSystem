import COLORS from "../constants/colors";

function getGrade(marks) {
  const m = Number(marks);
  if (m >= 90) return { label: "A+", color: COLORS.success, bg: COLORS.successSoft };
  if (m >= 80) return { label: "A",  color: "#34D399",      bg: "rgba(52,211,153,0.12)" };
  if (m >= 70) return { label: "B",  color: COLORS.accent,  bg: COLORS.accentSoft };
  if (m >= 60) return { label: "C",  color: COLORS.warning, bg: COLORS.warningSoft };
  if (m >= 50) return { label: "D",  color: "#FB923C",      bg: "rgba(251,146,60,0.12)" };
  return         { label: "F",  color: COLORS.danger,  bg: COLORS.dangerSoft };
}

export default getGrade;