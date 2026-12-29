import express from "express";
import cors from "cors";
import dotenv from "dotenv";


import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";


import equipmentRoutes from "./routes/equipment.routes";


import { typeDefs } from "./graphql/typeDefs";
import { resolvers } from "./graphql/resolvers";


dotenv.config();
console.log("Environment loaded:", process.env.DB_USERNAME);


async function startServer() {
  const app = express();


  app.use(cors());


  app.use(express.json());


  // REST APIs
  // app.use("/api", equipmentRoutes);


  // Apollo Server
  const apolloServer = new ApolloServer({
    typeDefs,
    resolvers,
  });


  await apolloServer.start();


  app.use("/graphql", expressMiddleware(apolloServer));


  const PORT = process.env.PORT || 3000;
  console.log(PORT)


  app.listen(PORT, () => {
    console.log(`Server Running On Port ${PORT}`);
    console.log(`GraphQL Running On http://localhost:${PORT}/graphql`);
  });
}


startServer();
