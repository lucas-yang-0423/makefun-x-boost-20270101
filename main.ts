import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

interface PostsFile {
  bounty: string;
  posts: string[];
}

const here = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8")) as PostsFile;

console.log(`Bounty: ${data.bounty}`);
for (const [index, post] of data.posts.entries()) {
  console.log(`${index + 1}. ${post}`);
}
