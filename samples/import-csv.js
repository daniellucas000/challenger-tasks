import { parse } from "csv-parse";
import fs from "node:fs";

const csvPath = new URL('./tasks.csv', import.meta.url)

const parser = fs.createReadStream(csvPath).pipe(
  parse({
    columns: true,
    skip_empty_lines: true,
  })
);

for await (const record of parser) {
  await fetch("http://localhost:3334/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: record.title,
      description: record.description,
    }),
  });

  console.log(`Task criada: ${record.title}`);
}