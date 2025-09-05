import express from 'express';
const app = express();
const PORT = 3001;

app.get("/", (req, res) =>{
    res.send('Servidor corriendo');
});
 app.listen(PORT, () => {
    console.log("Servidor corriendo en http://localhost:${PORT}");
 });