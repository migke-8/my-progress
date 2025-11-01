const http = require("http")
const fs = require("fs")
const { dirname } = require("path")

http.createServer((req, res) => {
  if(req.url.endsWith("js")) {

  fs.readFile(
    dirname(__dirname, "../")+req.url.toString(),
    (error, file) => {
      if (error) return console.log(error)
      res.write(file.toString())
      res.end()
    })
    return
  }
  res.setHeader("Content-Type", "text/html")
  fs.readFile(
    dirname(__dirname, "../") + "/index.html",
    (error, file) => {
      if (error) return console.log(error)
      res.write(file.toString())
      res.end()
    }
  )
}
).listen(8080).on("listening", () => console.log("listening..."))
