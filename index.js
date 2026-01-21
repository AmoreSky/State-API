const express = require('express')
const app = express()
port = 3129;

const states = [
    {state: 'California', capital: 'Sacramento'},
    {state: 'Texas', capital: 'Austin'},
    {state: 'Florida', capital: 'Tallahassee'},
    {state: 'New York', capital: 'Albany'},
    {state: 'Illinois', capital: 'Springfield'},
    {state: 'Washington', capital: 'Olympia'},
    {state: 'Oregon', capital: 'Salem'},
    {state: 'Nevada', capital: 'Carson City'}
]

app.get('/', (req, res) => {
    res.send(states)
})

app.listen(port, ()=> {
    console.log('App listening on port' + port);
    
})