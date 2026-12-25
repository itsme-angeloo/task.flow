const db = require('../db.js');
const bcrypt = require('bcrypt');

const register = async (req, res) => {
    const name = req.body?.name;
    const email = req.body?.email;
    const password = req.body?.password;
    const hashedPassword = await bcrypt.hash(password, 10);

    const error = validateUser(req.body);

    if(error){
        return res.status(400).json({error: `error`});
    }


    const result = db.prepare(`INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?) RETURNING *`).get(name, email, hashedPassword);


    res.status(201).json(result);
}

const getUsers = (req, res) => {
    const users = db.prepare(`SELECT * from users`).all();
    res.status(200).json(users)
};

function validateUser(body){
    if(body.name === undefined){
        return `Name must not be undefined`;
    }

    if(body.email === undefined){
        return `Email must not be undefined`;
    }

    if(body.password === undefined){
        return `Password must not be undefined`;
    }

    if(typeof body.name !== 'string'){
        return `Name must be a type of string`;
    }

    if(typeof body.email !== 'string'){
        return `Email must be a type of string`;
    }
    
    if(typeof body.password !== 'string'){
        return `Password must be a type of string`;
    }

}

module.exports = {
    register,
    getUsers
}