#!/usr/bin/env node

const axios = require('axios')
const { Command } = require('commander')

const program = new Command()

program
    .command("greet <name>")
    
    .action((name) => { console.log(`Hello ${name}`) })

program.command("add <num1> <num2>")
    .description("Add Two Numbers")
    .action((num1, num2) => {
        console.log(Number(num1) + Number(num2))
    })

program.command("sub <num1> <num2>")
    .description("Subtract Two Numbers")
    .action((num1, num2) => {
        console.log(Number(num1) - Number(num2))
    })

program.command("mul <num1> <num2>")
    .description("Multiply Two Numbers")
    .action((num1, num2) => {
        console.log(Number(num1) * Number(num2))
    })

program.command("div <num1> <num2>")
    .description("Divide Two Numbers")
    .action((num1, num2) => {
        console.log(Number(num1) / Number(num2))
    })


program.command("pokemon")
    .description("Pikachu")
    .action(async()=>{
        try{
            const res = await axios.get("https://pokeapi.co/api/v2/pokemon/pikachu")
            console.log(res.data)
        }
        catch(err){
            console.log(err);
            
        }
    })
program.parse()