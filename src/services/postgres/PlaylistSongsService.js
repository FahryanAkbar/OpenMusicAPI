const { Pool } = require("pg");
const { nanoid } = require("nanoid");
const InvariantError = require("../../exceptions/InvariantError");
const NotFoundError = require("../../exceptions/NotFoundError");

class PlaylistSongsService {
    constructor(playlistService, songsService) {
        this._pool = new Pool();
        this._playlistService = playlistService;
        this._songsService = songsService;
    }

    async addSongToPlaylist({ playlistId, songId, userId }) {
        await this._playlistService.verifyPlaylistAccess(playlistId, userId);
        await this._songsService.getSongById(songId);

        const id = `playlist-song-${nanoid(16)}`;
        const query = {
            text: "INSERT INTO playlist_songs VALUES($1, $2, $3) RETURNING id",
            values: [id, playlistId, songId],
        };

        const result = await this._pool.query(query);

        if (!result.rows.length) {
            throw new InvariantError("Lagu gagal ditambahkan");
        }
        
        return result.rows[0].id;
    }

    async getSongsFromPlaylist(playlistId, userId) {
        await this._playlistService.verifyPlaylistAccess(playlistId, userId);
        
        const query = {
            text: `
                SELECT 
                    playlists.id AS playlist_id,
                    playlists.name AS playlist_name,
                    users.username,
                    songs.id AS song_id,
                    songs.title,
                    songs.performer
                FROM playlist_songs
                JOIN songs ON playlist_songs.song_id = songs.id
                JOIN playlists ON playlist_songs.playlist_id = playlists.id
                JOIN users ON playlists.owner = users.id
                WHERE playlist_songs.playlist_id = $1
            `,
            values: [playlistId],
        };

        const result = await this._pool.query(query);

        if (!result.rows.length) {
            throw new NotFoundError('Playlist tidak ditemukan atau belum memiliki lagu');
        }

        const { playlist_id, playlist_name, username } = result.rows[0];

        const songs = result.rows.map((row) => ({
            id: row.song_id,
            title: row.title,
            performer: row.performer,
        }));

        return {
            id: playlist_id,
            name: playlist_name,
            username,
            songs,
        };
    }

    async deleteSongFromPlaylist(playlistId, songId, userId) {
        await this._playlistService.verifyPlaylistAccess(playlistId, userId);
        await this._songsService.getSongById(songId);

        const query = {
            text: "DELETE FROM playlist_songs WHERE playlist_id = $1 AND song_id = $2 RETURNING id",
            values: [playlistId, songId],
        };

        const result = await this._pool.query(query);

        if (!result.rows.length) {
            throw new NotFoundError("Lagu gagal dihapus. Id tidak ditemukan");
        }
    }
}

module.exports = PlaylistSongsService;
