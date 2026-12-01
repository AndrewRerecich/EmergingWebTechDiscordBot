// StAuth10222: I Andrew Reerecich, 000845049 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else.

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
        .setName('random')
        .setDescription('Enter which random thing you want')
        .addStringOption(option => option.setName('type')
            .setRequired(true)
            .setDescription('Type of thing you want')
            .addChoices(
                { name: "Character", value: "characters" },
                { name: "Comic", value: "comics" },
                { name: "Event", value: "events" },
                { name: "Series", value: "series" },
            )),
    async execute(interaction) {
        try {
            const type = interaction.options.getString('type');
            console.log(type);
            const randResult = Math.floor((Math.random() * 20));
            if (type == 'characters') {
                await interaction.deferReply();

                const randOffset = Math.floor((Math.random() * 1545));

                const apiUrl = `https://gateway.marvel.com/v1/public/characters?ts=${timestamp}&apikey=${publicKey}&hash=${hash}&offset=${randOffset}&limit=100`
                const response = await axios.get(apiUrl);
                const character = response.data.data.results[randResult];
                let img = character.thumbnail.path + "." + character.thumbnail.extension;
                interaction.editReply("Character ID: " + character.id + "\nCharacter name: " + character.name + "\nDescription: " + character.description + "\nImage: " + img);
            } else if (type == 'comics') {
                await interaction.deferReply();

                const randOffset = Math.floor((Math.random() * 66524));

                const apiUrl = `https://gateway.marvel.com/v1/public/comics?ts=${timestamp}&apikey=${publicKey}&hash=${hash}&offset=${randOffset}`
                const response = await axios.get(apiUrl);

                console.log(response.data.data);
                const comic = response.data.data.results[randResult];
                let img = comic.thumbnail.path + "." + comic.thumbnail.extension;
                let title = comic.title + "";
                let description = comic.description + "";
                interaction.editReply("Comic ID: " + comic.id + "\nComic title: " + title + "\nDescription: " + description + "\nImage: " + img);
            } else if (type == 'events') {
                await interaction.deferReply();

                const randOffset = Math.floor((Math.random() * 53));

                const apiUrl = `https://gateway.marvel.com/v1/public/events?ts=${timestamp}&apikey=${publicKey}&hash=${hash}&offset=${randOffset}`
                const response = await axios.get(apiUrl);

                console.log(response.data.data);
                const event = response.data.data.results[randResult];
                let img = event.thumbnail.path + "." + event.thumbnail.extension;
                let title = event.title + "";
                let description = event.description + "";
                interaction.editReply("Event ID: " + event.id + "\nEvent title: " + title + "\nDescription: " + description + "\nImage: " + img);
            } else if (type == 'series') {
                await interaction.deferReply();

                const randOffset = Math.floor((Math.random() * 15963));

                const apiUrl = `https://gateway.marvel.com/v1/public/series?ts=${timestamp}&apikey=${publicKey}&hash=${hash}&offset=${randOffset}`
                const response = await axios.get(apiUrl);

                console.log(response.data.data);
                const series = response.data.data.results[randResult];
                let img = series.thumbnail.path + "." + series.thumbnail.extension;
                let title = series.title + "";
                interaction.editReply("Series ID: " + series.id + "\nSeries title: " + title + "\nImage: " + img);
            }
        } catch (err) {
            console.log(err);
            interaction.editReply("Something went wrong");
        }
    },
};