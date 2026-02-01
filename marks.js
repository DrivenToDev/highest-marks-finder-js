function studentdata(name, age, marks) {
  this.nameofthestudent = name;
  this.ageofthestudent = age;
  this.finalmarks = marks;
}

const student1 = new studentdata("thej", 20, 85);
const student2 = new studentdata("nam", 16, 92);
const student3 = new studentdata("jasil", 19, 79);
const student4 = new studentdata("dhruthika", 23, 86);
const student5 = new studentdata("bhoomika", 10, 76);

students = [student1, student2, student3, student4, student5];

marks = [];
names = [];

for (const student of students) {
  marks.push(student.finalmarks);
  names.push(student.nameofthestudent);
}

const evaluation = new Map();
evaluation.set(names[0], marks[0]);
evaluation.set(names[1], marks[1]);
evaluation.set(names[2], marks[2]);
evaluation.set(names[3], marks[3]);
evaluation.set(names[4], marks[4]);

mark = [];

for (const value of evaluation.values()) {
  mark.push(value);
}

let highest = mark[0];
for (let i = 0; i < mark.length; i++) {
  for (let j = i + 1; j < mark.length; j++) {
    if (mark[j] > highest) {
      highest = mark[j];
    }
  }
}

for (const [key, value] of evaluation) {
  if (value === highest) {
    console.log(
      `${key} scored highest marks of ${value} among all the students`,
    );
  }
}
