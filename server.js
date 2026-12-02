const express = require('express'); const app = express(); 
 
const port = process.env.PORT || 3000; 
 
app.get('/', (req, res) => {     res.send(` 
        <h1>Bienvenue sur mon site Node.js hébergé sur le Cloud</h1> 
        <h6>
        <p>Nom : Tesnime Souissi</p>
        </h6> 
        <p>Déploiement réalisé avec GitHub et Render</p> 
    `); 
});  
app.listen(port, '0.0.0.0', () => { 
    console.log(`Application démarrée sur le port ${port}`); }); 
