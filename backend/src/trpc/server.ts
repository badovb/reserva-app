import { createHTTPServer } from "@trpc/server/adapters/standalone";
import { appRouter } from "./router.js";
import { createContext } from "./context.js";

const server = createHTTPServer({
  router: appRouter,
  createContext,
});

server.listen(3100);
console.log("tRPC server online on 3100");
