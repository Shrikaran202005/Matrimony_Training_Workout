import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";


import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";


import { WebSocketServer } from "ws";
/*
The customer application must repeatedly send requests to check whether something has changed.
This is called polling.


The fundamental difference:
HTTP                                                 WebSocket
Request-response                                     Two-way communication
Typically short-lived requests                       Persistent connection
Client initiates each request                        Either side can send messages
Suitable for queries and mutations                   Suitable for real-time subscriptions




What exactly is a Socket?
A socket is an endpoint used for communication between two applications over a network.


Think of it as a communication channel between your Angular application and your Node.js server.


When a WebSocket connection is established:
1. Angular requests a WebSocket connection.
2. The server accepts the connection.
3. The connection remains open.
4. Both sides can send messages through it.
5. The connection closes when either side disconnects or it is terminated.




HTTP follows a request-response model.
The server normally sends a response when the client requests something;
it doesn't independently push a new update through a completed request.
*/
//WebSocketServer (from the ws library) lets your server accept WebSocket connections.
//  It is what makes GraphQL subscriptions possible.
/*
Why HTTP isn't enough


HTTP is request and response: the client asks, the server answers, and the connection ends. The server can't send data on its own later.


A subscription needs the server to push data whenever something happens, for example when a new equipment is added. That needs a connection that stays open in both directions. WebSocket provides it.
*/
import { useServer } from "graphql-ws/lib/use/ws";
/*
A normal WebSocket server only understands WebSocket messages.
It does not understand GraphQL queries, mutations or subscriptions.


Your WebSocket server doesn't automatically know what equipmentAdded means.


It needs a GraphQL-aware layer.


That's exactly what useServer() provides.
*/
import { makeExecutableSchema } from "@graphql-tools/schema";


import equipmentRoutes from "./routes/equipment.routes";


import { typeDefs } from "./graphql/typeDefs";
import { resolvers } from "./graphql/resolvers";
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";


dotenv.config();


async function startServer() {
  const app = express();


  app.use(
    cors({
      origin: "*", // origin: "http://localhost:4200", - if you want to explicitly specify from which machine the request can reach this server
      methods: ["GET", "POST", "OPTIONS"],
    }),
  );


  app.use(express.json());


  // REST APIs
  //app.use("/api", equipmentRoutes);


  // Create executable schema
  const schema = makeExecutableSchema({
    typeDefs,
    resolvers,
  });


  // Create HTTP Server
  const httpServer = http.createServer(app);


  // Create WebSocket Server
  const wsServer = new WebSocketServer({
    server: httpServer,
    path: "/graphql",
    handleProtocols: (protocols: Set<string>) => {
      console.log("Protocols received:", [...protocols]);
      // graphql-ws library uses 'graphql-transport-ws' as its protocol
      if (protocols.has("graphql-transport-ws")) {
        return "graphql-transport-ws";
      }
      if (protocols.has("graphql-ws")) {
        return "graphql-ws";
      }
      return false;
    },
  });


  wsServer.on("connection", (socket, request) => {
    //socket represents the individual WebSocket connection.
    // request contains the original HTTP upgrade request and its headers.
    console.log("Raw WebSocket Connected");
    console.log("Protocol:", request.headers["sec-websocket-protocol"]);


    socket.on("message", (data) => {
      //This listens for incoming WebSocket messages.
      console.log("Raw message received:", data.toString());
    });


    socket.on("error", (err) => console.error("Socket error:", err)); //This catches errors occurring on that individual WebSocket connection.
  });


  // Register GraphQL WS and capture cleanup function


  /* It provides a dispose() method that closes the WebSocket server integration
 and cleans up its active connections.*/


  const serverCleanup = useServer(
    {
      schema,
      connectionInitWaitTimeout: 30000,
      onConnect: () => {
        console.log("✅ GraphQL WebSocket Connected");
        return true;
      },
      onDisconnect: () => {
        console.log("❌ GraphQL WebSocket Disconnected");
      },
      onError: (_: any, __: any, errors: any) => {
        console.error("GraphQL WebSocket Error:", errors);
      },
    },
    wsServer,
  );


  // Apollo Server
  /*
  ApolloServerPluginDrainHttpServer is an Apollo Server lifecycle plugin.


Its purpose is to gracefully drain the underlying HTTP server when Apollo Server shuts down.
  */
  const apolloServer = new ApolloServer({
    schema,
    plugins: [
      ApolloServerPluginDrainHttpServer({ httpServer }),
      //This plugin helps Apollo Server gracefully shut down the HTTP server when the application is stopping.
      {
        async serverWillStart() {
          return {
            async drainServer() {
              await serverCleanup.dispose();
            },
          };
        },
      },
    ],
  });


  await apolloServer.start();


  app.use(
    "/graphql",
    expressMiddleware(apolloServer, {
      context: async ({ req }) => ({ req }),
    }),
  );


  const PORT = process.env.PORT || 3000;


  httpServer.listen(PORT, () => {
    console.log(`Server Running On Port ${PORT}`);
    console.log(`GraphQL HTTP  : http://localhost:${PORT}/graphql`);
    console.log(`GraphQL WS    : ws://localhost:${PORT}/graphql`);
    console.log(`Subscriptions : Enabled`);
  });
}


startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});

