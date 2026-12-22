const http = require("http");


const { createRide } = require("./ride-service");


const { calculateDriverEarnings } = require("./driver-service");


const server = http.createServer((request: any, response: any) => {
  response.writeHead(200, {
    "Content-Type": "text/plain",
  });


  response.write("=== MOVIQO RIDE MANAGEMENT ===\n\n");
  console.log("now into caluculate ride");
  response.write(createRide().toString());
  console.log("-------------------------");
  console.log("now into caluculate driver earnings");
  response.write(calculateDriverEarnings().toString());
  response.end();
});


server.listen(3000, () => {
  console.log("Moviqo Server Running On Port 3000");
});
