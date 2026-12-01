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
		.setName('searchcomicbycharacter')
		.setDescription('Will return if a character is in the comic you specify')
		.addStringOption(option => option.setName('comic')
			.setRequired(true)
			.setDescription('Name of comic'))
		.addStringOption(option => option.setName('character')
			.setRequired(true)
			.setDescription('Name of character')),
	async execute(interaction) {
		try {
			await interaction.deferReply();
			const comicInput = interaction.options.getString('comic');
			if (!comicInput.includes("(") || !comicInput.includes(")") || !comicInput.includes("#") || !comicInput.includes("&") || !comicInput.includes("=") || !comicInput.includes(".") || !comicInput.includes("/")) {
				const apiUrl = `https://gateway.marvel.com/v1/public/comics?ts=${timestamp}&apikey=${publicKey}&hash=${hash}&titleStartsWith=${comicInput}`
				const response = await axios.get(apiUrl);
				const characterInput = interaction.options.getString('character');
				const characterInputBasic = characterInput.toLowerCase().replace(/ /g, "");
				const characterInputBasicSplit = characterInputBasic.split("(");
				if (response.data.data.total > 0) {
					const responseTitle = response.data.data.results[0].title
					const responseChar = response.data.data.results[0].characters.items
					if (responseChar.length > 0) {
						for (let i = 0; i < responseChar.length; i++) {
							let responseCharNameBasic = responseChar[i].name.toLowerCase().replace(/ /g, "")
							let responseCharNameBasicSplit = responseCharNameBasic.split("(")
							if (characterInputBasic == responseCharNameBasic || characterInputBasicSplit[0] == responseCharNameBasicSplit[0]) {
								if (characterInputBasic.includes("(")) {
									if (characterInputBasicSplit[1] == responseCharNameBasicSplit[1]) {
										interaction.editReply("Yes, " + responseChar[i].name + " is in the comic " + responseTitle);
										break;
									} else {
										interaction.editReply("No, " + characterInput + " is not in the comic " + responseTitle);
									}
								} else {
									interaction.editReply("Yes, " + responseChar[i].name + " is in the comic " + responseTitle);
								}
							} else if (i == responseChar.length - 1) {
								interaction.editReply("No, " + characterInput + " is not in the comic " + responseTitle);
							}
						}
					} else {
						interaction.editReply("Apparently, no one inputed characters into that comic. Sorry :(");
					}
				} else {
					interaction.editReply("We couldn't find the comic " + comicInput);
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