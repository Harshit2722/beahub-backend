
require('dotenv').config();

const mongoose = require('mongoose');

const Artist = require('../models/Artist');
const Album = require('../models/Album');
const Song = require('../models/Song');
const User = require('../models/User');
const Playlist = require('../models/Playlist');

async function seedDatabase() {

    try{
        console.log('Connecting to database...');

        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to database.');

        //clear existing data

        await Artist.deleteMany({});
        await Album.deleteMany({});
        await Song.deleteMany({});
        await User.deleteMany({});
        await Playlist.deleteMany({});

        //create an artist

        const artist = await Artist.create({
            name: 'John Doe',
            genre: 'Pop'
        });
        console.log('Created artist:', artist.name);

        //create an album for the artist

        const album = await Album.create({
            title: 'First Album',
            releaseYear: 2023,
            artist: artist._id
        });
        console.log('Created album:',album.title);

        //create a song for the album

        const song  = await Song.create({
            title: 'Hit Song',
            duration: 210,
            album: album._id,
            artist: artist._id
        });
        console.log('Created song:',song.title);

        //create a user

        const user = await User.create({
            username: 'musiclover',
            email: 'fan@example.com',
            password: 'hashed_password_123'
        });
        console.log('Created user:',user.username);

        //create a playlist for the user

        const playlist = await Playlist.create({
            name: 'Favorite Hits',
            user: user._id,
            songs: [song._id],
            description: 'My favorite songs playlist'
        });
        console.log('Created playlist:',playlist.name); 

        console.log('Database seeding completed.');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
        

    }
    
}


seedDatabase();