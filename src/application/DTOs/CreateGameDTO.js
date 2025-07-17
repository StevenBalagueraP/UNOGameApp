export class CreateGameDTO {
    constructor({ name, description, gender, platform }){
        if (!name || !gender || !platform){
            throw new Error('Missing required fields: name, gender or platform');
        }

        this.name = name;
        this.description = description;
        this.gender = gender;
        this.platform = platform;
    }
}  