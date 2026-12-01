// StAuth10222: I Andrew Rerecich, 000845049 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else.

const crypto = require('crypto');
const { SlashCommandBuilder } = require('discord.js');
const axios = require('axios');

// mythical.explorer@outlook.com
//const publicKey = '17fc238757d2705995e35fcde234c8ae'
//const privateKey = '1cc59ade011405d75a24151609538b21a2399e55'

//andrew.rerecich@mohawkcollege.ca
const publicKey = '044802c8d4b775572d89f8c6365a2087';
const privateKey = '6e05dcbb0f7ad7e9408ca0a03b8b5f30f9b3cec7';
const timestamp = new Date().getTime();
const passtohash = `${timestamp}${privateKey}${publicKey}`;
const hash = crypto.createHash('md5').update(passtohash).digest('hex');



module.exports = {
    data: new SlashCommandBuilder()
        .setName('searchclosestcharacter')
        .setDescription('Will return with the character with the closest name')
        .addStringOption(option => option.setName('name')
            .setRequired(true)
            .setDescription('Name of character')),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const nameInput = interaction.options.getString('name');
            const apiUrl = `https://gateway.marvel.com/v1/public/characters?ts=${timestamp}&apikey=${publicKey}&hash=${hash}&nameStartsWith=${nameInput}`
            const response = await axios.get(apiUrl);
            const total = response.data.data.total;
            if (total == 0) {
                interaction.editReply("There is no one with a name like that in the API, please try again");
            } else {
                const character = response.data.data.results[0];
                let img = character.thumbnail.path + "." + character.thumbnail.extension;
                interaction.editReply("Character ID: " + character.id + "\nCharacter name: " + character.name + "\nDescription: " + character.description + "\nImage: " + img);
            }
        } catch (err) {
            console.log(err);
            interaction.editReply("Something went wrong");
        }
    },
};