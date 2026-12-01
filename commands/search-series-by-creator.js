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
		.setName('searchseriesbycreator')
		.setDescription('Will return if a creator helped create the series you specify')
		.addStringOption(option => option.setName('series')
			.setRequired(true)
			.setDescription('Name of series'))
		.addStringOption(option => option.setName('creator')
			.setRequired(true)
			.setDescription('Name of creator')),
	async execute(interaction) {
		try {
			await interaction.deferReply();
			const seriesInput = interaction.options.getString('series');
			const apiUrl = `https://gateway.marvel.com/v1/public/series?ts=${timestamp}&apikey=${publicKey}&hash=${hash}&titleStartsWith=${seriesInput}`
			const response = await axios.get(apiUrl);
			const creatorInput = interaction.options.getString('creator');
			if (response.data.data.total > 0) {
				const responseTitle = response.data.data.results[0].title
				const responseCreator = response.data.data.results[0].creators.items
				if (responseCreator.length > 0) {
				for (let i = 0; i < responseCreator.length; i++) {
					if (creatorInput.toLowerCase() == responseCreator[i].name.toLowerCase()) {
						interaction.editReply("Yes, " + creatorInput + " is in the series " + responseTitle + "\nThey are a " + responseCreator[i].role);
						break;
					} else if (i == responseCreator.length - 1) {
						interaction.editReply("No, " + creatorInput + " is not in the series " + responseTitle);
						break;
					}
				}} else {
					interaction.editReply("Apparently, no one inputed creators into that series. Sorry :(");
				}
			} else {
				interaction.editReply("We couldn't find the series " + seriesInput);
			}
		} catch (err) {
			console.log(err);
			interaction.editReply("Something went wrong");
		}
	},
};