function simplificarUsuarios (usuarios){
    return usuarios.map (usuarios =>{
        const{
            nombre: nombreUsuario,
            edad=18,
            direccion: {ciudad},
            contacto: {email}} = usuarios;
            return{
                nombreUsuario, edad,ciudad,email
            };
    }
    );
}
module.exports = simplificarUsuarios
