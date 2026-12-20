const http = require("http");


const {
  getRideDetails,
  getRideId,
  formatRideDetails,
} = require("./ridemanager");


const server = http.createServer((request: any, response: any) => {
  response.writeHead(200, {
    "Content-Type": "text/plain",
  });


  response.write(getRideDetails());


  response.write("\n");


  response.write(getRideId("http://localhost:3000/track?rideId=101") || "");


  response.write("\n");


  response.write(formatRideDetails());
// response.write("welcome to server programming")
  response.end();
});


server.listen(3000, () => {
  console.log("Moviqo Server Running");
});


