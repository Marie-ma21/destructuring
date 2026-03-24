const usuarios = require ("./data/usuarios");
const simplificarUsuarios = require ("./utils/simplificarusuarios");

console.log("usuarios originales");
console.log (usuarios);

const usuariosSimplificados = simplificarUsuarios(usuarios);

console.log("usuarios simplificados");
console.log (usuariosSimplificados);