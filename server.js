const http = require("http");
const url = require("url");

let students = [
  { id: 1, name: "Rahul", age: 20, course: "CSE" },
  { id: 2, name: "Anita", age: 21, course: "ECE" }
];

const server = http.createServer((req, res) => {

  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  const method = req.method;

  // GET all students
  if (method === "GET" && path === "/students") {

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(students));
  }

  // GET student by ID
  else if (method === "GET" && path.startsWith("/students/")) {

    const id = parseInt(path.split("/")[2]);

    const student = students.find(s => s.id === id);

    if (!student) {
      res.writeHead(404, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ message: "Student not found" }));
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(student));
  }

  // POST new student
  else if (method === "POST" && path === "/students") {

    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {

      const data = JSON.parse(body);

      if (!data.name || !data.age || !data.course) {
        res.writeHead(400, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ message: "All fields required" }));
      }

      const newStudent = {
        id: students.length + 1,
        name: data.name,
        age: data.age,
        course: data.course
      };

      students.push(newStudent);

      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify(newStudent));
    });
  }

  // PUT update student
  else if (method === "PUT" && path.startsWith("/students/")) {

    const id = parseInt(path.split("/")[2]);

    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {

      const data = JSON.parse(body);

      const student = students.find(s => s.id === id);

      if (!student) {
        res.writeHead(404, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ message: "Student not found" }));
      }

      student.name = data.name || student.name;
      student.age = data.age || student.age;
      student.course = data.course || student.course;

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(student));
    });
  }

  // DELETE student
  else if (method === "DELETE" && path.startsWith("/students/")) {

    const id = parseInt(path.split("/")[2]);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
      res.writeHead(404, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ message: "Student not found" }));
    }

    students.splice(index, 1);

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Student deleted" }));
  }

  // Route not found
  else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Route not found" }));
  }

});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});