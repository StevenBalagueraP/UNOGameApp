export class PatchGameDTO {
    constructor({ idGame, description }) {
        if (!idGame || !description) {
            throw new Error('Missing required fields: idGame or description');
        }
        this.idGame = idGame;
        this.description = description;
    }
}