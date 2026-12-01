// StAuth10222: I Andrew Rerecich, 000845049 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else.

const crypto = require('crypto');
const { SlashCommandBuilder } = require('discord.js');
const axios = require('axios');

const publicKey = '';
const privateKey = '';
const timestamp = new Date().getTime();
const passtohash = `${timestamp}${privateKey}${publicKey}`;
const hash = crypto.createHash('md5').update(passtohash).digest('hex');



module.exports = {
    data: new SlashCommandBuilder()
        .setName('searchcharacterbyid')
        .setDescription('Returns the character of the id you inputed, if it exists')
        .addNumberOption(option => option.setName('id')
            .setRequired(true)
            .setDescription('ID of character in the API')),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const idInput = interaction.options.getNumber('id');
            const apiUrl = `https://gateway.marvel.com/v1/public/characters/${idInput}?ts=${timestamp}&apikey=${publicKey}&hash=${hash}`
            const response = await axios.get(apiUrl);
            if (typeof response !== 'undefined') {
                const result = response.data.data.results;
                let img = result[0].thumbnail.path + "." + result[0].thumbnail.extension;
                interaction.editReply("Character ID: " + result[0].id + "\nCharacter name: " + result[0].name + "\nDescription: " + result[0].description + "\nImage: " + img);
            } else {
                interaction.editReply("There is no one with that id, please try again");
            }
        } catch (err) {
            console.log(err);
			interaction.editReply("We couldn't find your character");
        }
    },
};