import { hash, compare } from "bcrypt";

export class Crypto{
    async encrypt(data){
        return hash(data,7);
    }
    async decrypt(data,encryptData){
        return compare(data, encryptData);
    }
}
export  default new Crypto();