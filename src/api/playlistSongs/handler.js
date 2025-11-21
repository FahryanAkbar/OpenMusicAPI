const ClientError = require('../../exceptions/ClientError');

class PlaylistSongsHandler {
    constructor(playlistSongsService, playlistsService, songsService, validator) {
        this._playlistSongsService = playlistSongsService;
        this._playlistsService = playlistsService;
        this._songsService = songsService;
        this._validator = validator;

        this.postPlaylistSongHandler = this.postPlaylistSongHandler.bind(this);
        this.getPlaylistSongsHandler = this.getPlaylistSongsHandler.bind(this);
        this.deletePlaylistSongByIdHandler = this.deletePlaylistSongByIdHandler.bind(this);
    }

    async postPlaylistSongHandler(request, h) {
        try {
            await this._validator.validatePlaylistSongPayload(request.payload);
            const { id: credentialId } = request.auth.credentials;
            const { id: playlistId } = request.params;
            const { songId } = request.payload;
            await this._songsService.getSongById(songId);

            const playlistSongId = await this._playlistSongsService.addSongToPlaylist({
                playlistId,
                songId,
                userId: credentialId
            });

            const response = h.response({
                status: 'success',
                message: 'Lagu berhasil ditambahkan ke playlist',
                data: {
                    playlistSongId,
                },
            });
            response.code(201);
            return response;
        } catch (error) {
            if (error instanceof ClientError) {
                const response = h.response({
                    status: 'fail',
                    message: error.message,
                });
                response.code(error.statusCode);
                return response;
            }

            const response = h.response({
                status: 'error',
                message: 'Maaf, terjadi kegagalan pada server kami.',
            });
            response.code(500);
            console.error(error);
            return response;
        }
    }

    async getPlaylistSongsHandler(request, h) {
        try {
            this._validator.validatePlaylistSongPayload(request.payload);
            const { id: credentialId } = request.auth.credentials;
            const { id: playlistId } = request.params;

            await this._playlistsService.verifyPlaylistAccess(playlistId, credentialId);
            const playlist = await this._playlistSongsService.getSongsFromPlaylist(playlistId, credentialId);

            return {
                status: 'success',
                data: {
                    playlist,
                },
            };
        } catch (error) {
            if (error instanceof ClientError) {
                const response = h.response({
                    status: 'fail',
                    message: error.message,
                });
                response.code(error.statusCode);
                return response;
            }

            const response = h.response({
                status: 'error',
                message: 'Maaf, terjadi kegagalan pada server kami.',
            });
            response.code(500);
            console.error(error);
            return response;
        }
    }

    async deletePlaylistSongByIdHandler(request, h) {
        try {
            this._validator.validatePlaylistSongPayload(request.payload);
            const { id: credentialId } = request.auth.credentials;
            const { id: playlistId } = request.params;
            const { songId } = request.payload;

            await this._playlistSongsService.deleteSongFromPlaylist(playlistId, songId, credentialId);
            return {
                status: 'success',
                message: 'Lagu berhasil dihapus dari playlist',
            };
        } catch (error) {
            if (error instanceof ClientError) {
                const response = h.response({
                    status: 'fail',
                    message: error.message,
                });
                response.code(error.statusCode);
                return response;
            }

            const response = h.response({
                status: 'error',
                message: 'Maaf, terjadi kegagalan pada server kami.',
            });
            response.code(500);
            console.error(error);
            return response;
        }
    }
}

module.exports = PlaylistSongsHandler;