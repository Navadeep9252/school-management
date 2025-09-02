import mysql from "mysql2/promise";

export async function connectDB() {
  const connection = await mysql.createConnection({
    host: "localhost",     // or 127.0.0.1
    user: "root",          // your MySQL username
    password: "N@vadeepmysql",  // your MySQL password
    database: "schools_db"     // database name
  });
  return connection;
}
