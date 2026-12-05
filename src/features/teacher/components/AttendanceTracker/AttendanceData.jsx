export const classRosters = {
  "Grade 10 - Physics": [
    { id: "s1", rollNo: "101", name: "Alice Johnson", status: "Present" },
    { id: "s2", rollNo: "102", name: "Ethan Hunt", status: "Absent" },
    { id: "s3", rollNo: "103", name: "Sophia Martinez", status: "Present" },
    { id: "s4", rollNo: "104", name: "Liam Wilson", status: "Late" },
    { id: "s5", rollNo: "105", name: "Olivia Brown", status: "Present" },
    { id: "s6", rollNo: "106", name: "Noah Davis", status: "Present" },
  ],
  "Grade 11 - Chemistry": [
    { id: "c1", rollNo: "201", name: "Emma Wilson", status: "Present" },
    { id: "c2", rollNo: "202", name: "James Anderson", status: "Absent" },
    { id: "c3", rollNo: "203", name: "Mia Taylor", status: "Present" },
    { id: "c4", rollNo: "204", name: "William Moore", status: "Present" },
    { id: "c5", rollNo: "205", name: "Ava Jackson", status: "Late" },
  ],
  "Grade 12 - Advanced Physics": [
    { id: "a1", rollNo: "301", name: "Benjamin Clark", status: "Present" },
    { id: "a2", rollNo: "302", name: "Charlotte Lewis", status: "Present" },
    { id: "a3", rollNo: "303", name: "Daniel Walker", status: "Absent" },
    { id: "a4", rollNo: "304", name: "Amelia Hall", status: "Present" },
    { id: "a5", rollNo: "305", name: "Henry Young", status: "Present" },
    { id: "a6", rollNo: "306", name: "Isabella King", status: "Late" },
    { id: "a7", rollNo: "307", name: "Mason Scott", status: "Present" },
  ],
};

export const originalRosters = Object.keys(classRosters).reduce((acc, key) => {
  acc[key] = classRosters[key].map((s) => ({ ...s }));
  return acc;
}, {});
