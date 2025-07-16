export class GameResponseDTO {
    constructor({ idGame, name, description, gender, platform }){
        if (!name || !gender || !platform){
            throw new Error('Missing required fields: name, gender or platform');
        }
        this.idGame = idGame;
        this.name = name;
        this.description = description;
        this.gender = gender;
        this.platform = platform;
    }
}  