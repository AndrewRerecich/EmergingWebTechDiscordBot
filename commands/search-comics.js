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
        .setName('searchcomics')
        .setDescription('Returns a list of all comics that start with what is typed')
        .addStringOption(option => option.setName('title')
            .setRequired(true)
            .setDescription('Name of comic')),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const titleInput = interaction.options.getString('title');
            if (!titleInput.includes("(") || !titleInput.includes(")") || !titleInput.includes("#") || !titleInput.includes("&") || !titleInput.includes("=") || !titleInput.includes(".") || !titleInput.includes("/")) {
                const apiUrl = `https://gateway.marvel.com/v1/public/comics?ts=${timestamp}&apikey=${publicKey}&hash=${hash}&titleStartsWith=${titleInput}`
                const response = await axios.get(apiUrl);
                const result = response.data.data.results;
                const total = response.data.data.total;
                if (total > 20) {
                    let comics = "We got multiple results for a comic starting with that title\n\nThe first 20 are:\n\n";
                    for (let i = 0; i < result.length; i++) {
                        comics = comics + result[i].title + " " + result[i].id + "\n";
                    }
                    interaction.editReply(comics);
                }
                else if (total > 1) {
                    let comics = "We got multiple results for a comic starting with that title\n\nThey are:\n\n";
                    for (let i = 0; i < result.length; i++) {
                        comics = comics + result[i].title + "\n";
                    }
                    interaction.editReply(comics);
                } else if (total == 1) {
                    let img = result[0].thumbnail.path + "." + result[0].thumbnail.extension;
                    interaction.editReply("Comic title: " + result[0].title + "\nDescription: " + result[0].description + "\nImage: " + img);
                } else if (total == 0) {
                    interaction.editReply("There is no one with a title like that in the API, please try again");
                }
            } else {
                interaction.editReply("Sorry, you can't include special symbols");
            }
        } catch (err) {
            console.log(err);
            interaction.editReply("Something went wrong");
        }
    },
};