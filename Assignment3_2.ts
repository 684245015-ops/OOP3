export{};
enum CourseStatus {
    Open = "Open",
    Closed = "Closed",
    Full = "Full"
}
interface Student {
    name: string;
    id: number;
}
interface Course {
    title: string;
    code: string;
    status: CourseStatus;
    students: Student[];
}
function enroll(student: Student, course: Course): void {
    if (course.status === CourseStatus.Open) {
        course.students.push(student);
        console.log(student.name + " enrolled in " + course.title);
    } else {
        console.log("Cannot enroll. Course is " + course.status);
    }
}
let student1: Student = {
    name: "John",
    id: 101
};
let course1: Course = {
    title: "TypeScript Programming",
    code: "TS101",
    status: CourseStatus.Open,
    students: []
};
enroll(student1, course1);
console.log("Students in the course:");
console.log(course1.students);